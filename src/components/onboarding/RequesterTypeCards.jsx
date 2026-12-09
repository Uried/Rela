import { Check } from "lucide-react";
import { REQUESTER_TYPES } from "../../data/requesterContent";
import { cn } from "../../utils/cn";
import "./requester.css";

export default function RequesterTypeCards({
  value,
  onChange,
  error,
  touched,
  compact = false,
}) {
  return (
    <div className={cn("reqtype", compact && "reqtype--compact")}>
      <div className="reqtype__grid" role="radiogroup" aria-label="Type de profil">
        {REQUESTER_TYPES.map((t) => {
          const active = value === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={active}
              className={cn("reqtype__card", active && "reqtype__card--active")}
              onClick={() => onChange(t.id)}
            >
              <span className="reqtype__check" aria-hidden="true">
                {active && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="reqtype__icon" aria-hidden="true">
                <Icon size={22} strokeWidth={1.8} />
              </span>
              <span className="reqtype__title">{t.title}</span>
              <span className="reqtype__desc">{t.description}</span>
              {!compact && (
                <ul className="reqtype__criteria">
                  {t.criteria.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              )}
            </button>
          );
        })}
      </div>
      {touched && error && (
        <p className="reqtype__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
