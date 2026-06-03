import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="nav">
      <h1>Smart Fuel Optimization System</h1>
      {user && (
        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/vehicles">Vehicles</Link>
          <Link to="/fuel">Fuel Records</Link>
          <Link to="/trips">Trips</Link>
          <Link to="/budgets">Budgets</Link>
          <button onClick={logout}>Logout</button>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
