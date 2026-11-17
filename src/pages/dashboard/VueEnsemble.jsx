import { Bookmark, Compass, Eye, FileText, Heart } from "lucide-react";
import StatCard from "../../components/dashboard/StatCard";
import Button from "../../components/common/Button";
import { useApp } from "../../context/AppContext";
import { DEMO_REQUESTS } from "../../data/dashboardData";
import { NOTIF_TYPES } from "../../data/dashboardContent";
import { loadProfileData, profileCompleteness } from "../../utils/profileStore";
import { formatDateTime } from "../../utils/format";
import { ROUTES } from "../../routes/routes";

export default function VueEnsemble() {
  const { views, likes, favorites, notifications, history } = useApp();
  const profile = loadProfileData();
  const completeness = profileCompleteness(profile);
  const latest = history.slice(0, 5);

  return (
    <div className="dbp">
      <header className="dbp__head">
        <h1 className="dbp__title">
          Bonjour{profile?.pseudo ? `, ${profile.pseudo}` : ""}
        </h1>
        <p className="dbp__sub">
          Voici un aperçu de votre activité sur Destination Canada.
        </p>
      </header>

      <section className="db-block">
        <div className="db-block__head">
          <h2 className="db-block__title">Votre profil</h2>
        </div>
        {profile ? (
          <div className="db-profile">
            <div className="db-profile__main">
              <p className="db-profile__name">{profile.pseudo || "—"}</p>
              <p className="db-profile__meta">
                {[profile.ville, profile.paysResidence]
                  .filter(Boolean)
                  .join(", ") || "Résidence non renseignée"}
                {" · "}
                {profile.profileVisible ? "Profil visible" : "Profil masqué"}
              </p>
            </div>
            <div className="db-profile__progress">
              <span className="db-profile__pct">{completeness}%</span>
              <span className="db-profile__bar" role="progressbar" aria-valuenow={completeness} aria-valuemin={0} aria-valuemax={100}>
                <span style={{ width: `${completeness}%` }} />
              </span>
              <span className="db-profile__hint">Complétude du profil</span>
            </div>
            <Button variant="secondary" size="sm" to={ROUTES.dashboardProfile}>
              Gérer mon profil
            </Button>
          </div>
        ) : (
          <div className="db-profile">
            <p className="db-profile__meta">
              Vous n'avez pas encore créé votre profil.
            </p>
            <Button size="sm" to={ROUTES.createProfile}>
              Créer mon profil
            </Button>
          </div>
        )}
      </section>

      <div className="db-stats">
        <StatCard icon={Eye} label="Profils consultés" value={views.length} to={ROUTES.dashboardViewed} />
        <StatCard icon={Heart} label="Likes envoyés" value={likes.length} to={ROUTES.dashboardLikes} />
        <StatCard icon={Bookmark} label="Favoris" value={favorites.length} to={ROUTES.dashboardFavorites} />
        <StatCard icon={FileText} label="Demandes de coordonnées" value={DEMO_REQUESTS.length} to={ROUTES.dashboardRequests} />
      </div>

      <div className="db-cols">
        <section className="db-block">
          <div className="db-block__head">
            <h2 className="db-block__title">Dernières notifications</h2>
            <Button variant="ghost" size="sm" to={ROUTES.dashboardNotifications}>
              Tout voir
            </Button>
          </div>
          <ul className="db-minilist">
            {notifications.slice(0, 3).map((n) => {
              const Icon = NOTIF_TYPES[n.type]?.icon;
              return (
                <li key={n.id} className={!n.read ? "is-unread" : undefined}>
                  {Icon && <Icon size={15} aria-hidden="true" />}
                  <div>
                    <p className="db-minilist__title">{n.title}</p>
                    <p className="db-minilist__at">{formatDateTime(n.at)}</p>
                  </div>
                  {!n.read && <span className="db-dot" aria-label="Non lue" />}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="db-block">
          <div className="db-block__head">
            <h2 className="db-block__title">Activité récente</h2>
            <Button variant="ghost" size="sm" to={ROUTES.dashboardHistory}>
              Historique
            </Button>
          </div>
          <ul className="db-minilist">
            {latest.map((h, i) => (
              <li key={`${h.at}-${i}`}>
                <div>
                  <p className="db-minilist__title">{h.text}</p>
                  <p className="db-minilist__at">{formatDateTime(h.at)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="db-block db-block--cta">
        <div>
          <h2 className="db-block__title">Explorez de nouveaux profils</h2>
          <p className="dbp__sub">
            Parcourez les membres qui partagent un projet de vie au Canada.
          </p>
        </div>
        <Button to={ROUTES.profiles}>
          <Compass size={16} aria-hidden="true" />
          Découvrir les profils
        </Button>
      </section>
    </div>
  );
}
