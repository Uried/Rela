import { Bell, Check } from "lucide-react";
import Button from "../../components/common/Button";
import EmptyState from "../../components/dashboard/EmptyState";
import { useApp } from "../../context/AppContext";
import { NOTIF_TYPES } from "../../data/dashboardContent";
import { formatDateTime } from "../../utils/format";
import { cn } from "../../utils/cn";

export default function Notifications() {
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();

  return (
    <div className="dbp">
      <header className="dbp__head dbp__head--row">
        <div>
          <h1 className="dbp__title">Notifications</h1>
          <p className="dbp__sub">
            {unreadCount > 0
              ? `${unreadCount} notification${unreadCount > 1 ? "s" : ""} non lue${unreadCount > 1 ? "s" : ""}.`
              : "Vous êtes à jour."}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="secondary" size="sm" onClick={markAllNotificationsRead}>
            <Check size={15} aria-hidden="true" />
            Tout marquer comme lu
          </Button>
        )}
      </header>

      {notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="Aucune notification"
          text="Les événements de votre compte apparaîtront ici."
        />
      ) : (
        <ul className="notif-list">
          {notifications.map((n) => {
            const Icon = NOTIF_TYPES[n.type]?.icon ?? Bell;
            return (
              <li
                key={n.id}
                className={cn("notif", !n.read && "notif--unread")}
              >
                <span className="notif__icon">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <div className="notif__body">
                  <p className="notif__title">
                    {n.title}
                    {!n.read && <span className="db-dot" aria-label="Non lue" />}
                  </p>
                  <p className="notif__msg">{n.message}</p>
                  <p className="notif__at">{formatDateTime(n.at)}</p>
                </div>
                {!n.read && (
                  <button
                    type="button"
                    className="notif__read"
                    onClick={() => markNotificationRead(n.id)}
                  >
                    Marquer comme lue
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
