import { useState } from "react";
import { Eye, FileText, Pencil, ShieldCheck } from "lucide-react";
import Button from "../../components/common/Button";
import EmptyState from "../../components/dashboard/EmptyState";
import ProfilePreview from "../../components/onboarding/ProfilePreview";
import RequesterBadge from "../../components/common/RequesterBadge";
import {
  loadProfileData,
  profileCompletenessDetail,
} from "../../utils/profileStore";
import { computeAge } from "../../utils/profileValidation";
import { ROUTES } from "../../routes/routes";

const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";

function Row({ label, value }) {
  if (!has(value)) return null;
  return (
    <div className="db-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export default function MonProfil() {
  const [data] = useState(loadProfileData);
  const [previewOpen, setPreviewOpen] = useState(false);

  if (!data) {
    return (
      <div className="dbp">
        <header className="dbp__head">
          <h1 className="dbp__title">Mon profil</h1>
        </header>
        <EmptyState
          icon={FileText}
          title="Aucun profil pour le moment"
          text="Créez votre profil public pour apparaître dans la découverte des membres."
          ctaTo={ROUTES.createProfile}
          ctaLabel="Créer mon profil"
        />
      </div>
    );
  }

  const { pct: completeness, missing } = profileCompletenessDetail(data);
  const age = computeAge(data.birthDate);

  return (
    <div className="dbp">
      <header className="dbp__head">
        <h1 className="dbp__title">Mon profil</h1>
        <p className="dbp__sub">
          Consultez et modifiez les informations de votre profil public.
        </p>
      </header>

      <section className="db-block">
        <div className="db-profile">
          <div className="db-profile__main">
            <p className="db-profile__name">
              {data.pseudo || "—"}
              {age !== null && `, ${age} ans`}
            </p>
            <RequesterBadge type={data.typeRequerant} />
            <p className="db-profile__meta">
              {[data.ville, data.paysResidence].filter(Boolean).join(", ")}
            </p>
          </div>
          <div className="db-profile__progress">
            <span className="db-profile__pct">{completeness}%</span>
            <span className="db-profile__bar" role="progressbar" aria-valuenow={completeness} aria-valuemin={0} aria-valuemax={100}>
              <span style={{ width: `${completeness}%` }} />
            </span>
            <span className="db-profile__hint">Complétude</span>
          </div>
        </div>

        {missing.length > 0 && (
          <div className="db-missing">
            <p className="db-missing__title">
              Éléments à compléter ({missing.length})
            </p>
            <ul className="db-missing__list">
              {missing.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <Button variant="secondary" size="sm" to={ROUTES.createProfile}>
              Compléter mon profil
            </Button>
          </div>
        )}

        <dl className="db-rows">
          <Row label="Sexe" value={data.sexe} />
          <Row label="Situation" value={data.situationMatrimoniale} />
          <Row label="Niveau d'études" value={data.niveauEtudes} />
          <Row label="Domaine professionnel" value={data.domaineProfessionnel} />
          <Row
            label="Langues"
            value={
              [data.niveauFrancais && `FR ${data.niveauFrancais}`, data.niveauAnglais && `EN ${data.niveauAnglais}`]
                .filter(Boolean)
                .join(" · ")
            }
          />
          <Row label="Province envisagée" value={data.province} />
          <Row label="Avancement du projet" value={data.avancement} />
        </dl>

        <div className="db-visibility">
          <p className="db-visibility__note">
            <ShieldCheck size={13} aria-hidden="true" />
            Vos coordonnées ne font jamais partie des informations publiques.
          </p>
        </div>

        <div className="db-actions">
          <Button to={ROUTES.createProfile}>
            <Pencil size={15} aria-hidden="true" />
            Modifier mon profil
          </Button>
          <Button variant="secondary" onClick={() => setPreviewOpen(true)}>
            <Eye size={15} aria-hidden="true" />
            Aperçu public
          </Button>
        </div>
      </section>

      {previewOpen && (
        <ProfilePreview data={data} onClose={() => setPreviewOpen(false)} />
      )}
    </div>
  );
}
