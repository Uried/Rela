import { useState } from "react";
import Button from "../common/Button";
import Modal from "../common/Modal";
import { ADMIN_TEXT } from "../../data/adminContent";
import { cn } from "../../utils/cn";

export default function ConfirmAction({
  title,
  text,
  confirmLabel = "Confirmer",
  danger = false,
  requireReason = false,
  onCancel,
  onConfirm,
}) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (requireReason && !reason.trim()) {
      setError("Indiquez un motif — il sera consigné au journal.");
      return;
    }
    onConfirm(reason.trim());
  };

  return (
    <Modal label={title} onClose={onCancel}>
      <h2 className={cn("dbm__title", danger && "dbm__title--danger")}>
        {title}
      </h2>
      <p className="dbm__text">{text}</p>

      <div className="aconfirm__field">
        <label htmlFor="confirm-reason" className="aconfirm__label">
          Motif {requireReason ? "(obligatoire)" : "(facultatif)"}
        </label>
        <textarea
          id="confirm-reason"
          className="aconfirm__textarea"
          rows={3}
          value={reason}
          onChange={(e) => {
            setReason(e.target.value);
            setError("");
          }}
          placeholder="Consigné dans le journal d'activité…"
        />
        {error && (
          <p className="aconfirm__error" role="alert">
            {error}
          </p>
        )}
      </div>

      <p className="dbm__note">{ADMIN_TEXT.confirmDefault}</p>

      <div className="db-actions db-actions--split">
        <Button variant="secondary" onClick={onCancel}>
          Annuler
        </Button>
        <Button onClick={submit}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}
