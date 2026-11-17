import { CheckCircle2, Lock } from "lucide-react";
import Button from "../common/Button";
import Modal from "../common/Modal";
import { PAYMENT_AMOUNT, REQUEST_MODAL as T } from "../../data/paymentContent";

export default function RequestModal({ member, onCancel, onConfirm }) {
  const initials = member.pseudo
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Modal label={T.title} onClose={onCancel} className="reqm">
      <div className="reqm__head">
        <span className="reqm__avatar" aria-hidden="true">
          {initials}
        </span>
        <div>
          <h2 className="reqm__title">{T.title}</h2>
          <p className="reqm__intro">{T.intro(member.pseudo)}</p>
        </div>
      </div>

      <div className="reqm__price">
        <span className="reqm__price-label">{T.priceLabel}</span>
        <span className="reqm__price-value">
          {PAYMENT_AMOUNT.toLocaleString("fr-FR")} FCFA
        </span>
      </div>

      <ul className="reqm__rules">
        {T.rules.map((r) => (
          <li key={r}>
            <CheckCircle2 size={14} aria-hidden="true" />
            {r}
          </li>
        ))}
      </ul>

      <p className="reqm__privacy">
        <Lock size={13} aria-hidden="true" />
        Aucune coordonnée ne sera visible sans autorisation du membre ni
        paiement confirmé.
      </p>

      <div className="reqm__actions">
        <Button onClick={onConfirm}>{T.continue}</Button>
        <Button variant="ghost" onClick={onCancel}>
          {T.cancel}
        </Button>
      </div>
    </Modal>
  );
}
