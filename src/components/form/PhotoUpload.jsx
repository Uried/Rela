import { useRef, useState } from "react";
import { AlertCircle, ImagePlus, X } from "lucide-react";
import { cn } from "../../utils/cn";
import "./form.css";

const MAX_SIZE = 5 * 1024 * 1024;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
const ACCEPT_ATTR = ACCEPTED.join(",");

export default function PhotoUpload({ id, label, value, onChange, optional = true }) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const pick = () => inputRef.current?.click();

  const handleFile = (file) => {
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setError("Format non accepté — utilisez JPG, PNG ou WebP.");
      return;
    }
    if (file.size > MAX_SIZE) {
      setError("Image trop lourde — 5 Mo maximum.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setError("");
      onChange({
        name: file.name,
        size: file.size,
        dataUrl: reader.result,
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={cn("photo", error && "photo--error")}>
      <span className="field__label" id={`${id}-label`}>
        {label}
        {optional && <span className="field__opt">facultatif</span>}
      </span>

      {value ? (
        <div className="photo__preview">
          <img src={value.dataUrl} alt="Aperçu de votre photo de profil" />
          <div className="photo__preview-meta">
            <p className="photo__preview-name">{value.name}</p>
            <p className="photo__preview-size">
              {(value.size / 1024 / 1024).toFixed(1)} Mo — prévisualisation
            </p>
            <div className="photo__preview-actions">
              <button
                type="button"
                className="photo__action"
                onClick={pick}
              >
                Remplacer
              </button>
              <button
                type="button"
                className="photo__action photo__action--remove"
                onClick={() => onChange(null)}
              >
                <X size={14} aria-hidden="true" />
                Retirer
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className={cn("photo__drop", dragging && "photo__drop--dragging")}
          onClick={pick}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          aria-labelledby={`${id}-label`}
        >
          <span className="photo__drop-icon">
            <ImagePlus size={22} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <span className="photo__drop-title">
            Ajouter une photo de profil
          </span>
          <span className="photo__drop-hint">
            JPG, PNG ou WebP — 5 Mo maximum. Glissez-déposez ou cliquez.
          </span>
        </button>
      )}

      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={ACCEPT_ATTR}
        className="visually-hidden"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {error && (
        <p className="field__error" role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
