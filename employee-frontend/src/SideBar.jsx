import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="app-sidebar" style={{ alignSelf: "flex-start" }}>
      <h1>⚡ EMS</h1>
      <nav
        style={{
          marginTop: 6,
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        <NavLink
          className={({ isActive }) =>
            `nav-link ${isActive ? "active-link" : ""}`
          }
          to="/"
          end
        >
          🏠 Dashboard
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            `nav-link ${isActive ? "active-link" : ""}`
          }
          to="/employees"
        >
          👥 Employees
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            `nav-link ${isActive ? "active-link" : ""}`
          }
          to="/reports"
        >
          📊 Reports
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            `nav-link ${isActive ? "active-link" : ""}`
          }
          to="#"
        >
          ⚙ Settings
        </NavLink>
      </nav>

      <div
        style={{
          marginTop: 20,
          color: "var(--muted)",
          fontSize: 13,
        }}
      >
        © 2025 Yash_EMS
      </div>
    </aside>
  );
}
