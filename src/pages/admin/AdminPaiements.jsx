import { useMemo, useState } from "react";
import { Wallet } from "lucide-react";
import Modal from "../../components/common/Modal";
import StatusPill from "../../components/admin/StatusPill";
import { useAdmin } from "../../context/AdminContext";
import { ADMIN_TEXT } from "../../data/adminContent";
import { methodById } from "../../data/paymentContent";
import { formatDateTime } from "../../utils/format";
import { PAYMENT_STATUS_LABELS } from "../../utils/requestStatus";

const TX_TONES = {
  confirme: "success",
  en_attente: "warn",
  echoue: "danger",
  annule: "neutral",
};

const OPERATOR_FILTERS = [
  { value: "", label: "Tous les opérateurs" },
  { value: "orange_money", label: "Orange Money" },
  { value: "mtn_momo", label: "MTN Mobile Money" },
];

const STATUS_FILTERS = [
  { value: "", label: "Tous les statuts" },
  { value: "confirme", label: "Confirmées" },
  { value: "en_attente", label: "En attente" },
  { value: "echoue", label: "Échouées" },
  { value: "annule", label: "Annulées" },
];

const PERIOD_FILTERS = [
  { value: "", label: "Toutes périodes" },
  { value: "7", label: "7 derniers jours" },
  { value: "30", label: "30 derniers jours" },
  { value: "90", label: "90 derniers jours" },
];

const AMOUNT_FILTERS = [
  { value: "", label: "Tous montants" },
  { value: "10000", label: "10 000 FCFA" },
];

function withinDays(iso, days) {
  if (!days) return true;
  const limit = Date.now() - Number(days) * 86400000;
  return new Date(iso).getTime() >= limit;
}

export default function AdminPaiements() {
  const { transactions } = useAdmin();
  const [operator, setOperator] = useState("");
  const [status, setStatus] = useState("");
  const [period, setPeriod] = useState("");
  const [amount, setAmount] = useState("");
  const [openId, setOpenId] = useState(null);

  const rows = useMemo(
    () =>
      transactions.filter((t) => {
        if (operator && t.operator !== operator) return false;
        if (status && t.status !== status) return false;
        if (amount && t.amount !== Number(amount)) return false;
        if (!withinDays(t.at, period)) return false;
        return true;
      }),
    [transactions, operator, status, period, amount],
  );

  const totals = {
    confirmed: transactions
      .filter((t) => t.status === "confirme")
      .reduce((s, t) => s + t.amount, 0),
    confirmedCount: transactions.filter((t) => t.status === "confirme").length,
    pending: transactions.filter((t) => t.status === "en_attente").length,
    failed: transactions.filter((t) => t.status === "echoue").length,
  };

  const current = rows.find((t) => t.id === openId);

  return (
    <div className="admp">
      <header className="admp__head">
        <h1 className="admp__title">Paiements &amp; transactions</h1>
        <p className="admp__sub">
          Suivi financier des demandes de coordonnées (données de démonstration).
        </p>
      </header>

      <div className="kpi-grid kpi-grid--4">
        <div className="kpi kpi--success">
          <span className="kpi__icon"><Wallet size={16} aria-hidden="true" /></span>
          <span className="kpi__value">{totals.confirmed.toLocaleString("fr-FR")} FCFA</span>
          <span className="kpi__label">Paiements confirmés</span>
        </div>
        <div className="kpi">
          <span className="kpi__icon"><Wallet size={16} aria-hidden="true" /></span>
          <span className="kpi__value">{totals.confirmedCount}</span>
          <span className="kpi__label">Transactions confirmées</span>
        </div>
        <div className="kpi kpi--warn">
          <span className="kpi__icon"><Wallet size={16} aria-hidden="true" /></span>
          <span className="kpi__value">{totals.pending}</span>
          <span className="kpi__label">En attente</span>
        </div>
        <div className="kpi kpi--danger">
          <span className="kpi__icon"><Wallet size={16} aria-hidden="true" /></span>
          <span className="kpi__value">{totals.failed}</span>
          <span className="kpi__label">Échouées</span>
        </div>
      </div>

      <div className="afilters">
        <select value={operator} onChange={(e) => setOperator(e.target.value)} aria-label="Opérateur">
          {OPERATOR_FILTERS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Statut">
          {STATUS_FILTERS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <select value={period} onChange={(e) => setPeriod(e.target.value)} aria-label="Période">
          {PERIOD_FILTERS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <select value={amount} onChange={(e) => setAmount(e.target.value)} aria-label="Montant">
          {AMOUNT_FILTERS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div className="atable-wrap">
        <table className="atable">
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Demande</th>
              <th>Membre</th>
              <th>Opérateur</th>
              <th>Montant</th>
              <th>Date</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((t) => (
              <tr key={t.id}>
                <td data-label="Transaction">
                  <button type="button" className="atable__who asbtn" onClick={() => setOpenId(t.id)}>
                    {t.id}
                  </button>
                </td>
                <td data-label="Demande" className="atable__muted">{t.requestId}</td>
                <td data-label="Membre">{t.member?.pseudo ?? "—"}</td>
                <td data-label="Opérateur" className="atable__muted">
                  {methodById(t.operator)?.name ?? t.operator}
                </td>
                <td data-label="Montant">{t.amount.toLocaleString("fr-FR")} FCFA</td>
                <td data-label="Date" className="atable__muted">{formatDateTime(t.at)}</td>
                <td data-label="Statut">
                  <StatusPill tone={TX_TONES[t.status]}>
                    {PAYMENT_STATUS_LABELS[t.status] ?? t.status}
                  </StatusPill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="admp__note">{ADMIN_TEXT.paymentNote}</p>

      {current && (
        <Modal label={`Transaction ${current.id}`} onClose={() => setOpenId(null)}>
          <h2 className="dbm__title">Transaction {current.id}</h2>
          <dl className="dbm__rows">
            <div><dt>Demande associée</dt><dd>{current.requestId}</dd></div>
            <div><dt>Membre</dt><dd>{current.member?.pseudo ?? "—"}</dd></div>
            <div><dt>Montant</dt><dd>{current.amount.toLocaleString("fr-FR")} FCFA</dd></div>
            <div>
              <dt>Opérateur</dt>
              <dd>{methodById(current.operator)?.name ?? current.operator}</dd>
            </div>
            <div><dt>Date</dt><dd>{formatDateTime(current.at)}</dd></div>
            <div>
              <dt>Statut</dt>
              <dd>
                <StatusPill tone={TX_TONES[current.status]}>
                  {PAYMENT_STATUS_LABELS[current.status]}
                </StatusPill>
              </dd>
            </div>
            <div>
              <dt>Référence opérateur</dt>
              <dd className="dbm__pending">Sera fournie par le backend</dd>
            </div>
          </dl>
          <p className="dbm__note">{ADMIN_TEXT.paymentNote}</p>
        </Modal>
      )}
    </div>
  );
}
