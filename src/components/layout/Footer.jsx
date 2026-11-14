import { Link } from "react-router-dom";
import { FOOTER_COLUMNS } from "../../data/navigation";
import Logo from "../common/Logo";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo tone="light" />
            <p className="footer__tagline">
              La plateforme de mise en relation pour celles et ceux qui veulent
              construire une vie commune.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav
              key={col.title}
              className="footer__col"
              aria-label={`Liens ${col.title}`}
            >
              <h3 className="footer__title">{col.title}</h3>
              <ul className="footer__list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer__bottom">
          <p>© {year} Rela. Tous droits réservés.</p>
          <p className="footer__notice">
            <span className="footer__age">18+</span>
            Plateforme réservée exclusivement aux personnes majeures.
          </p>
        </div>
      </div>
    </footer>
  );
}
