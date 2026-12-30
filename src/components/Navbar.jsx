import React from "react";
import Icon from "./Icon";
const links = [
  ["home", "Home", "home"],
  ["folder", "Projects", "projects"],
  ["briefcase", "Experience", "experience"],
  ["graduation", "Education", "education"],
  ["wrench", "Skills", "skills"],
  ["mail", "Contact", "contact"],
];
export default function Navbar({ theme, toggleTheme, active }) {
  return (
    <header className="nav-shell">
      <nav aria-label="Main navigation" className="nav-dock">
        {links.map(([icon, label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={active === id ? "location" : undefined}
            className={active === id ? "nav-item active" : "nav-item"}
          >
            <Icon name={icon} />
            <span className="tooltip">{label}</span>
          </a>
        ))}
        <span className="nav-divider" />
        <button
          className="nav-item theme-toggle"
          aria-pressed={theme === "light"}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          onClick={toggleTheme}
        >
          <span className="theme-toggle-track" aria-hidden="true">
            <span key={theme} className={`theme-toggle-thumb ${theme}`}>
              <Icon name={theme === "dark" ? "moon" : "sun"} size={16} />
            </span>
          </span>
          <span className="tooltip">
            {theme === "dark" ? "Light" : "Dark"} mode
          </span>
        </button>
      </nav>
    </header>
  );
}
