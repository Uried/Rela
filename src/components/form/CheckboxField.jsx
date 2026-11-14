import { AlertCircle, Check } from "lucide-react";
import { cn } from "../../utils/cn";
import "./form.css";

export default function CheckboxField({
  id,
  checked,
  onChange,
  error,
  touched,
  children,
}) {
  const showError = Boolean(touched && error);

  return (
    <div className={cn("check", showError && "check--error")}>
      <label className="check__label" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          className="check__input"
          checked={checked}
          onChange={onChange}
          aria-invalid={showError || undefined}
          aria-describedby={showError ? `${id}-error` : undefined}
        />
        <span className="check__box" aria-hidden="true">
          <Check size={12} strokeWidth={3.2} />
        </span>
        <span className="check__text">{children}</span>
      </label>
      {showError && (
        <p id={`${id}-error`} className="field__error" role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
