import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { to: "/", label: "Dashboard" },
    { to: "/vehicles", label: "Vehicles" },
    { to: "/fuel", label: "Fuel Records" },
    { to: "/trips", label: "Trips" },
    { to: "/budgets", label: "Budgets" }
  ];

  const isCurrentPath = (path) => location.pathname === path || (path === "/" && location.pathname === "/");

  return (
    <header className="nav-shell">
      <div className="nav-brand-wrap">
        <div className="brand-mark">SF</div>
        <div>
          <p className="brand-kicker">Smart Mobility</p>
          <h1>Smart Fuel Optimization System</h1>
        </div>
      </div>

      {user && (
        <nav className="nav-menu" aria-label="Main navigation">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) => `nav-item ${isActive || isCurrentPath(to) ? "active" : ""}`}
            >
              {label}
            </NavLink>
          ))}

          {user.role === "admin" && (
            <NavLink
              to="/admin"
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            >
              Admin
            </NavLink>
          )}

          <button type="button" className="nav-item nav-logout" onClick={logout}>Logout</button>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
