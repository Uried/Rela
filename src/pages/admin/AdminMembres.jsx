import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Lock, Search } from "lucide-react";
import StatusPill from "../../components/admin/StatusPill";
import ConfirmAction from "../../components/admin/ConfirmAction";
import { useAdmin } from "../../context/AdminContext";
import { ACCOUNT_STATUSES, PROFILE_STATUSES } from "../../data/adminContent";
import { formatDate } from "../../utils/format";
import { cn } from "../../utils/cn";

const ACCOUNT_FILTERS = [
  { value: "", label: "Tous les comptes" },
  { value: "actif", label: "Actifs" },
  { value: "suspendu", label: "Suspendus" },
  { value: "desactive", label: "Désactivés" },
];

const PERIOD_FILTERS = [
  { value: "", label: "Toutes dates" },
  { value: "30", label: "30 derniers jours" },
  { value: "90", label: "90 derniers jours" },
];

function withinDays(iso, days) {
  if (!days) return true;
  const limit = Date.now() - Number(days) * 86400000;
  return new Date(iso).getTime() >= limit;
}

export default function AdminMembres() {
  const { members, setAccountStatus } = useAdmin();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [period, setPeriod] = useState("");
  const [confirm, setConfirm] = useState(null); // {member, action}

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((m) => {
      if (q) {
        const hay = `${m.pseudo} ${m.prenom} ${m.nom} ${m.email}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (status && m.accountStatus !== status) return false;
      if (!withinDays(m.registeredAt, period)) return false;
      return true;
    });
  }, [members, query, status, period]);

  const ACTIONS = {
    suspendre: { next: "suspendu", label: "Suspendre le compte" },
    reactiver: { next: "actif", label: "Réactiver le compte" },
    desactiver: { next: "desactive", label: "Désactiver le compte" },
  };

  return (
    <div className="admp">
      <header className="admp__head">
        <h1 className="admp__title">Membres</h1>
        <p className="admp__sub">
          {rows.length} membre{rows.length > 1 ? "s" : ""} — identité et
          coordonnées réservées à l'administration.
        </p>
      </header>

      <div className="afilters">
        <div className="afilters__search">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            placeholder="Pseudo, nom ou e-mail…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Rechercher un membre"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filtrer par statut de compte"
        >
          {ACCOUNT_FILTERS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          aria-label="Filtrer par date d'inscription"
        >
          {PERIOD_FILTERS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <p className="admp__note">
        <Lock size={12} aria-hidden="true" />
        Les noms et coordonnées ci-dessous ne sont visibles que dans cet espace.
      </p>

      <div className="atable-wrap">
        <table className="atable">
          <thead>
            <tr>
              <th>Pseudo</th>
              <th>Nom &amp; prénom</th>
              <th>E-mail</th>
              <th>Résidence</th>
              <th>Inscription</th>
              <th>Compte</th>
              <th>Profil</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {rows.map((m) => (
              <tr key={m.id}>
                <td data-label="Pseudo">
                  <Link to={`/admin/membres/${m.id}`} className="atable__who">
                    {m.pseudo}
                  </Link>
                </td>
                <td data-label="Nom &amp; prénom">{m.prenom} {m.nom}</td>
                <td data-label="E-mail" className="atable__muted">{m.email}</td>
                <td data-label="Résidence" className="atable__muted">
                  {m.ville}, {m.paysResidence}
                </td>
                <td data-label="Inscription" className="atable__muted">
                  {formatDate(m.registeredAt)}
                </td>
                <td data-label="Compte">
                  <StatusPill tone={ACCOUNT_STATUSES[m.accountStatus]?.tone}>
                    {ACCOUNT_STATUSES[m.accountStatus]?.label ?? m.accountStatus}
                  </StatusPill>
                </td>
                <td data-label="Profil">
                  <StatusPill tone={PROFILE_STATUSES[m.profileStatus]?.tone}>
                    {PROFILE_STATUSES[m.profileStatus]?.label ?? m.profileStatus}
                  </StatusPill>
                </td>
                <td data-label="" className="atable__actions">
                  {m.accountStatus === "actif" && (
                    <button
                      type="button"
                      className="atable__act"
                      onClick={() => setConfirm({ member: m, action: "suspendre" })}
                    >
                      Suspendre
                    </button>
                  )}
                  {m.accountStatus === "suspendu" && (
                    <button
                      type="button"
                      className="atable__act"
                      onClick={() => setConfirm({ member: m, action: "reactiver" })}
                    >
                      Réactiver
                    </button>
                  )}
                  {m.accountStatus !== "desactive" && (
                    <button
                      type="button"
                      className={cn("atable__act", "atable__act--danger")}
                      onClick={() => setConfirm({ member: m, action: "desactiver" })}
                    >
                      Désactiver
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
          text="Confirmez cette intervention sur le compte du membre."
          requireReason
          danger={confirm.action !== "reactiver"}
          confirmLabel={ACTIONS[confirm.action].label}
          onCancel={() => setConfirm(null)}
          onConfirm={(reason) => {
            setAccountStatus(confirm.member.id, ACTIONS[confirm.action].next, reason);
            setConfirm(null);
          }}
        />
      )}
    </div>
  );
}
