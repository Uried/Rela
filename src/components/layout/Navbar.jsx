import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, LayoutDashboard, Menu, X } from "lucide-react";
import { NAV_LINKS } from "../../data/navigation";
import { useApp } from "../../context/AppContext";
import { ROUTES } from "../../routes/routes";
import { useScrollPosition } from "../../hooks/useScrollPosition";
import { cn } from "../../utils/cn";
import Logo from "../common/Logo";
import Button from "../common/Button";
import "./Navbar.css";

export default function Navbar() {
  const scrolled = useScrollPosition(12);
  const { user } = useApp();
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const overHero = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "site-header",
          scrolled && "site-header--scrolled",
          overHero && "site-header--over",
        )}
      >
        <div className="container site-header__inner">
          <Logo />

          <nav className="nav-links" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="nav-link">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__actions">
            {user ? (
              <Button to={ROUTES.dashboard} size="sm">
                <LayoutDashboard size={15} aria-hidden="true" />
                Mon espace
              </Button>
            ) : (
              <>
                <Button to={ROUTES.login} variant="ghost" size="sm">
                  Se connecter
                </Button>
                <Button to={ROUTES.signup} size="sm">
                  S'inscrire
                  <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            className="site-header__burger"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={cn("mobile-menu", open && "mobile-menu--open")}
        aria-hidden={!open}
      >
        <nav className="mobile-menu__nav" aria-label="Navigation mobile">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              className="mobile-menu__link"
              style={{ transitionDelay: open ? `${0.08 + i * 0.06}s` : "0s" }}
              tabIndex={open ? 0 : -1}
            >
              <span className="mobile-menu__index">0{i + 1}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__actions">
          {user ? (
            <Button to={ROUTES.dashboard} size="lg" tabIndex={open ? 0 : -1}>
              <LayoutDashboard size={18} aria-hidden="true" />
              Mon espace
            </Button>
          ) : (
            <>
              <Button to={ROUTES.signup} size="lg" tabIndex={open ? 0 : -1}>
                Créer mon profil
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
              <Button to={ROUTES.login} variant="secondary" size="lg" tabIndex={open ? 0 : -1}>
                Se connecter
              </Button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
