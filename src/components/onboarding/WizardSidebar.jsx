import { Check, Lock } from "lucide-react";
import { cn } from "../../utils/cn";
import "./onboarding.css";

export default function WizardSidebar({ steps, current, maxReached, onSelect }) {
  return (
    <aside className="ob-side" aria-label="Progression de la création de profil">
      <ol className="ob-steps">
        {steps.map((step, i) => {
          const state =
            i < current ? "done" : i === current ? "current" : "todo";
          const clickable = i <= maxReached && i !== current;
          return (
            <li
              key={step.id}
              className={cn("ob-step", `ob-step--${state}`)}
              aria-current={i === current ? "step" : undefined}
            >
              <button
                type="button"
                className="ob-step__btn"
                onClick={() => clickable && onSelect(i)}
                disabled={!clickable}
              >
                <span className="ob-step__num">
                  {state === "done" ? (
                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                  ) : (
                    String(i + 1).padStart(2, "0")
                  )}
                </span>
                <span className="ob-step__title">{step.title}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="ob-side__note">
        <Lock size={15} aria-hidden="true" />
        Vos réponses sont conservées sur cet appareil uniquement — démonstration
        frontend, rien n'est envoyé à un serveur.
      </p>
    </aside>
  );
}
