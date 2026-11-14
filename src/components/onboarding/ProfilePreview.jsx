import { useEffect } from "react";
import {
  Briefcase,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Languages,
  Lock,
  MapPin,
  User,
  X,
} from "lucide-react";
import { computeAge } from "../../utils/profileValidation";
import "./onboarding.css";

export default function ProfilePreview({ data, onClose }) {
  const age = computeAge(data.birthDate);
  const languages = data.langues.filter((l) => l.langue && l.niveau);
  const diplomas = data.diplomes.filter((d) => d.intitule.trim());
  const experiences = data.experiences.filter((e) => e.poste.trim());
  const tags = [data.situationMatrimoniale, data.relationType, data.enfants]
    .filter(Boolean)
    .slice(0, 3);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="preview-overlay" onClick={onClose}>
      <div
        className="preview"
        role="dialog"
        aria-modal="true"
        aria-label="Aperçu de votre profil public"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="preview__close"
          onClick={onClose}
          aria-label="Fermer l'aperçu"
        >
          <X size={17} aria-hidden="true" />
        </button>

        <p className="preview__label">Aperçu du profil public</p>

        <div className="preview__photo">
          {data.photo ? (
            <img src={data.photo.dataUrl} alt="Votre photo de profil" />
          ) : (
            <span className="preview__photo-fallback">
              <User size={34} strokeWidth={1.4} aria-hidden="true" />
            </span>
          )}
        </div>

        <h3 className="preview__name">
          {data.displayName || "Votre nom d'affichage"}
          {age !== null && <span>, {age} ans</span>}
        </h3>
        <p className="preview__location">
          <MapPin size={14} aria-hidden="true" />
          {[data.ville, data.paysResidence].filter(Boolean).join(", ") ||
            "Votre localisation"}
        </p>

        {tags.length > 0 && (
          <ul className="preview__chips">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

        {data.presentation.trim() && (
          <div className="preview__section">
            <h4>À propos</h4>
            <p>{data.presentation}</p>
          </div>
        )}

        <div className="preview__section">
          <h4>
            <GraduationCap size={14} aria-hidden="true" /> Formation
          </h4>
          <p>
            {[data.niveauEtudes, data.domaineFormation]
              .filter(Boolean)
              .join(" — ") || "Non renseigné"}
          </p>
          {diplomas.length > 0 && (
            <p className="preview__muted">
              {diplomas.map((d) => d.intitule).join(" · ")}
            </p>
          )}
        </div>

        <div className="preview__section">
          <h4>
            <Briefcase size={14} aria-hidden="true" /> Parcours professionnel
          </h4>
          <p>
            {[data.profession, data.domaineActivite]
              .filter(Boolean)
              .join(" — ") || "Non renseigné"}
          </p>
          {experiences.length > 0 && (
            <p className="preview__muted">
              {experiences
                .map((e) =>
                  [e.poste, e.organisation].filter(Boolean).join(", "),
                )
                .join(" · ")}
            </p>
          )}
        </div>

        {languages.length > 0 && (
          <div className="preview__section">
            <h4>
              <Languages size={14} aria-hidden="true" /> Langues
            </h4>
            <ul className="preview__chips preview__chips--left">
              {languages.map((l) => (
                <li key={`${l.langue}-${l.niveau}`}>
                  {l.langue} · {l.niveau}
                </li>
              ))}
            </ul>
          </div>
        )}

        {(data.destinations.length > 0 || data.mobiliteType) && (
          <div className="preview__section">
            <h4>
              <Globe2 size={14} aria-hidden="true" /> Projet de mobilité
            </h4>
            {data.mobiliteType && <p>{data.mobiliteType}</p>}
            {data.destinations.length > 0 && (
              <p className="preview__muted">
                Destinations : {data.destinations.join(", ")}
              </p>
            )}
          </div>
        )}

        {data.interets.length > 0 && (
          <div className="preview__section">
            <h4>
              <HeartHandshake size={14} aria-hidden="true" /> Centres d'intérêt
            </h4>
            <ul className="preview__chips preview__chips--left">
              {data.interets.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="preview__locked">
          <Lock size={15} aria-hidden="true" />
          <p>
            <strong>Coordonnées masquées</strong>
            <span>E-mail et téléphone — disponibles uniquement après déblocage</span>
          </p>
        </div>
      </div>
    </div>
  );
}
