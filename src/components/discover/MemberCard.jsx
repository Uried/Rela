import { Link } from "react-router-dom";
import { Bookmark, GraduationCap, Heart, MapPin } from "lucide-react";
import { DISCOVER } from "../../data/discoverContent";
import { useApp } from "../../context/AppContext";
import { cn } from "../../utils/cn";
import "./membercard.css";

export default function MemberCard({ member }) {
  const { isLiked, isFavorite, toggleLike, toggleFavorite } = useApp();
  const liked = isLiked(member.id);
  const fav = isFavorite(member.id);

  const initials = member.pseudo
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="mcard">
      <Link
        to={`/profil/${member.id}`}
        className="mcard__link"
        aria-label={`Voir le profil de ${member.pseudo}`}
      >
        <div className="mcard__head">
          <span className="mcard__avatar" aria-hidden="true">
            {initials}
          </span>
          <div className="mcard__id">
            <h3 className="mcard__name">
              {member.pseudo}
              <span className="mcard__age"> · {member.age} ans</span>
            </h3>
            <p className="mcard__loc">
              <MapPin size={13} aria-hidden="true" />
              {member.ville}, {member.paysResidence}
            </p>
          </div>
        </div>

        <dl className="mcard__facts">
          <div className="mcard__fact">
            <dt>
              <GraduationCap size={13} aria-hidden="true" />
              Études
            </dt>
            <dd>{member.niveauEtudes}</dd>
          </div>
          <div className="mcard__fact">
            <dt>Domaine</dt>
            <dd>{member.domaineProfessionnel}</dd>
          </div>
          <div className="mcard__fact">
            <dt>Langues</dt>
            <dd>
              {DISCOVER.card.fr} {member.niveauFrancais} · {DISCOVER.card.en}{" "}
              {member.niveauAnglais}
            </dd>
          </div>
          <div className="mcard__fact">
            <dt>Projet Canada</dt>
            <dd>
              {member.province} · {member.avancement}
            </dd>
          </div>
        </dl>

        <p className="mcard__pres">{member.presentation}</p>
      </Link>

      <div className="mcard__actions">
        <button
          type="button"
          className={cn("mcard__act", liked && "mcard__act--liked")}
          onClick={() => toggleLike(member.id)}
          aria-pressed={liked}
          aria-label={liked ? DISCOVER.unlikeLabel : DISCOVER.likeLabel}
        >
          <Heart
            size={17}
            strokeWidth={2}
            fill={liked ? "currentColor" : "none"}
            aria-hidden="true"
          />
          {liked ? "Liké" : "Like"}
        </button>
        <button
          type="button"
          className={cn("mcard__act", fav && "mcard__act--fav")}
          onClick={() => toggleFavorite(member.id)}
          aria-pressed={fav}
          aria-label={fav ? DISCOVER.unfavLabel : DISCOVER.favLabel}
        >
          <Bookmark
            size={16}
            strokeWidth={2}
            fill={fav ? "currentColor" : "none"}
            aria-hidden="true"
          />
          {fav ? "Favori" : "Favoris"}
        </button>
      </div>
    </article>
  );
}
