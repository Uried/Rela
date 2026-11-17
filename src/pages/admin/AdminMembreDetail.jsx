import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Briefcase,
  GraduationCap,
  Languages,
  Lock,
  MapPinned,
  ShieldCheck,
  User,
} from "lucide-react";
import StatusPill from "../../components/admin/StatusPill";
import { useAdmin } from "../../context/AdminContext";
import {
  ACCOUNT_STATUSES,
  ADMIN_TEXT,
  PROFILE_STATUSES,
} from "../../data/adminContent";
import { CONTACT_GRANTS } from "../../data/onboardingContent";
import { requestStatusMeta } from "../../utils/requestStatus";
import { formatDate, formatDateTime } from "../../utils/format";
import { ROUTES } from "../../routes/routes";

const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";

function Row({ label, value }) {
  if (!has(value) && value !== 0) return null;
  return (
    <div className="adrow">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export default function AdminMembreDetail() {
  const { id } = useParams();
  const { members, requests, logAction } = useAdmin();
  const m = members.find((x) => x.id === id);
  const logged = useRef(false);

  useEffect(() => {
    if (m && !logged.current) {
      logged.current = true;
      logAction(
        "Consultation des informations privées",
        m.pseudo,
        "Consultation de la fiche membre",
      );
    }
  }, [m, logAction]);

  if (!m) {
    return (
      <div className="admp">
        <h1 className="admp__title">Membre introuvable</h1>
        <Link to={ROUTES.adminMembers} className="adback">
          <ArrowLeft size={15} aria-hidden="true" /> Retour aux membres
        </Link>
      </div>
    );
  }

  const sent = requests.filter((r) => r.requesterId === m.id);
  const received = requests.filter((r) => r.targetId === m.id);
  const tests = [m.tcf && `TCF ${m.tcf}`, m.tef && `TEF ${m.tef}`, m.ielts && `IELTS ${m.ielts}`].filter(Boolean);

  return (
    <div className="admp">
      <Link to={ROUTES.adminMembers} className="adback">
        <ArrowLeft size={15} aria-hidden="true" /> Membres
      </Link>

      <header className="admp__head">
        <h1 className="admp__title">{m.pseudo}</h1>
        <p className="admp__sub">
          {m.prenom} {m.nom} · {m.ville}, {m.paysResidence}
        </p>
        <div className="admp__pills">
          <StatusPill tone={ACCOUNT_STATUSES[m.accountStatus]?.tone}>
            Compte : {ACCOUNT_STATUSES[m.accountStatus]?.label}
          </StatusPill>
          <StatusPill tone={PROFILE_STATUSES[m.profileStatus]?.tone}>
            Profil : {PROFILE_STATUSES[m.profileStatus]?.label}
          </StatusPill>
        </div>
      </header>

      <section className="ablock ablock--private">
        <h2 className="ablock__title">
          <Lock size={14} aria-hidden="true" /> Compte (privé)
        </h2>
        <p className="ablock__note">
          <ShieldCheck size={12} aria-hidden="true" /> {ADMIN_TEXT.privateNotice}
        </p>
        <dl className="adrows">
          <Row label="Identité" value={`${m.prenom} ${m.nom}`} />
          <Row label="E-mail" value={m.email} />
          <Row label="Téléphone" value={m.phone} />
          <Row label="Inscription" value={formatDate(m.registeredAt)} />
          <Row label="Statut du compte" value={ACCOUNT_STATUSES[m.accountStatus]?.label} />
        </dl>
      </section>

      <section className="ablock">
        <h2 className="ablock__title">
          <User size={14} aria-hidden="true" /> Profil public
        </h2>
        <dl className="adrows">
          <Row label="Âge" value={`${m.age} ans`} />
          <Row label="Sexe" value={m.sexe} />
          <Row label="Situation" value={m.situationMatrimoniale} />
          <Row label="Niveau d'études" value={m.niveauEtudes} />
          <Row label="Mise en relation recherchée" value={m.relationTypes.join(", ")} />
        </dl>
        <p className="admp__pres">{m.presentation}</p>
      </section>

      <div className="admp__grid">
        <section className="ablock">
          <h2 className="ablock__title">
            <GraduationCap size={14} aria-hidden="true" /> Formation
          </h2>
          <dl className="adrows">
            <Row label="Domaine" value={m.domaineFormation} />
          </dl>
          <ul className="adlist">
            {m.diplomes.map((d) => (
              <li key={d.intitule}>
                {d.intitule}
                <span>{[d.etablissement, d.annee].filter(has).join(" · ")}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="ablock">
          <h2 className="ablock__title">
            <Briefcase size={14} aria-hidden="true" /> Professionnel
          </h2>
          <dl className="adrows">
            <Row label="Domaine" value={m.domaineProfessionnel} />
          </dl>
          <ul className="adlist">
            {m.experiences.map((e) => (
              <li key={`${e.poste}-${e.periode}`}>
                {e.poste}
                <span>{[e.organisation, e.periode].filter(has).join(" · ")}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="ablock">
          <h2 className="ablock__title">
            <Languages size={14} aria-hidden="true" /> Langues
          </h2>
          <dl className="adrows">
            <Row label="Français" value={m.niveauFrancais} />
            <Row label="Anglais" value={m.niveauAnglais} />
            {tests.length > 0 && <Row label="Tests" value={tests.join(" · ")} />}
          </dl>
        </section>

        <section className="ablock ablock--projet">
          <h2 className="ablock__title">
            <MapPinned size={14} aria-hidden="true" /> Projet Canada
          </h2>
          <dl className="adrows">
            <Row label="Province" value={m.province} />
            <Row label="Avancement" value={m.avancement} />
            {has(m.crs) && <Row label="Score CRS (déclaré)" value={m.crs} />}
          </dl>
        </section>
      </div>

      <section className="ablock ablock--private">
        <h2 className="ablock__title">
          <Lock size={14} aria-hidden="true" /> Confidentialité — autorisations
        </h2>
        <ul className="agrants">
          {CONTACT_GRANTS.map((g) => (
            <li key={g.key}>
              <span>{g.label}</span>
              <StatusPill tone={m.consentGrants?.[g.key] ? "success" : "neutral"}>
                {m.consentGrants?.[g.key] ? "Autorisé" : "Non autorisé"}
              </StatusPill>
            </li>
          ))}
        </ul>
        {m.consentHistory?.length > 0 && (
          <ul className="adlist adlist--history">
            {m.consentHistory.map((h, i) => (
              <li key={i}>
                {h.action}
                <span>{h.at}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="ablock">
        <h2 className="ablock__title">Activité</h2>
        <dl className="adrows">
          <Row label="Demandes effectuées" value={sent.length} />
          <Row label="Demandes reçues" value={received.length} />
        </dl>
        {sent.length + received.length > 0 && (
          <ul className="adlist">
            {[...sent.map((r) => ({ r, dir: "envoyée" })), ...received.map((r) => ({ r, dir: "reçue" }))]
              .sort((a, b) => new Date(b.r.createdAt) - new Date(a.r.createdAt))
              .map(({ r, dir }) => (
                <li key={r.id}>
                  {r.id} — demande {dir}
                  <span>
                    {formatDateTime(r.createdAt)} ·{" "}
                    {requestStatusMeta(r).label}
                  </span>
                </li>
              ))}
          </ul>
        )}
        <p className="admp__note">
          <Lock size={12} aria-hidden="true" />
          La consultation de cette fiche a été consignée dans le journal
          d'activité.
        </p>
      </section>
    </div>
  );
}
