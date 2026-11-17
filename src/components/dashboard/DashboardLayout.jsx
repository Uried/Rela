import { NavLink, Outlet } from "react-router-dom";
import { DASH_NAV } from "../../data/dashboardContent";
import { useApp } from "../../context/AppContext";
import { cn } from "../../utils/cn";
import "../../pages/dashboard/dashboard.css";

export default function DashboardLayout() {
  const { unreadCount } = useApp();

  return (
    <div className="db container">
      <aside className="db-side">
        <p className="db-side__title">Mon espace</p>
        <nav className="db-nav" aria-label="Navigation du tableau de bord">
          {DASH_NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn("db-nav__link", isActive && "db-nav__link--active")
              }
            >
              <Icon size={16} aria-hidden="true" />
              <span className="db-nav__label">{label}</span>
              {label === "Notifications" && unreadCount > 0 && (
                <span className="db-nav__badge">{unreadCount}</span>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="db-content">
        <Outlet />
      </div>
    </div>
  );
}
