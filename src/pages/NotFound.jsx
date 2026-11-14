import { Compass } from "lucide-react";
import Button from "../components/common/Button";
import "./pages.css";

export default function NotFound() {
  return (
    <section className="status-page">
      <div className="container status-page__inner">
        <span className="status-page__icon">
          <Compass size={20} aria-hidden="true" />
        </span>
        <p className="eyebrow">Erreur 404</p>
        <h1 className="status-page__title">Page introuvable</h1>
        <p className="status-page__text">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <Button to="/" variant="secondary">
          Retour à l'accueil
        </Button>
      </div>
    </section>
  );
}
