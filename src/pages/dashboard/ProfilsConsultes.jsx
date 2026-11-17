import { Compass, Eye } from "lucide-react";
import MemberCard from "../../components/discover/MemberCard";
import EmptyState from "../../components/dashboard/EmptyState";
import { useApp } from "../../context/AppContext";
import { MEMBERS } from "../../data/members";
import { ROUTES } from "../../routes/routes";

export default function ProfilsConsultes() {
  const { views } = useApp();
  const viewed = views
    .map((v) => MEMBERS.find((m) => m.id === v.id))
    .filter(Boolean);
  const viewedIds = new Set(viewed.map((m) => m.id));
  const suggestions = MEMBERS.filter((m) => !viewedIds.has(m.id)).slice(0, 3);

  return (
    <div className="dbp">
      <header className="dbp__head">
        <h1 className="dbp__title">Profils consultés</h1>
        <p className="dbp__sub">
          Retrouvez les profils que vous avez récemment consultés, et quelques
          suggestions.
        </p>
      </header>

      {viewed.length === 0 ? (
        <EmptyState
          icon={Eye}
          title="Aucun profil consulté"
          text="Les fiches que vous ouvrez apparaîtront ici."
          ctaTo={ROUTES.profiles}
          ctaLabel="Découvrir les profils"
        />
      ) : (
        <div className="member-grid">
          {viewed.map((m) => (
            <MemberCard key={m.id} member={m} />
          ))}
        </div>
      )}

      {suggestions.length > 0 && (
        <section className="db-suggest">
          <h2 className="db-block__title">
            <Compass size={15} aria-hidden="true" /> Suggestions
          </h2>
          <div className="member-grid">
            {suggestions.map((m) => (
              <MemberCard key={m.id} member={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
