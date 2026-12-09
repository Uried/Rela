import { Link } from "react-router-dom";
import { ArrowRight, Bookmark, Briefcase, GraduationCap, Heart, MapPin } from "lucide-react";
import { DISCOVER } from "../../data/discoverContent";
import RequesterBadge from "../common/RequesterBadge";
import { useApp } from "../../context/AppContext";
import { cn } from "../../utils/cn";
import "./membercard.css";

export default function MemberCard({ member }) {
  const { isLiked, isFavorite, toggleLike, toggleFavorite } = useApp();
  const liked = isLiked(member.id);
  const fav = isFavorite(member.id);
  const initials = member.pseudo.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const profilePath = `/profil/${member.id}`;

  return (
    <article className="mcard">
      <div className="mcard__cover" aria-hidden="true">
        <span className="mcard__cover-line" />
        <span className="mcard__cover-mark">CA</span>
      </div>
      <div className="mcard__body">
        <div className="mcard__portrait-row">
          <Link to={profilePath} className="mcard__avatar" aria-label={`Voir le profil de ${member.pseudo}`}>
            {initials}
          </Link>
          <span className="mcard__age">{member.age} ans</span>
        </div>
        <h3 className="mcard__name"><Link to={profilePath}>{member.pseudo}</Link></h3>
        <RequesterBadge type={member.typeRequerant} className="mcard__type" />
        <p className="mcard__loc">
          <MapPin size={13} aria-hidden="true" />
          {member.ville}, {member.paysResidence}
        </p>
        <p className="mcard__profession">
          <Briefcase size={14} aria-hidden="true" />
          {member.domaineProfessionnel}
        </p>
        <p className="mcard__pres">{member.presentation}</p>
        <div className="mcard__project">
          <div className="mcard__project-top">
            <span className="mcard__project-label">Projet Canada</span>
            <ArrowRight size={14} aria-hidden="true" />
          </div>
          <p className="mcard__province">{member.province}</p>
          <p className="mcard__stage">{member.avancement}</p>
        </div>
        <div className="mcard__details">
          <p className="mcard__education"><GraduationCap size={15} aria-hidden="true" />{member.niveauEtudes}</p>
          <p className="mcard__language"><strong>{DISCOVER.card.fr}</strong> {member.niveauFrancais}</p>
          <p className="mcard__language"><strong>{DISCOVER.card.en}</strong> {member.niveauAnglais}</p>
        </div>
      </div>
      <div className="mcard__actions">
        <Link to={profilePath} className="mcard__view" aria-label={`Voir le profil de ${member.pseudo}`}>
          Voir le profil <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <button
          type="button"
          className={cn("mcard__act", liked && "mcard__act--liked")}
          onClick={() => toggleLike(member.id)}
          aria-pressed={liked}
          aria-label={`${liked ? DISCOVER.unlikeLabel : DISCOVER.likeLabel} — ${member.pseudo}`}
          title={liked ? DISCOVER.unlikeLabel : DISCOVER.likeLabel}
        >
          <Heart size={18} fill={liked ? "currentColor" : "none"} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={cn("mcard__act", fav && "mcard__act--fav")}
          onClick={() => toggleFavorite(member.id)}
          aria-pressed={fav}
          aria-label={`${fav ? DISCOVER.unfavLabel : DISCOVER.favLabel} — ${member.pseudo}`}
          title={fav ? DISCOVER.unfavLabel : DISCOVER.favLabel}
        >
          <Bookmark size={18} fill={fav ? "currentColor" : "none"} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
