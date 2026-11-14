import { Check } from "lucide-react";
import { PASSWORD_RULES } from "../../utils/validation";
import { cn } from "../../utils/cn";
import "./form.css";

export default function PasswordRequirements({ value }) {
  return (
    <ul className="pw-rules" aria-label="Exigences du mot de passe">
      {PASSWORD_RULES.map((rule) => {
        const ok = rule.test(value);
        return (
          <li key={rule.id} className={cn("pw-rules__item", ok && "pw-rules__item--ok")}>
            <Check size={12} strokeWidth={3} aria-hidden="true" />
            {rule.label}
          </li>
        );
      })}
    </ul>
  );
}
