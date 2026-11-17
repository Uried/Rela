import { History } from "lucide-react";
import CheckboxField from "../form/CheckboxField";
import {
  CONTACT_GRANTS,
  DEMO_HISTORY,
  PRIVACY_INFO,
} from "../../data/onboardingContent";
import { cn } from "../../utils/cn";
import "../onboarding/onboarding.css";

export default function ConsentGrants({ grants, history, onToggle }) {
  const fullHistory = [...DEMO_HISTORY, ...history];

  return (
    <>
      <p className="ob-subhead">Autorisations de partage</p>

      <div className="ob-grants">
        {CONTACT_GRANTS.map((grant) => {
          const active = Boolean(grants[grant.key]);
          return (
            <div key={grant.key} className="ob-grant">
              <div className="ob-grant__head">
                <span className="ob-grant__label">{grant.label}</span>
                <span
                  className={cn(
                    "ob-grant__state",
                    active && "ob-grant__state--on",
                  )}
                >
                  {active ? "Autorisé" : "Non autorisé"}
                </span>
              </div>
              <p className="ob-grant__text">{grant.text}</p>
              <CheckboxField
                id={`grant-${grant.key}`}
                checked={active}
                onChange={(e) => onToggle(grant, e.target.checked)}
              >
                {active
                  ? "Désactiver cette autorisation"
                  : "Activer cette autorisation"}
              </CheckboxField>
            </div>
          );
        })}
      </div>

      <p className="ob-note">{PRIVACY_INFO.withdrawal}</p>

      <div className="ob-history">
        <p className="ob-history__title">
          <History size={14} aria-hidden="true" />
          Historique des consentements
        </p>
        <ul className="ob-history__list">
          {fullHistory.map((h, i) => (
            <li key={`${h.at}-${i}`}>
              <span className="ob-history__at">{h.at}</span>
              {h.action}
            </li>
          ))}
        </ul>
        <p className="ob-history__demo">{PRIVACY_INFO.historyLabel}</p>
      </div>
    </>
  );
}
