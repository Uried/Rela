import { useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import { Bell, ChevronDown, ShieldCheck } from "lucide-react";
import { ADMIN_NAV, ADMIN_TEXT } from "../../data/adminContent";
import { AdminProvider, useAdmin } from "../../context/AdminContext";
import { ROUTES } from "../../routes/routes";
import { cn } from "../../utils/cn";
import "../../pages/admin/admin.css";

function AdminShell() {
  const { adminUser, unreadCount, notifications, markNotifRead } = useAdmin();
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const initials = adminUser.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="adm">
      <header className="adm-top">
        <div className="adm-top__brand">
          <ShieldCheck size={17} aria-hidden="true" />
          {ADMIN_TEXT.headerTitle}
          <span className="adm-top__product">Destination Canada</span>
        </div>

        <div className="adm-top__right">
          <div className="adm-top__pop">
            <button
              type="button"
              className="adm-top__icon"
              onClick={() => {
                setNotifOpen((v) => !v);
                setAccountOpen(false);
              }}
              aria-label="Notifications administrateur"
              aria-expanded={notifOpen}
            >
              <Bell size={17} aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="adm-top__badge">{unreadCount}</span>
              )}
            </button>
            {notifOpen && (
              <ul className="adm-pop" role="menu">
                {notifications.map((n) => (
                  <li key={n.id}>
                    <button
                      type="button"
                      className={cn("adm-pop__item", !n.read && "adm-pop__item--unread")}
                      onClick={() => markNotifRead(n.id)}
                    >
                      <span className="adm-pop__title">{n.title}</span>
                      <span className="adm-pop__msg">{n.message}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="adm-top__pop">
            <button
              type="button"
              className="adm-top__user"
              onClick={() => {
                setAccountOpen((v) => !v);
                setNotifOpen(false);
              }}
              aria-expanded={accountOpen}
            >
              <span className="adm-top__avatar" aria-hidden="true">
                {initials}
              </span>
              <span className="adm-top__who">
                <span className="adm-top__name">{adminUser.name}</span>
                <span className="adm-top__role">{adminUser.role}</span>
              </span>
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            {accountOpen && (
              <ul className="adm-pop adm-pop--right" role="menu">
                <li>
                  <Link
                    to={ROUTES.adminSettings}
                    className="adm-pop__item"
                    onClick={() => setAccountOpen(false)}
                  >
                    <span className="adm-pop__title">Paramètres du compte</span>
                    <span className="adm-pop__msg">{adminUser.email}</span>
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.home} className="adm-pop__item">
                    <span className="adm-pop__title">Retour au site</span>
                    <span className="adm-pop__msg">Quitter l'administration</span>
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </div>
      </header>

      <div className="adm-body">
        <aside className="adm-side">
          <nav className="adm-nav" aria-label="Navigation d'administration">
            {ADMIN_NAV.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn("adm-nav__link", isActive && "adm-nav__link--active")
                }
              >
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="adm-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  return (
    <AdminProvider>
      <AdminShell />
    </AdminProvider>
  );
}
