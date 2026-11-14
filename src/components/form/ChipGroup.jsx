import { AlertCircle, Check } from "lucide-react";
import { cn } from "../../utils/cn";
import "./form.css";

export default function ChipGroup({
  id,
  label,
  options,
  value,
  onChange,
  error,
  touched,
  required = false,
  optional = false,
  multiple = true,
}) {
  const showError = Boolean(touched && error);
  const selected = Array.isArray(value) ? value : value ? [value] : [];

  const toggle = (option) => {
    if (multiple) {
      onChange(
        selected.includes(option)
          ? selected.filter((v) => v !== option)
          : [...selected, option],
      );
    } else {
      onChange(selected.includes(option) ? "" : option);
    }
  };

  return (
    <fieldset className={cn("chip-group", showError && "chip-group--error")}>
      <legend className="field__label">
        {label}
        {required && (
          <span className="field__req" aria-hidden="true">
            *
          </span>
        )}
        {optional && <span className="field__opt">facultatif</span>}
      </legend>

      <div className="chip-group__options" role="group" aria-describedby={showError ? `${id}-error` : undefined}>
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              className={cn("chip", active && "chip--active")}
              onClick={() => toggle(option)}
              aria-pressed={active}
            >
              {active && <Check size={13} strokeWidth={3} aria-hidden="true" />}
              {option}
            </button>
          );
        })}
      </div>

      {showError && (
        <p id={`${id}-error`} className="field__error" role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          {error}
        </p>
      )}
    </fieldset>
  );
}
