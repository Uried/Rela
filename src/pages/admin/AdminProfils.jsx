import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, EyeOff } from "lucide-react";
import StatusPill from "../../components/admin/StatusPill";
import ConfirmAction from "../../components/admin/ConfirmAction";
import { useAdmin } from "../../context/AdminContext";
import { PROFILE_STATUSES } from "../../data/adminContent";
import { profileCompleteness } from "../../utils/profileStore";

const FILTERS = [
  { value: "", label: "Tous les statuts" },
  { value: "en_attente", label: "En attente" },
  { value: "visible", label: "Visibles" },
  { value: "masque", label: "Masqués" },
  { value: "refuse", label: "Refusés" },
];

export default function AdminProfils() {
  const { members, setProfileStatus } = useAdmin();
  const [status, setStatus] = useState("");
  const [confirm, setConfirm] = useState(null); // {member, action}

  const rows = useMemo(
    () => members.filter((m) => !status || m.profileStatus === status),
    [members, status],
  );

  const ACTIONS = {
    masquer: { next: "masque", label: "Masquer le profil" },
    reactiver: { next: "visible", label: "Réactiver le profil" },
  };

  return (
    <div className="admp">
      <header className="admp__head">
        <h1 className="admp__title">Profils</h1>
        <p className="admp__sub">
          Modération des profils publics — {rows.length} profil
          {rows.length > 1 ? "s" : ""}.
        </p>
      </header>

      <div className="afilters">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filtrer par statut de profil"
        >
          {FILTERS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <div className="atable-wrap">
        <table className="atable">
          <thead>
            <tr>
              <th>Profil</th>
              <th>Résidence</th>
              <th>Projet Canada</th>
              <th>Complétude</th>
              <th>Statut</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {rows.map((m) => (
              <tr key={m.id}>
                <td data-label="Profil">
                  <Link to={`/admin/membres/${m.id}`} className="atable__who">
                    {m.pseudo}
                  </Link>
                  <span className="atable__muted"> · {m.age} ans</span>
                </td>
                <td data-label="Résidence" className="atable__muted">
                  {m.ville}, {m.paysResidence}
                </td>
                <td data-label="Projet Canada" className="atable__muted">
                  {m.province} · {m.avancement}
                </td>
                <td data-label="Complétude">
                  <span className="atable__pct">
                    <span className="atable__pct-bar">
                      <span style={{ width: `${profileCompleteness(m)}%` }} />
                    </span>
                    {profileCompleteness(m)}%
                  </span>
                </td>
                <td data-label="Statut">
                  <StatusPill tone={PROFILE_STATUSES[m.profileStatus]?.tone}>
                    {PROFILE_STATUSES[m.profileStatus]?.label}
                  </StatusPill>
                </td>
                <td data-label="" className="atable__actions">
                  {["visible", "en_attente"].includes(m.profileStatus) && (
                    <button
                      type="button"
                      className="atable__act"
                      onClick={() => setConfirm({ member: m, action: "masquer" })}
                    >
                      <EyeOff size={13} aria-hidden="true" /> Masquer
                    </button>
                  )}
                  {["masque", "refuse"].includes(m.profileStatus) && (
                    <button
                      type="button"
                      className="atable__act"
                      onClick={() => setConfirm({ member: m, action: "reactiver" })}
                    >
                      Réactiver
                    </button>
                  )}
                  <Link to={`/admin/membres/${m.id}`} className="atable__go" aria-label={`Fiche de ${m.pseudo}`}>
                    <ChevronRight size={16} aria-hidden="true" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {confirm && (
        <ConfirmAction
          title={`${ACTIONS[confirm.action].label} — ${confirm.member.pseudo}`}
          text="Confirmez cette intervention de modération."
          requireReason
          danger={confirm.action === "masquer"}
          confirmLabel={ACTIONS[confirm.action].label}
          onCancel={() => setConfirm(null)}
          onConfirm={(reason) => {
            setProfileStatus(confirm.member.id, ACTIONS[confirm.action].next, reason);
            setConfirm(null);
          }}
        />
      )}
    </div>
  );
}
