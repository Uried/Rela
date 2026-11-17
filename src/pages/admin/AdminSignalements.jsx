import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../components/common/Modal";
import Button from "../../components/common/Button";
import StatusPill from "../../components/admin/StatusPill";
import ConfirmAction from "../../components/admin/ConfirmAction";
import { useAdmin } from "../../context/AdminContext";
import { REPORT_STATUSES } from "../../data/adminContent";
import { formatDateTime } from "../../utils/format";

const FILTERS = [
  { value: "", label: "Tous les statuts" },
  { value: "nouveau", label: "Nouveaux" },
  { value: "en_cours", label: "En cours" },
  { value: "traite", label: "Traités" },
  { value: "rejete", label: "Rejetés" },
];

export default function AdminSignalements() {
  const { reports, members, updateReport, setProfileStatus } = useAdmin();
  const [status, setStatus] = useState("");
  const [openId, setOpenId] = useState(null);
  const [note, setNote] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [maskConfirm, setMaskConfirm] = useState(null);

  const rows = useMemo(
    () =>
      reports
        .map((r) => ({
          ...r,
          reported: members.find((m) => m.id === r.reportedId),
          reporter: members.find((m) => m.id === r.reporterId),
        }))
        .filter((r) => !status || r.status === status),
    [reports, members, status],
  );

  const current = rows.find((r) => r.id === openId);

  const openReport = (r) => {
    setOpenId(r.id);
    setNote(r.note ?? "");
    setNewStatus(r.status);
  };

  const saveReport = () => {
    updateReport(
      current.id,
      { status: newStatus, note },
      note ? "Note administrative ajoutée" : undefined,
    );
    setOpenId(null);
  };

  return (
    <div className="admp">
      <header className="admp__head">
        <h1 className="admp__title">Signalements</h1>
        <p className="admp__sub">
          {rows.length} signalement{rows.length > 1 ? "s" : ""} — chaque action
          est consignée au journal.
        </p>
      </header>

      <div className="afilters">
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Statut du signalement">
          {FILTERS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div className="atable-wrap">
        <table className="atable">
          <thead>
            <tr>
              <th>Réf.</th>
              <th>Profil signalé</th>
              <th>Signalé par</th>
              <th>Motif</th>
              <th>Date</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td data-label="Réf.">
                  <button type="button" className="atable__who asbtn" onClick={() => openReport(r)}>
                    {r.id}
                  </button>
                </td>
                <td data-label="Profil signalé">
                  {r.reported ? (
                    <Link to={`/admin/membres/${r.reported.id}`} className="atable__who">
                      {r.reported.pseudo}
                    </Link>
                  ) : "—"}
                </td>
                <td data-label="Signalé par" className="atable__muted">
                  {r.reporter?.pseudo ?? "—"}
                </td>
                <td data-label="Motif" className="atable__muted">{r.motif}</td>
                <td data-label="Date" className="atable__muted">{formatDateTime(r.at)}</td>
                <td data-label="Statut">
                  <StatusPill tone={REPORT_STATUSES[r.status]?.tone}>
                    {REPORT_STATUSES[r.status]?.label}
                  </StatusPill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {current && (
        <Modal label={`Signalement ${current.id}`} onClose={() => setOpenId(null)} className="amodal">
          <h2 className="dbm__title">Signalement {current.id}</h2>
          <dl className="dbm__rows">
            <div><dt>Profil signalé</dt><dd>{current.reported?.pseudo ?? "—"}</dd></div>
            <div><dt>Signalé par</dt><dd>{current.reporter?.pseudo ?? "—"}</dd></div>
            <div><dt>Motif</dt><dd>{current.motif}</dd></div>
            <div><dt>Date</dt><dd>{formatDateTime(current.at)}</dd></div>
          </dl>
          <p className="areport__desc">{current.description}</p>

          <div className="aconfirm__field">
            <label htmlFor="report-note" className="aconfirm__label">
              Note administrative
            </label>
            <textarea
              id="report-note"
              className="aconfirm__textarea"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Note interne, visible uniquement par l'équipe…"
            />
          </div>

          <div className="aconfirm__field">
            <label htmlFor="report-status" className="aconfirm__label">
              Statut du traitement
            </label>
            <select
              id="report-status"
              className="aconfirm__select"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
            >
              {FILTERS.filter((f) => f.value).map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          <div className="db-actions db-actions--split">
            {current.reported && current.reported.profileStatus !== "masque" && (
              <Button
                variant="secondary"
                className="db-btn-danger"
                onClick={() => setMaskConfirm(current.reported)}
              >
                Masquer le profil
              </Button>
            )}
            <Button onClick={saveReport}>Enregistrer</Button>
          </div>
        </Modal>
      )}

      {maskConfirm && (
        <ConfirmAction
          title={`Masquer le profil — ${maskConfirm.pseudo}`}
          text="Le profil sera retiré de la découverte des membres jusqu'à réactivation."
          requireReason
          danger
          confirmLabel="Masquer le profil"
          onCancel={() => setMaskConfirm(null)}
          onConfirm={(reason) => {
            setProfileStatus(maskConfirm.id, "masque", reason);
            setMaskConfirm(null);
          }}
        />
      )}
    </div>
  );
}
