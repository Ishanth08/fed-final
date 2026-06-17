import { Link, useLocation, useNavigate } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", icon: "⬡" },
  { to: "/vehicles", label: "Vehicles", icon: "◈" },
  { to: "/service-history", label: "Service", icon: "⚙" },
  { to: "/fuel", label: "Fuel", icon: "◉" },
  { to: "/maintenance", label: "Alerts", icon: "◆" },
  { to: "/analytics", label: "Analytics", icon: "▲" },
];

const iconMap = {
  "/": "🏠",
  "/vehicles": "🚗",
  "/service-history": "🔧",
  "/fuel": "⛽",
  "/maintenance": "🔔",
  "/analytics": "📊",
};

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("vms_user");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="brand-icon-wrap">🚘</div>
        <div>
          <div className="brand-name">VehicleMS</div>
          <div className="brand-sub">Fleet Control</div>
        </div>
      </div>

      <ul className="nav-links">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <li key={link.to}>
              <Link to={link.to} className={isActive ? "active" : ""}>
                <span className="nav-icon">{iconMap[link.to]}</span>
                <span className="nav-label">{link.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <button className="btn-logout" onClick={handleLogout}>
        <span>↪</span> Logout
      </button>
    </nav>
  );
}
