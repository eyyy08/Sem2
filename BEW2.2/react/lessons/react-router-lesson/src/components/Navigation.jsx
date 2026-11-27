import { NavLink } from "react-router";

function Navigation() {
  return (
    <nav className="navbar navbar-expand navbar-light bg-light">
      <div className="container-fluid">
        <NavLink to="/" className="navbar-brand">
          Simple Blog
        </NavLink>
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} end>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              About
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/blog" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Blog
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;