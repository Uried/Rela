import { Heart } from "lucide-react";
import MemberCard from "../../components/discover/MemberCard";
import EmptyState from "../../components/dashboard/EmptyState";
import { useApp } from "../../context/AppContext";
import { MEMBERS } from "../../data/members";
import { ROUTES } from "../../routes/routes";

export default function MesLikes() {
  const { likes } = useApp();
  const liked = MEMBERS.filter((m) => likes.includes(m.id));

  return (
    <div className="dbp">
      <header className="dbp__head">
        <h1 className="dbp__title">Mes likes</h1>
        <p className="dbp__sub">
          Les profils que vous avez likés. Le like est gratuit et ne donne
          jamais accès aux coordonnées.
        </p>
      </header>

      {liked.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Aucun like pour le moment"
          text="Likez un profil depuis la découverte pour le retrouver ici."
          ctaTo={ROUTES.profiles}
          ctaLabel="Découvrir les profils"
        />
      ) : (
        <div className="member-grid">
          {liked.map((m) => (
            <MemberCard key={m.id} member={m} />
          ))}
        </div>
      )}
    </div>
  );
}
