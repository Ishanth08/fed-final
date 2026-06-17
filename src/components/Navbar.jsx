import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { to: "/", label: "Dashboard", icon: "🏠" },
    { to: "/vehicles", label: "Vehicles", icon: "🚗" },
    { to: "/service-history", label: "Service", icon: "🔧" },
    { to: "/fuel", label: "Fuel", icon: "⛽" },
    { to: "/maintenance", label: "Alerts", icon: "🔔" },
    { to: "/analytics", label: "Analytics", icon: "📊" },
  ];

  function handleLogout() {
    localStorage.removeItem("vms_user");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">🚘</span>
        <span className="brand-name">VehicleMS</span>
      </div>
      <ul className="nav-links">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <li key={link.to}>
              <Link to={link.to} className={isActive ? "active" : ""}>
                <span className="nav-icon">{link.icon}</span>
                <span className="nav-label">{link.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <button className="btn-logout" onClick={handleLogout}>
        <span style={{ marginRight: "6px" }}>↪</span> Logout
      </button>
    </nav>
  );
}
