import { Link } from "react-router-dom";
import { BRAND } from "../../data/brand";
import { APP_NAV_TEXT, LEGAL_LINKS } from "../../data/navigation";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="container app-footer__inner">
        <span>{BRAND.name} · 18+</span>
        <nav aria-label={APP_NAV_TEXT.legal}>
          {LEGAL_LINKS.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}
