import {
  Bookmark,
  Clock,
  Eye,
  FileText,
  Heart,
  ShieldCheck,
  User,
  Wallet,
} from "lucide-react";
import EmptyState from "../../components/dashboard/EmptyState";
import { useApp } from "../../context/AppContext";
import { formatDateTime } from "../../utils/format";

const TYPE_ICONS = {
  view: Eye,
  like: Heart,
  unlike: Heart,
  favorite: Bookmark,
  unfavorite: Bookmark,
  request: FileText,
  payment_ok: Wallet,
  payment_ko: Wallet,
  contact: ShieldCheck,
  account: User,
};

export default function Historique() {
  const { history } = useApp();
  const sorted = [...history].sort((a, b) => new Date(b.at) - new Date(a.at));

  return (
    <div className="dbp">
      <header className="dbp__head">
        <h1 className="dbp__title">Historique</h1>
        <p className="dbp__sub">
          Vos principales activités sur la plateforme, par ordre chronologique.
        </p>
      </header>

      {sorted.length === 0 ? (
        <EmptyState
          icon={Clock}
          title="Aucune activité"
          text="Vos consultations, likes et demandes apparaîtront ici."
        />
      ) : (
        <ol className="hist">
          {sorted.map((h, i) => {
            const Icon = TYPE_ICONS[h.type] ?? Clock;
            return (
              <li key={`${h.at}-${i}`} className="hist__item">
                <span className="hist__icon">
                  <Icon size={15} aria-hidden="true" />
                </span>
                <div className="hist__body">
                  <p className="hist__text">{h.text}</p>
                  <p className="hist__at">{formatDateTime(h.at)}</p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
