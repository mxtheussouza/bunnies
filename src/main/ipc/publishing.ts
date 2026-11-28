import { randomUUID } from "node:crypto";
import { ipcMain, type BrowserWindow } from "electron";
import { closedObject, isManagementInput } from "../../shared/management";
import {
  PUBLISH_CHANNEL,
  isPublishInput,
  publishErrors,
  type PublishError,
  type PublishResult,
  type PublishSnapshot,
} from "../../shared/publishing";
import type { PublishingService } from "../publishing/service";
import { isTrustedSender } from "./desktop";

export function registerPublishingIpc(
  getWindow: () => BrowserWindow | null,
  entry: string,
  service: PublishingService,
) {
  ipcMain.handle(
    PUBLISH_CHANNEL,
    async (
      event,
      request: unknown,
    ): Promise<PublishResult<PublishSnapshot | undefined>> => {
      const requestId = randomUUID();
      const fail = (code: PublishError) => ({
        ok: false as const,
        requestId,
        error: { code, message: publishErrors[code] },
      });
      const window = getWindow();
      if (!window || !isTrustedSender(event, window, entry))
        return fail("FORBIDDEN");
      if (!closedObject(request, ["command", "input"]))
        return fail("VALIDATION");
      const owner = window.webContents.id;
      if (
        request.command === "cancelMessagePublish" &&
        isManagementInput(request.input)
      ) {
        service.cancel(owner, request.input);
        return { ok: true, requestId, value: undefined };
      }
      if (
        request.command !== "publishSessionMessage" ||
        !isPublishInput(request.input)
      )
        return fail("VALIDATION");
      const isAuthorized = () =>
        isTrustedSender(event, getWindow(), entry) &&
        !window.isDestroyed() &&
        window.isVisible() &&
        window.isFocused() &&
        !window.isMinimized();
      try {
        const value = await service.publish(owner, request.input, isAuthorized);
        if (!isTrustedSender(event, getWindow(), entry))
          return fail("UNCERTAIN");
        return { ok: true, requestId, value };
      } catch {
        return fail("UNCERTAIN");
      }
    },
  );
  return () => ipcMain.removeHandler(PUBLISH_CHANNEL);
}
