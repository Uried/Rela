import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Heart, MapPin, X } from "lucide-react";
import { useApp } from "../../context/AppContext";
import RequesterBadge from "../common/RequesterBadge";
import { SWIPE_CARD as T } from "../../data/discoverContent";
import "./swipe.css";

export default function SwipeCard({ member, onAdvance, last }) {
  const { isLiked, toggleLike, isFavorite, toggleFavorite, requireMemberAction } = useApp();
  const start = useRef(null);
  const timer = useRef(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState("");
  const hasCrs = member.crs !== undefined && member.crs !== null && String(member.crs).trim() !== "";

  const choose = (direction) => {
    if (leaving) return;
    if (direction === "right" && !isLiked(member.id)) toggleLike(member.id);
    setLeaving(direction);
  };

  const finish = () => {
    if (!leaving) return;
    window.clearTimeout(timer.current);
    setLeaving("");
    setOffset(0);
    onAdvance();
  };

  const act = (direction) => {
    if (leaving) return;
    if (direction === "right" && !requireMemberAction()) {
      setOffset(0);
      return;
    }
    choose(direction);
    timer.current = window.setTimeout(() => {
      setLeaving("");
      setOffset(0);
      onAdvance();
    }, 300);
  };

  const release = (event) => {
    if (start.current === null) return;
    start.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (Math.abs(offset) > 85) act(offset > 0 ? "right" : "left");
    else setOffset(0);
  };

  const facts = [
    [T.profession, member.experiences?.[0]?.poste || member.domaineProfessionnel],
    [T.education, member.niveauEtudes],
    [T.experience, member.experiences?.map((e) => e.periode).filter(Boolean).join(" · ")],
    [T.french, member.niveauFrancais],
    [T.english, member.niveauAnglais],
    [T.project, [member.province, member.avancement].filter(Boolean).join(" · ")],
  ];

  return (
    <div className="swipe-deck">
      <div className="swipe-deck__stack">
        <article
          className={`swipe-card ${dragging ? "is-dragging" : ""} ${leaving ? `is-leaving-${leaving}` : ""}`}
          style={{ "--drag": `${offset}px`, "--tilt": `${offset / 22}deg` }}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && event.propertyName === "transform") finish();
          }}
          onPointerDown={(event) => {
            if (leaving || !event.isPrimary || event.button !== 0 || event.target.closest("a, button")) return;
            start.current = event.clientX;
            setDragging(true);
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (start.current !== null) setOffset(Math.max(-240, Math.min(240, event.clientX - start.current)));
          }}
          onPointerUp={release}
          onPointerCancel={() => { start.current = null; setDragging(false); setOffset(0); }}
          onLostPointerCapture={() => { start.current = null; setDragging(false); }}
        >
          <div className="swipe-card__cover">
            <RequesterBadge type={member.typeRequerant} />
            {hasCrs && (
              <div className="swipe-card__score">
                <span>{T.crs}</span>
                <strong>{member.crs}</strong>
              </div>
            )}
            <span className="swipe-card__stamp" style={{ opacity: Math.min(Math.abs(offset) / 85, 1) }} aria-hidden="true">
              {offset > 0 ? T.like : T.pass}
            </span>
          </div>
          <div className="swipe-card__body">
            <div className="swipe-card__avatar" aria-hidden="true">
              <svg viewBox="0 0 100 100" focusable="false">
                <circle cx="50" cy="50" r="50" fill="var(--brand)" />
                {member.sexe === "Femme" && (
                  <path d="M23 82V39c0-20 12-29 27-29s27 9 27 29v43l-14-5H37z" fill="#671827" />
                )}
                <path d="M13 100c2-23 15-34 37-34s35 11 37 34" fill="#f6c4cb" />
                <path d="M41 61h18v16c-5 6-13 6-18 0z" fill="#e9a3ae" />
                <ellipse cx="50" cy="43" rx="21" ry="25" fill="#f6c4cb" />
                {member.sexe === "Femme" ? (
                  <>
                    <path d="M28 43c-3-22 9-32 22-32 17 0 28 13 22 33-3-6-5-14-8-18-10 10-23 5-28 11l-3 8z" fill="#671827" />
                    <circle cx="29" cy="55" r="2.5" fill="var(--white)" />
                    <circle cx="71" cy="55" r="2.5" fill="var(--white)" />
                  </>
                ) : member.sexe === "Homme" ? (
                  <path d="M28 43c-5-25 10-32 22-32 18 0 28 14 22 33l-7-15c-12 5-20 1-25-1z" fill="#671827" />
                ) : (
                  <path d="M28 39c-3-18 8-28 22-28s25 10 22 28c-6-12-14-15-22-15s-16 3-22 15z" fill="#671827" />
                )}
                <path d="M35 84l15 10 15-10" fill="none" stroke="var(--white)" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <h2>{member.pseudo}<span>, {member.age} {T.years}</span></h2>
            <p className="swipe-card__location"><MapPin size={13} aria-hidden="true" />{member.ville}, {member.paysResidence}</p>
            <dl className="swipe-card__facts">
              {facts.map(([label, value], i) => (
                <div key={label} className={i === 0 || i === 5 ? "swipe-card__wide" : ""}>
                  <dt>{label}</dt><dd>{value || T.empty}</dd>
                </div>
              ))}
            </dl>
            <div className="swipe-card__footer">
              <Link to={`/profil/${member.id}`}>{T.view}</Link>
              <button type="button" aria-label={T.favorite} aria-pressed={isFavorite(member.id)} onClick={() => toggleFavorite(member.id)}>
                <Bookmark size={18} fill={isFavorite(member.id) ? "currentColor" : "none"} />
              </button>
            </div>
          </div>
        </article>
      </div>
      <div className="swipe-deck__actions">
        <button type="button" disabled={Boolean(leaving)} onClick={() => act("left")}><X size={18} />{T.pass}</button>
        <button type="button" className="swipe-deck__like" disabled={Boolean(leaving)} onClick={() => act("right")} aria-pressed={isLiked(member.id)}><Heart size={18} fill={isLiked(member.id) ? "currentColor" : "none"} />{isLiked(member.id) ? T.liked : T.like}</button>
      </div>
      <p className="swipe-deck__hint">{last ? T.last : T.hint}</p>
    </div>
  );
}
