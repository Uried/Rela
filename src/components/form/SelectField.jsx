import { AlertCircle, ChevronDown } from "lucide-react";
import { cn } from "../../utils/cn";
import "./form.css";

export default function SelectField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  touched,
  required = false,
  optional = false,
  placeholder = "Sélectionner…",
  emptyOption,
  options,
}) {
  const showError = Boolean(touched && error);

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

      <div className="field__control field__control--select">
        <select
          id={id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={showError || undefined}
          aria-describedby={showError ? `${id}-error` : undefined}
        >
          {emptyOption ? (
            <option value="">{emptyOption}</option>
          ) : (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) =>
            typeof opt === "string" ? (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ) : (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ),
          )}
        </select>
        <ChevronDown size={16} className="field__chevron" aria-hidden="true" />
      </div>

      {showError && (
        <p id={`${id}-error`} className="field__error" role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
