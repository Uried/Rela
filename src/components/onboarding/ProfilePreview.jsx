import {
  Briefcase,
  Eye,
  GraduationCap,
  Languages,
  Lock,
  MapPinned,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { computeAge } from "../../utils/profileValidation";
import RequesterBadge from "../common/RequesterBadge";
import "./onboarding.css";

const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";

function Row({ label, value }) {
  if (!has(value)) return null;
  return (
    <div className="pv-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export default function ProfilePreview({ data, onClose }) {
  const age = computeAge(data.birthDate);
  const tests = [
    has(data.tcf) && `TCF : ${data.tcf}`,
    has(data.tef) && `TEF : ${data.tef}`,
    has(data.ielts) && `IELTS : ${data.ielts}`,
  ].filter(Boolean);
  const experiences = data.experiences
    .filter((e) => e.poste)
    .map((e) =>
      [e.poste, e.organisation, e.periode].filter(has).join(" · "),
    );

  return (
    <div className="pv-overlay" role="dialog" aria-modal="true" aria-label="Aperçu du profil public">
      <div className="pv">
        <header className="pv__top">
          <p className="pv__badge">
            <Eye size={14} aria-hidden="true" />
            Aperçu public — ce que les autres membres verront
          </p>
          <button
            type="button"
            className="pv__close"
            onClick={onClose}
            aria-label="Fermer l'aperçu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="pv__body">
          <div className="pv__head">
            <span className="pv__avatar">
              <User size={30} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <p className="pv__name">
                {has(data.pseudo) ? data.pseudo : "Votre pseudo"}
              </p>
              <p className="pv__meta">
                {age !== null && `${age} ans`}
                {age !== null && has(data.sexe) && " · "}
                {data.sexe}
                {has(data.ville) && ` · ${data.ville}`}
                {has(data.paysResidence) && `, ${data.paysResidence}`}
              </p>
              <RequesterBadge type={data.typeRequerant} />
              {data.relationTypes.length > 0 && (
                <ul className="pv__chips">
                  {data.relationTypes.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {has(data.presentation) && (
            <p className="pv__presentation">{data.presentation}</p>
          )}

          {(data.centresInteret?.length > 0 ||
            data.competences?.length > 0 ||
            has(data.objectifs)) && (
            <div className="pv__section">
              <p className="pv__section-title">
                <User size={15} aria-hidden="true" />
                Centres d'intérêt & objectifs
              </p>
              {data.centresInteret?.length > 0 && (
                <ul className="pv__chips pv__chips--soft">
                  {data.centresInteret.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              )}
              {data.competences?.length > 0 && (
                <ul className="pv__chips pv__chips--soft">
                  {data.competences.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              )}
              {has(data.objectifs) && (
                <p className="pv__text">{data.objectifs}</p>
              )}
            </div>
          )}

          <div className="pv__section">
            <p className="pv__section-title">
              <GraduationCap size={15} aria-hidden="true" />
              Formation
            </p>
            <dl className="pv__grid">
              <Row label="Niveau d'études" value={data.niveauEtudes} />
              <Row label="Domaine" value={data.domaineFormation} />
            </dl>
          </div>

          <div className="pv__section">
            <p className="pv__section-title">
              <Briefcase size={15} aria-hidden="true" />
              Parcours professionnel
            </p>
            <dl className="pv__grid">
              <Row
                label="Domaine professionnel"
                value={data.domaineProfessionnel}
              />
            </dl>
            {experiences.length > 0 && (
              <ul className="pv__list">
                {experiences.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="pv__section">
            <p className="pv__section-title">
              <Languages size={15} aria-hidden="true" />
              Langues
            </p>
            <dl className="pv__grid">
              <Row label="Français" value={data.niveauFrancais} />
              <Row label="Anglais" value={data.niveauAnglais} />
            </dl>
            {tests.length > 0 && (
              <ul className="pv__chips pv__chips--soft">
                {tests.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="pv__section pv__section--projet">
            <p className="pv__section-title">
              <MapPinned size={15} aria-hidden="true" />
              Projet Canada
            </p>
            <dl className="pv__grid">
              <Row label="Province envisagée" value={data.province} />
              <Row label="Avancement" value={data.avancement} />
            </dl>
            {has(data.crs) && (
              <p className="pv__crs">
                Score CRS : {data.crs}
                <span className="pv__crs-note">déclaré par le membre</span>
              </p>
            )}
            {has(data.projetDescription) && (
              <p className="pv__text">{data.projetDescription}</p>
            )}
          </div>

          <div className="pv__private">
            <p className="pv__private-title">
              <ShieldCheck size={15} aria-hidden="true" />
              Informations privées — jamais affichées
            </p>
            <ul className="pv__private-list">
              <li>
                <Lock size={13} aria-hidden="true" /> Numéro de téléphone
              </li>
              <li>
                <Lock size={13} aria-hidden="true" /> Adresse e-mail
              </li>
              <li>
                <Lock size={13} aria-hidden="true" /> Date de naissance exacte
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
