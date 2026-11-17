import { Bookmark } from "lucide-react";
import MemberCard from "../../components/discover/MemberCard";
import EmptyState from "../../components/dashboard/EmptyState";
import { useApp } from "../../context/AppContext";
import { MEMBERS } from "../../data/members";
import { ROUTES } from "../../routes/routes";

export default function MesFavoris() {
  const { favorites } = useApp();
  const saved = MEMBERS.filter((m) => favorites.includes(m.id));

  return (
    <div className="dbp">
      <header className="dbp__head">
        <h1 className="dbp__title">Mes favoris</h1>
        <p className="dbp__sub">
          Les profils que vous avez enregistrés pour les retrouver facilement.
        </p>
      </header>

      {saved.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="Aucun favori"
          text="Ajoutez un profil à vos favoris depuis la découverte ou sa fiche détaillée."
          ctaTo={ROUTES.profiles}
          ctaLabel="Découvrir les profils"
        />
      ) : (
        <div className="member-grid">
          {saved.map((m) => (
            <MemberCard key={m.id} member={m} />
          ))}
        </div>
      )}
    </div>
  );
}
