import { AlertCircle, Plus, Trash2 } from "lucide-react";
import SelectField from "../form/SelectField";
import TextField from "../form/TextField";
import "./onboarding.css";

export default function RepeatableGroup({
  legend,
  hint,
  entries,
  onChange,
  fields,
  addLabel,
  emptyLabel,
  error,
  touched,
  minEntries = 0,
}) {
  const showError = Boolean(touched && error);

  const emptyEntry = () =>
    Object.fromEntries(fields.map((f) => [f.name, ""]));

  const update = (index, name, value) =>
    onChange(entries.map((e, i) => (i === index ? { ...e, [name]: value } : e)));

  const remove = (index) =>
    onChange(entries.filter((_, i) => i !== index));

  const add = () => onChange([...entries, emptyEntry()]);

  return (
    <fieldset className="rep">
      <legend className="field__label">
        {legend}
        {hint && <span className="field__opt">{hint}</span>}
      </legend>

      {entries.length === 0 && emptyLabel && (
        <p className="rep__empty">{emptyLabel}</p>
      )}

      {entries.map((entry, i) => (
        <div className="rep__entry" key={i}>
          <div className="rep__grid">
            {fields.map((f) =>
              f.type === "select" ? (
                <SelectField
                  key={f.name}
                  id={`rep-${legend}-${i}-${f.name}`}
                  label={f.label}
                  value={entry[f.name]}
                  onChange={(e) => update(i, f.name, e.target.value)}
                  options={f.options}
                  required={f.required}
                  optional={!f.required}
                  placeholder={f.placeholder}
                />
              ) : (
                <TextField
                  key={f.name}
                  id={`rep-${legend}-${i}-${f.name}`}
                  label={f.label}
                  value={entry[f.name]}
                  onChange={(e) => update(i, f.name, e.target.value)}
                  required={f.required}
                  optional={!f.required}
                  placeholder={f.placeholder}
                />
              ),
            )}
          </div>
          {entries.length > minEntries && (
            <button
              type="button"
              className="rep__remove"
              onClick={() => remove(i)}
              aria-label={`Retirer cette entrée`}
            >
              <Trash2 size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      ))}

      <button type="button" className="rep__add" onClick={add}>
        <Plus size={15} aria-hidden="true" />
        {addLabel}
      </button>

      {showError && (
        <p className="field__error" role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          {error}
        </p>
      )}
    </fieldset>
  );
}

