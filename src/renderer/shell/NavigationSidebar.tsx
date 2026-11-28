import React from "react";
import { icons } from "@src/common/icons";
import { useThemeContext } from "@src/common/hooks";
import type { ThemePreference } from "@src/providers/ThemeMode";
import Icon from "../components/Icon";

export type LocalPage =
  "connections" | "queues" | "exchanges" | "publish" | "about" | "help";
type Props = {
  page: LocalPage;
  onNavigate(page: LocalPage): void;
  expanded?: boolean;
  onExpand?(): void;
  id: string;
};
const destinations = [
  { label: "Visão geral", icon: "overview" },
  { label: "Filas", icon: "queues", destination: "queues" },
  { label: "Exchanges", icon: "exchanges", destination: "exchanges" },
  { label: "Publicar", icon: "publish", destination: "publish" },
  { label: "Conexões", icon: "connection", destination: "connections" },
] as const;

export default function NavigationSidebar({
  page,
  onNavigate,
  expanded = false,
  onExpand,
  id,
}: Props) {
  const { preference, setPreference } = useThemeContext();
  return (
    <div
      className={`sidebar-content ${expanded ? "sidebar-content--expanded" : ""}`}
    >
      <div className="brand">
        <img className="brand-symbol" src={icons.bunnies} alt="" />
        <span className="sidebar-label">Bunnies</span>
      </div>
      <p className="sidebar-eyebrow sidebar-label">RABBITMQ GUI</p>
      <nav aria-label="Navegação principal">
        {destinations.map(item => {
          const { label, icon } = item;
          const destination =
            "destination" in item ? item.destination : undefined;
          const unavailable = !destination;
          const selected = destination === page;
          return (
            <button
              key={icon}
              type="button"
              className={`nav-button ${selected ? "nav-button--active" : ""}`}
              aria-label={label}
              aria-current={selected ? "page" : undefined}
              aria-disabled={unavailable || undefined}
              aria-describedby={unavailable ? `${id}-unavailable` : undefined}
              onClick={() => {
                if (destination) onNavigate(destination);
              }}
            >
              <Icon name={icon} />
              <span className="nav-label">{label}</span>
              {unavailable && <Icon name="lock" className="nav-lock" />}
              <span className="nav-tooltip" aria-hidden="true">
                {label}
                {unavailable ? " · Ainda indisponível" : ""}
              </span>
            </button>
          );
        })}
      </nav>
      <p id={`${id}-unavailable`} className="navigation-reason">
        Visão geral ainda indisponível.
      </p>
      <div className="sidebar-preferences">
        <div className="theme-picker">
          <Icon name="theme" />
          <label className="sidebar-label" htmlFor={`${id}-theme`}>
            Tema
          </label>
          <select
            className="sidebar-label"
            id={`${id}-theme`}
            value={preference}
            onChange={event =>
              setPreference(event.target.value as ThemePreference)
            }
          >
            <option value="system">Sistema</option>
            <option value="light">Claro</option>
            <option value="dark">Escuro</option>
          </select>
        </div>
        {onExpand && (
          <button
            type="button"
            className="nav-button compact-theme"
            aria-label="Abrir preferências de tema"
            onClick={onExpand}
          >
            <Icon name="theme" />
            <span className="nav-tooltip" aria-hidden="true">
              Tema e preferências
            </span>
          </button>
        )}
        <button
          type="button"
          className={`nav-button ${page === "help" ? "nav-button--active" : ""}`}
          aria-label="Ajuda"
          aria-current={page === "help" ? "page" : undefined}
          onClick={() => onNavigate("help")}
        >
          <Icon name="help" />
          <span className="nav-label">Ajuda</span>
          <span className="nav-tooltip" aria-hidden="true">
            Ajuda
          </span>
        </button>
        <button
          type="button"
          className={`nav-button ${page === "about" ? "nav-button--active" : ""}`}
          aria-label="Sobre o Bunnies"
          aria-current={page === "about" ? "page" : undefined}
          onClick={() => onNavigate("about")}
        >
          <Icon name="info" />
          <span className="nav-label">Sobre o Bunnies</span>
          <span className="nav-tooltip" aria-hidden="true">
            Sobre o Bunnies
          </span>
        </button>
      </div>
    </div>
  );
}
