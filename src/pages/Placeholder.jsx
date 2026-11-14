import { useLocation } from "react-router-dom";
import { Clock } from "lucide-react";
import { PLACEHOLDER_TITLES } from "../routes/routes";
import Button from "../components/common/Button";
import "./pages.css";

export default function Placeholder() {
  const { pathname } = useLocation();
  const title = PLACEHOLDER_TITLES[pathname] ?? "Page en préparation";

  return (
    <section className="status-page">
      <div className="container status-page__inner">
        <span className="status-page__icon">
          <Clock size={20} aria-hidden="true" />
        </span>
        <p className="eyebrow">Bientôt disponible</p>
        <h1 className="status-page__title">{title}</h1>
        <p className="status-page__text">
          Cette page est en cours de préparation. Elle sera développée dans une
          prochaine étape.
        </p>
        <Button to="/" variant="secondary">
          Retour à l'accueil
        </Button>
      </div>
    </section>
  );
}
