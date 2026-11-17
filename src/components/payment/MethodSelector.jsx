import { Check } from "lucide-react";
import { PAYMENT_METHODS } from "../../data/paymentContent";
import { cn } from "../../utils/cn";

export default function MethodSelector({ value, onChange }) {
  return (
    <div className="pms" role="radiogroup" aria-label="Moyen de paiement">
      {PAYMENT_METHODS.map((m) => {
        const selected = value === m.id;
        return (
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={selected}
            className={cn("pm", m.variant, selected && "pm--selected")}
            onClick={() => onChange(m.id)}
          >
            <span className="pm__badge" aria-hidden="true">
              {m.short}
            </span>
            <span className="pm__body">
              <span className="pm__name">{m.name}</span>
              <span className="pm__hint">{m.hint}</span>
            </span>
            <span className="pm__check" aria-hidden="true">
              {selected && <Check size={15} strokeWidth={3} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
