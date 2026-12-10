import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { ACCOUNT_LINKS, APP_NAV_TEXT as T, NAV_LINKS } from "../../data/navigation";
import { useApp } from "../../context/AppContext";
import { ROUTES } from "../../routes/routes";
import Logo from "../common/Logo";
import "./Navbar.css";

export default function Navbar() {
  const { user } = useApp();
  const location = useLocation();
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === location.key;
  const links = user ? NAV_LINKS : [NAV_LINKS[0], ...ACCOUNT_LINKS];

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event) => { if (event.key === "Escape") setOpenAt(null); };
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", escape);
    };
  }, [open]);

  const renderLink = (link) => (
    <NavLink key={link.to} to={link.to} end={link.to === ROUTES.dashboard} onClick={() => setOpenAt(null)}>{link.label}</NavLink>
  );

  return (
    <header className="app-header">
      <div className="container app-header__inner">
        <Logo />
        <nav className="app-header__nav" aria-label={T.main}>
          {links.map(renderLink)}
          {user && renderLink({ to: ROUTES.dashboard, label: T.dashboard })}
          {user && renderLink({ to: ROUTES.dashboardSettings, label: T.settings })}
        </nav>
        <button type="button" className="app-header__toggle" aria-label={open ? T.close : T.open} aria-expanded={open} aria-controls="app-mobile-nav" onClick={() => setOpenAt(open ? null : location.key)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <nav id="app-mobile-nav" className="app-header__mobile" hidden={!open} aria-label={T.mobile}>
        {links.map(renderLink)}
        {user && renderLink({ to: ROUTES.dashboard, label: T.dashboard })}
        {user && renderLink({ to: ROUTES.dashboardSettings, label: T.settings })}
      </nav>
    </header>
  );
}
