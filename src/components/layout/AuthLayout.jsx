import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AUTH_BRAND } from "../../data/authContent";
import { ROUTES } from "../../routes/routes";
import { ACCESS } from "../../data/accessContent";
import Logo from "../common/Logo";
import "./AuthLayout.css";

export default function AuthLayout() {
  const { pathname } = useLocation();
  const brand = AUTH_BRAND[pathname] ?? AUTH_BRAND[ROUTES.login];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="auth">
      <aside className="auth__brand">
        <span className="auth__decor-ring" aria-hidden="true" />
        <span className="auth__decor-dots" aria-hidden="true" />

        <div className="auth__brand-top">
          <Logo tone="light" />
        </div>

        <div className="auth__brand-body" key={pathname}>
          <p className="auth__eyebrow">{brand.eyebrow}</p>
          <p className="auth__title">
            {brand.title} <em>{brand.accent}</em>
          </p>
          <p className="auth__text">{brand.text}</p>
          <ul className="auth__points">
            {brand.points.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={16} strokeWidth={1.9} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <p className="auth__brand-foot">{brand.footnote}</p>
      </aside>

      <main className="auth__main">
        <Link to={ROUTES.home} className="auth__back">
          <ArrowLeft size={15} aria-hidden="true" />
          {ACCESS.back}
        </Link>
        <div className="auth__content" key={pathname}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
