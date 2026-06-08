import { NavLink } from "react-router-dom";

function Sidebar({ menuOpen, setMenuOpen }) {
  return (
    <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
      <h2>Career Track</h2>

      <nav>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          Dashboard
        </NavLink>

        <NavLink
          to="/applications"
          onClick={() => setMenuOpen(false)}
        >
          Applications
        </NavLink>

        <NavLink
          to="/analytics"
          onClick={() => setMenuOpen(false)}
        >
          Analytics
        </NavLink>

        <NavLink
          to="/settings"
          onClick={() => setMenuOpen(false)}
        >
          Settings
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;