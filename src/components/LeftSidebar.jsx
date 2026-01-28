import { Outlet, NavLink } from "react-router-dom";

export default function LeftSidebar() {
  return (
    <div className="d-flex min-vh-100">
      {/* Sidebar */}
      <aside className="bg-dark text-light p-3" style={{ width: "240px" }}>
        <nav className="nav flex-column gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link rounded ${isActive ? "active bg-primary text-white" : "text-light"}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/search"
            className={({ isActive }) =>
              `nav-link rounded ${isActive ? "active bg-primary text-white" : "text-light"}`
            }
          >
            Plan a Trip
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              `nav-link rounded ${isActive ? "active bg-primary text-white" : "text-light"}`
            }
          >
            Planned Trip
          </NavLink>
        </nav>
      </aside>

      {/* Right Content */}
      <main className="flex-grow-1 ps-1 bg-light text-dark">
        <Outlet />
      </main>
    </div>
  );
}
