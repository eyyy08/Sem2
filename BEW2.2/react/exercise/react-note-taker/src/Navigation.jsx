import { NavLink } from "react-router";

function Navigation() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-primary shadow-sm">
      <div className="container-fluid">
        <NavLink to="/" className="navbar-brand">
          My Notes App
        </NavLink>
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} end>
              <i className="bi bi-house-door-fill me-1"></i> ALL NOTES
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/n/new" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              <i className="bi bi-plus-lg me-1"></i> ADD NOTE
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/categories" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              <i className="bi bi-tags-fill me-1"></i> CATEGORIES
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;