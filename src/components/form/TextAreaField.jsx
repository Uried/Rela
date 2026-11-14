import { AlertCircle } from "lucide-react";
import { cn } from "../../utils/cn";
import "./form.css";

export default function TextAreaField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  touched,
  required = false,
  optional = false,
  hint,
  placeholder,
  rows = 4,
  maxLength,
}) {
  const showError = Boolean(touched && error);
  const count = value.length;

  const describedBy =
    [
      showError ? `${id}-error` : null,
      hint && !showError ? `${id}-hint` : null,
      maxLength ? `${id}-count` : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={cn("field", showError && "field--error")}>
      <label htmlFor={id} className="field__label">
        {label}
        {required && (
          <span className="field__req" aria-hidden="true">
            *
          </span>
        )}
        {optional && <span className="field__opt">facultatif</span>}
      </label>

      <div className="field__control">
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          rows={rows}
          maxLength={maxLength}
          aria-invalid={showError || undefined}
          aria-describedby={describedBy}
        />
      </div>

      <div className="field__foot">
        {showError ? (
          <p id={`${id}-error`} className="field__error" role="alert">
            <AlertCircle size={14} aria-hidden="true" />
            {error}
          </p>
        ) : hint ? (
          <p id={`${id}-hint`} className="field__hint">
            {hint}
          </p>
        ) : (
          <span />
        )}
        {maxLength && (
          <p id={`${id}-count`} className="field__count">
            {count}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
}
