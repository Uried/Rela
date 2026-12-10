import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Bookmark,
  Briefcase,
  GraduationCap,
  Heart,
  Languages,
  Lock,
  MapPin,
  MapPinned,
  User,
} from "lucide-react";
import Button from "../components/common/Button";
import RequesterBadge from "../components/common/RequesterBadge";
import RequestModal from "../components/payment/RequestModal";
import { MEMBERS } from "../data/members";
import { PROFILE_DETAIL as T } from "../data/discoverContent";
import { useApp } from "../context/AppContext";
import { ROUTES, paymentPath } from "../routes/routes";
import { cn } from "../utils/cn";
import "./discover.css";

const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";

export default function ProfilDetail() {
  const { id } = useParams();
  const member = MEMBERS.find((m) => m.id === id);
  const navigate = useNavigate();
  const {
    isLiked,
    isFavorite,
    toggleLike,
    toggleFavorite,
    recordView,
    createRequest,
    requireMemberAction,
  } = useApp();
  const [askOpen, setAskOpen] = useState(false);

  const startRequest = () => {
    const requestId = createRequest(member.id);
    if (requestId) navigate(paymentPath(requestId));
  };

  useEffect(() => {
    recordView(id);
  }, [id, recordView]);

  if (!member) {
    return (
      <div className="container pnf">
        <h1 className="pnf__title">{T.notFoundTitle}</h1>
        <p className="pnf__text">{T.notFoundText}</p>
        <Button to={ROUTES.profiles}>{T.notFoundCta}</Button>
      </div>
    );
  }

  const liked = isLiked(member.id);
  const fav = isFavorite(member.id);
  const initials = member.pseudo
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const tests = [
    has(member.tcf) && `TCF : ${member.tcf}`,
    has(member.tef) && `TEF : ${member.tef}`,
    has(member.ielts) && `IELTS : ${member.ielts}`,
  ].filter(Boolean);

  return (
    <div className="pd">
      <div className="container">
        <Link to={ROUTES.profiles} className="pd__back">
          <ArrowLeft size={16} aria-hidden="true" />
          {T.back}
        </Link>

        <header className="pd__head">
          <span className="pd__avatar" aria-hidden="true">
            {initials}
          </span>
          <div className="pd__id">
            <h1 className="pd__name">
              {member.pseudo}
              <span> · {member.age} ans</span>
            </h1>
            <RequesterBadge type={member.typeRequerant} />
            <p className="pd__meta">
              <MapPin size={14} aria-hidden="true" />
              {member.ville}, {member.paysResidence}
            </p>
            <ul className="pd__chips">
              {member.relationTypes.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="pd__actions">
            <button
              type="button"
              className={cn("pd__act", liked && "pd__act--liked")}
              onClick={() => toggleLike(member.id)}
              aria-pressed={liked}
            >
              <Heart size={16} fill={liked ? "currentColor" : "none"} aria-hidden="true" />
              {liked ? "Liké" : "Like"}
            </button>
            <button
              type="button"
              className={cn("pd__act", fav && "pd__act--fav")}
              onClick={() => toggleFavorite(member.id)}
              aria-pressed={fav}
            >
              <Bookmark size={15} fill={fav ? "currentColor" : "none"} aria-hidden="true" />
              {fav ? "Favori" : "Favoris"}
            </button>
            <Button onClick={() => { if (requireMemberAction()) setAskOpen(true); }}>
              <Lock size={15} aria-hidden="true" />
              {T.askContact}
            </Button>
          </div>
        </header>

        <div className="pd__grid">
          <section className="pd__block pd__block--wide">
            <h2 className="pd__block-title">
              <User size={15} aria-hidden="true" />
              {T.sections.presentation}
            </h2>
            <p className="pd__text">{member.presentation}</p>
          </section>

          <section className="pd__block">
            <h2 className="pd__block-title">
              <User size={15} aria-hidden="true" />
              {T.sections.general}
            </h2>
            <dl className="pd__facts">
              <div><dt>{T.labels.age}</dt><dd>{member.age} ans</dd></div>
              <div><dt>{T.labels.sexe}</dt><dd>{member.sexe}</dd></div>
              {member.typeRequerant && (
                <div>
                  <dt>{T.labels.typeRequerant}</dt>
                  <dd>
                    <RequesterBadge type={member.typeRequerant} />
                  </dd>
                </div>
              )}
              <div><dt>{T.labels.residence}</dt><dd>{member.ville}, {member.paysResidence}</dd></div>
              <div><dt>{T.labels.situation}</dt><dd>{member.situationMatrimoniale}</dd></div>
            </dl>
          </section>

          {(member.centresInteret?.length > 0 ||
            member.competences?.length > 0 ||
            has(member.objectifs)) && (
            <section className="pd__block pd__block--wide">
              <h2 className="pd__block-title">
                <Heart size={15} aria-hidden="true" />
                Centres d'intérêt & objectifs
              </h2>
              {member.centresInteret?.length > 0 && (
                <>
                  <p className="pd__fact-label">{T.labels.centresInteret}</p>
                  <ul className="pd__chips pd__chips--soft">
                    {member.centresInteret.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </>
              )}
              {member.competences?.length > 0 && (
                <>
                  <p className="pd__fact-label">{T.labels.competences}</p>
                  <ul className="pd__chips pd__chips--soft">
                    {member.competences.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </>
              )}
              {has(member.objectifs) && (
                <>
                  <p className="pd__fact-label">{T.labels.objectifs}</p>
                  <p className="pd__text">{member.objectifs}</p>
                </>
              )}
            </section>
          )}

          <section className="pd__block">
            <h2 className="pd__block-title">
              <GraduationCap size={15} aria-hidden="true" />
              {T.sections.formation}
            </h2>
            <dl className="pd__facts">
              <div><dt>{T.labels.niveau}</dt><dd>{member.niveauEtudes}</dd></div>
              <div><dt>{T.labels.domaineFormation}</dt><dd>{member.domaineFormation}</dd></div>
            </dl>
            <p className="pd__fact-label">{T.labels.diplomes}</p>
            <ul className="pd__list">
              {member.diplomes.map((d) => (
                <li key={d.intitule}>
                  {d.intitule}
                  <span>{[d.etablissement, d.annee].filter(has).join(" · ")}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="pd__block">
            <h2 className="pd__block-title">
              <Briefcase size={15} aria-hidden="true" />
              {T.sections.professionnel}
            </h2>
            <dl className="pd__facts">
              <div><dt>{T.labels.domainePro}</dt><dd>{member.domaineProfessionnel}</dd></div>
            </dl>
            <p className="pd__fact-label">{T.labels.experiences}</p>
            <ul className="pd__list">
              {member.experiences.map((e) => (
                <li key={`${e.poste}-${e.periode}`}>
                  {e.poste}
                  <span>{[e.organisation, e.periode].filter(has).join(" · ")}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="pd__block">
            <h2 className="pd__block-title">
              <Languages size={15} aria-hidden="true" />
              {T.sections.langues}
            </h2>
            <dl className="pd__facts">
              <div><dt>{T.labels.francais}</dt><dd>{member.niveauFrancais}</dd></div>
              <div><dt>{T.labels.anglais}</dt><dd>{member.niveauAnglais}</dd></div>
            </dl>
            {tests.length > 0 && (
              <ul className="pd__chips pd__chips--soft">
                {tests.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="pd__block pd__block--projet">
            <h2 className="pd__block-title">
              <MapPinned size={15} aria-hidden="true" />
              {T.sections.projet}
            </h2>
            <dl className="pd__facts">
              <div><dt>{T.labels.province}</dt><dd>{member.province}</dd></div>
              <div><dt>{T.labels.avancement}</dt><dd>{member.avancement}</dd></div>
              {has(member.crs) && (
                <div>
                  <dt>{T.labels.crs}</dt>
                  <dd>
                    {member.crs}
                    <span className="pd__crs-note">{T.labels.crsNote}</span>
                  </dd>
                </div>
              )}
            </dl>
          </section>
        </div>

        <p className="pd__private">
          <Lock size={14} aria-hidden="true" />
          Les coordonnées de ce membre ne sont jamais affichées publiquement.
        </p>
      </div>

      {askOpen && (
        <RequestModal
          member={member}
          onCancel={() => setAskOpen(false)}
          onConfirm={startRequest}
        />
      )}
    </div>
  );
}
