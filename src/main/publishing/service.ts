import type {
  PublishInput,
  PublishOutcome,
  PublishRef,
  PublishSnapshot,
} from "../../shared/publishing";
import type { ProfileService } from "../profiles/service";
import type { SessionService } from "../sessions/sessionService";

type Active = {
  owner: number;
  ref: PublishRef;
  controller: AbortController;
};

export class PublishingService {
  private active?: Active;
  constructor(
    private readonly sessions: Pick<
      SessionService,
      "publishingContext" | "onChange"
    >,
    private readonly profiles: Pick<ProfileService, "assertRevision">,
  ) {}

  async publish(
    owner: number,
    { sessionId, generation, operationId, message }: PublishInput,
    isAuthorized: () => boolean,
  ): Promise<PublishSnapshot> {
    const ref = { sessionId, generation, operationId };
    const result = (outcome: PublishOutcome): PublishSnapshot => ({
      ...ref,
      ...outcome,
      completedAt: new Date().toISOString(),
    });
    if (this.active) return result({ status: "notSent", code: "BUSY" });
    const context = this.sessions.publishingContext(owner, ref, false);
    if (!context || !isAuthorized())
      return result({ status: "notSent", code: "UNAVAILABLE" });
    const controller = new AbortController();
    this.active = { owner, ref, controller };
    const matches = (allowBlocked: boolean) => {
      const current = this.sessions.publishingContext(owner, ref, allowBlocked);
      return (
        current?.connection === context.connection &&
        current.revision === context.revision &&
        current.connection.vhost === context.connection.vhost &&
        isAuthorized()
      );
    };
    const unsubscribe = this.sessions.onChange(() => {
      if (!matches(true)) controller.abort();
    });
    try {
      try {
        await this.profiles.assertRevision(context.revision);
      } catch {
        return result({ status: "notSent", code: "UNAVAILABLE" });
      }
      if (controller.signal.aborted)
        return result({ status: "notSent", code: "CANCELLED" });
      return result(
        await context.connection.publishOnce(message, controller.signal, () =>
          matches(false),
        ),
      );
    } finally {
      unsubscribe();
      this.active = undefined;
    }
  }

  cancel(owner: number, ref: PublishRef) {
    const active = this.active;
    if (
      active?.owner === owner &&
      active.ref.sessionId === ref.sessionId &&
      active.ref.generation === ref.generation &&
      active.ref.operationId === ref.operationId
    )
      active.controller.abort();
  }

  dispose() {
    this.active?.controller.abort();
  }
}
