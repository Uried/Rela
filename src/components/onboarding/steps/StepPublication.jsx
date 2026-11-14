import { Check, Eye } from "lucide-react";
import Button from "../../common/Button";
import CheckboxField from "../../form/CheckboxField";
import { CONSENTS } from "../../../data/onboardingContent";
import "../onboarding.css";

export default function StepPublication({ data, update, onPreview }) {
  return (
    <div className="ob-form">
      <ul className="ob-privacy">
        {CONSENTS.privacyPoints.map((point) => (
          <li key={point}>
            <Check size={16} strokeWidth={2.4} aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>

      <div className="ob-consents">
        <div>
          <CheckboxField
            id="consentPublish"
            checked={data.consentPublish}
            onChange={(e) => update("consentPublish", e.target.checked)}
          >
            {CONSENTS.publish.label}
          </CheckboxField>
          <p className="ob-consents__hint">{CONSENTS.publish.note}</p>
        </div>

        <div>
          <CheckboxField
            id="consentShare"
            checked={data.consentShare}
            onChange={(e) => update("consentShare", e.target.checked)}
          >
            {CONSENTS.share.label}
          </CheckboxField>
          <p className="ob-consents__hint">{CONSENTS.share.note}</p>
        </div>
      </div>

      {!data.consentPublish && (
        <p className="ob-note">
          Sans autorisation de publication, votre profil restera un brouillon
          privé : il ne sera présenté comme visible à aucun membre.
        </p>
      )}

      <Button
        variant="secondary"
        size="md"
        className="ob-preview-btn"
        onClick={onPreview}
      >
        <Eye size={16} aria-hidden="true" />
        Voir l'aperçu de mon profil public
      </Button>
    </div>
  );
}
