import { Eye, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../../common/Button";
import { TERMS_SHARING } from "../../../data/authContent";
import { ROUTES } from "../../../routes/routes";
import "../onboarding.css";

export default function StepConfidentialite({ onPreview }) {
  return (
    <div className="ob-form">
      <section className="ob-private">
        <h2 className="ob-private__title">
          <Lock size={14} aria-hidden="true" />
          {TERMS_SHARING.title}
        </h2>
        {TERMS_SHARING.rules.map((rule) => (
          <p key={rule} className="ob-private__text">{rule}</p>
        ))}
        <Link to={ROUTES.terms}>{TERMS_SHARING.linkLabel}</Link>
      </section>
      <Button variant="secondary" onClick={onPreview}>
        <Eye size={16} aria-hidden="true" />
        {TERMS_SHARING.previewLabel}
      </Button>
    </div>
  );
}
