import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Modal from "../../components/common/Modal";
import StatusPill from "../../components/admin/StatusPill";
import { useAdmin } from "../../context/AdminContext";
import { ADMIN_TEXT } from "../../data/adminContent";
import { methodById } from "../../data/paymentContent";
import { formatDateTime } from "../../utils/format";
import {
  PAYMENT_STATUS_LABELS,
  PROCESSING_STATUS_LABELS,
  requestStatusMeta,
} from "../../utils/requestStatus";

const STATUS_FILTERS = [
  { value: "", label: "Tous les statuts" },
  { value: "en_attente", label: "En attente de paiement" },
  { value: "confirme", label: "Paiement confirmé" },
  { value: "echoue", label: "Paiement échoué" },
  { value: "annule", label: "Annulée" },
  { value: "envoyees", label: "Coordonnées communiquées" },
];

export default function AdminDemandes() {
  const { requests } = useAdmin();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [openId, setOpenId] = useState(null);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return requests.filter((r) => {
      if (q) {
        const hay = `${r.id} ${r.requester?.pseudo ?? ""} ${r.target?.pseudo ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (status === "envoyees") {
        return r.processingStatus === "envoyees";
      }
      if (status) return r.paymentStatus === status;
      return true;
    });
  }, [requests, query, status]);

  const current = rows.find((r) => r.id === openId);

  return (
    <div className="admp">
      <header className="admp__head">
        <h1 className="admp__title">Demandes de coordonnées</h1>
        <p className="admp__sub">{rows.length} demande{rows.length > 1 ? "s" : ""}.</p>
      </header>

      <div className="afilters">
        <div className="afilters__search">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            placeholder="Référence ou membre…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Rechercher une demande"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filtrer par statut"
        >
          {STATUS_FILTERS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <div className="atable-wrap">
        <table className="atable">
          <thead>
            <tr>
              <th>Référence</th>
              <th>Demandeur</th>
              <th>Membre ciblé</th>
              <th>Date</th>
              <th>Montant</th>
              <th>Moyen</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const meta = requestStatusMeta(r);
              return (
                <tr key={r.id}>
                  <td data-label="Référence">
                    <button
                      type="button"
                      className="atable__who asbtn"
                      onClick={() => setOpenId(r.id)}
                    >
                      {r.id}
                    </button>
                  </td>
                  <td data-label="Demandeur">{r.requester?.pseudo ?? "—"}</td>
                  <td data-label="Membre ciblé">{r.target?.pseudo ?? "—"}</td>
                  <td data-label="Date" className="atable__muted">
                    {formatDateTime(r.createdAt)}
                  </td>
                  <td data-label="Montant">
                    {r.amount.toLocaleString("fr-FR")} FCFA
                  </td>
                  <td data-label="Moyen" className="atable__muted">
                    {methodById(r.paymentMethod)?.name ?? "—"}
                  </td>
                  <td data-label="Statut">
                    <StatusPill tone={meta.tone}>{meta.label}</StatusPill>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="admp__note">{ADMIN_TEXT.paymentNote}</p>

      {current && (
        <Modal label={`Demande ${current.id}`} onClose={() => setOpenId(null)}>
          <h2 className="dbm__title">Demande {current.id}</h2>
          <dl className="dbm__rows">
            <div><dt>Demandeur</dt><dd>{current.requester?.pseudo ?? "—"}</dd></div>
            <div><dt>Membre ciblé</dt><dd>{current.target?.pseudo ?? "—"}</dd></div>
            <div><dt>Créée le</dt><dd>{formatDateTime(current.createdAt)}</dd></div>
            <div><dt>Montant</dt><dd>{current.amount.toLocaleString("fr-FR")} FCFA</dd></div>
            <div>
              <dt>Moyen de paiement</dt>
              <dd>{methodById(current.paymentMethod)?.name ?? "Non choisi"}</dd>
            </div>
            <div>
              <dt>Paiement</dt>
              <dd>
                <StatusPill tone={requestStatusMeta(current).tone}>
                  {PAYMENT_STATUS_LABELS[current.paymentStatus]}
                </StatusPill>
              </dd>
            </div>
            <div>
              <dt>Traitement</dt>
              <dd>{PROCESSING_STATUS_LABELS[current.processingStatus]}</dd>
            </div>
            {current.paidAt && (
              <div><dt>Payée le</dt><dd>{formatDateTime(current.paidAt)}</dd></div>
            )}
          </dl>
          <p className="dbm__note">{ADMIN_TEXT.paymentNote}</p>
        </Modal>
      )}
    </div>
  );
}
