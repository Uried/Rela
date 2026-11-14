import { AlertCircle, Check } from "lucide-react";
import { cn } from "../../utils/cn";
import "./form.css";

export default function TextField({
  id,
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  touched,
  required = false,
  optional = false,
  hint,
  autoComplete,
  placeholder,
  rightSlot,
  inputProps,
}) {
  const showError = Boolean(touched && error);
  const showValid = Boolean(touched && !error && value.trim() !== "");

  const describedBy =
    [
      showError ? `${id}-error` : null,
      hint && !showError ? `${id}-hint` : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div
      className={cn(
        "field",
        showError && "field--error",
        showValid && "field--valid",
      )}
    >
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
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={showError || undefined}
          aria-describedby={describedBy}
          {...inputProps}
        />
        {rightSlot}
        {showValid && (
          <Check className="field__check" size={16} aria-hidden="true" />
        )}
      </div>

      {hint && !showError && (
        <p id={`${id}-hint`} className="field__hint">
          {hint}
        </p>
      )}
      {showError && (
        <p id={`${id}-error`} className="field__error" role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
