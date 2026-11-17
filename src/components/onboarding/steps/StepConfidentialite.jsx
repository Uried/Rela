import { Check, Eye, EyeOff, Lock } from "lucide-react";
import Button from "../../common/Button";
import ConsentGrants from "../../consent/ConsentGrants";
import { PRIVACY_INFO } from "../../../data/onboardingContent";
import { cn } from "../../../utils/cn";
import "../onboarding.css";

function formatNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} · ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function StepConfidentialite({ data, update, onPreview }) {
  const toggleGrant = (grant, active) => {
    update("consentGrants", { ...data.consentGrants, [grant.key]: active });
    update("consentHistory", [
      ...data.consentHistory,
      {
        at: formatNow(),
        action: `Partage « ${grant.label} » ${active ? "activé" : "désactivé"}`,
      },
    ]);
  };

  return (
    <div className="ob-form">
      <div className="ob-private">
        <p className="ob-private__title">
          <Lock size={14} aria-hidden="true" />
          {PRIVACY_INFO.title}
        </p>
        <p className="ob-private__text">{PRIVACY_INFO.note}</p>
      </div>

      <ConsentGrants
        grants={data.consentGrants}
        history={data.consentHistory}
        onToggle={toggleGrant}
      />

      <div className="ob-visibility">
        <p className="ob-subhead">Visibilité du profil</p>
        <div className="ob-visibility__toggle" role="group" aria-label="Visibilité du profil">
          <button
            type="button"
            className={cn(
              "ob-visibility__opt",
              data.profileVisible && "ob-visibility__opt--on",
            )}
            onClick={() => update("profileVisible", true)}
            aria-pressed={data.profileVisible}
          >
            <Eye size={15} aria-hidden="true" />
            Profil visible
          </button>
          <button
            type="button"
            className={cn(
              "ob-visibility__opt",
              !data.profileVisible && "ob-visibility__opt--on",
            )}
            onClick={() => update("profileVisible", false)}
            aria-pressed={!data.profileVisible}
          >
            <EyeOff size={15} aria-hidden="true" />
            Profil masqué
          </button>
        </div>
        <p className="ob-note">{PRIVACY_INFO.visibility}</p>
      </div>

      <div className="ob-preview-cta">
        <p className="ob-preview-cta__text">
          <Check size={15} aria-hidden="true" />
          Vérifiez ce que les autres membres pourront consulter.
        </p>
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
    </div>
  );
}
