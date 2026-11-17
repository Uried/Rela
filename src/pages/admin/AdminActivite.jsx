import { useMemo, useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import { formatDateTime } from "../../utils/format";

const PERIOD_FILTERS = [
  { value: "", label: "Toutes périodes" },
  { value: "7", label: "7 derniers jours" },
  { value: "30", label: "30 derniers jours" },
  { value: "90", label: "90 derniers jours" },
];

function withinDays(iso, days) {
  if (!days) return true;
  const limit = Date.now() - Number(days) * 86400000;
  return new Date(iso).getTime() >= limit;
}

export default function AdminActivite() {
  const { activity } = useAdmin();
  const [admin, setAdmin] = useState("");
  const [type, setType] = useState("");
  const [period, setPeriod] = useState("");

  const admins = useMemo(
    () => [...new Set(activity.map((a) => a.admin))],
    [activity],
  );
  const types = useMemo(
    () => [...new Set(activity.map((a) => a.action))],
    [activity],
  );

  const rows = useMemo(
    () =>
      activity
        .filter((a) => {
          if (admin && a.admin !== admin) return false;
          if (type && a.action !== type) return false;
          if (!withinDays(a.at, period)) return false;
          return true;
        })
        .sort((a, b) => new Date(b.at) - new Date(a.at)),
    [activity, admin, type, period],
  );

  return (
    <div className="admp">
      <header className="admp__head">
        <h1 className="admp__title">Journal d'activité</h1>
        <p className="admp__sub">
          Actions réalisées dans l'administration — {rows.length} événement
          {rows.length > 1 ? "s" : ""}.
        </p>
      </header>

      <div className="afilters">
        <select value={admin} onChange={(e) => setAdmin(e.target.value)} aria-label="Administrateur">
          <option value="">Tous les administrateurs</option>
          {admins.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Type d'action">
          <option value="">Toutes les actions</option>
          {types.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={period} onChange={(e) => setPeriod(e.target.value)} aria-label="Période">
          {PERIOD_FILTERS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div className="atable-wrap">
        <table className="atable">
          <thead>
            <tr>
              <th>Administrateur</th>
              <th>Action</th>
              <th>Élément concerné</th>
              <th>Motif</th>
              <th>Date &amp; heure</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id}>
                <td data-label="Administrateur">{a.admin}</td>
                <td data-label="Action" className="atable__muted">{a.action}</td>
                <td data-label="Élément">{a.target}</td>
                <td data-label="Motif" className="atable__muted">{a.reason || "—"}</td>
                <td data-label="Date" className="atable__muted">{formatDateTime(a.at)}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="atable__empty">
                  Aucun événement ne correspond à ces filtres.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
