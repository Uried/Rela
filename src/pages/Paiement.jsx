import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  Phone,
  XCircle,
} from "lucide-react";
import Button from "../components/common/Button";
import MethodSelector from "../components/payment/MethodSelector";
import TextField from "../components/form/TextField";
import { useApp } from "../context/AppContext";
import { MEMBERS } from "../data/members";
import {
  PAYMENT_PAGE as T,
  PAYMENT_STEPS,
  methodById,
} from "../data/paymentContent";
import { ROUTES } from "../routes/routes";
import { isPhone, required } from "../utils/validation";
import { formatDateTime } from "../utils/format";
import { cn } from "../utils/cn";
import "./payment.css";

function initialStep(req) {
  if (req.paymentStatus !== "en_attente" || req.payerPhone) return "status";
  if (req.paymentMethod) return "phone";
  return "method";
}

const STEP_INDEX = { method: 0, phone: 1, status: 2 };

export default function Paiement() {
  const { requestId } = useParams();
  const {
    requests,
    updateRequest,
    markRequestPaid,
    markRequestFailed,
    markRequestCancelled,
  } = useApp();

  const req = requests.find((r) => r.id === requestId);
  const member = req && MEMBERS.find((m) => m.id === req.targetId);

  const [step, setStep] = useState(() => (req ? initialStep(req) : "status"));
  const [method, setMethod] = useState(req?.paymentMethod ?? "");
  const [phone, setPhone] = useState(req?.payerPhone ?? "");
  const [methodErr, setMethodErr] = useState("");
  const [phoneErr, setPhoneErr] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);

  if (!req || !member) {
    return (
      <div className="container pay">
        <div className="pay-card pay-notfound">
          <p className="pay-status__icon pay-status__icon--neutral">
            <AlertCircle size={22} aria-hidden="true" />
          </p>
          <h1 className="pay-status__title">{T.notFound.title}</h1>
          <p className="pay-status__text">{T.notFound.text}</p>
          <Button to={ROUTES.profiles}>{T.notFound.cta}</Button>
        </div>
      </div>
    );
  }

  const selected = methodById(method);

  const continueMethod = () => {
    if (!method) {
      setMethodErr(T.methodRequired);
      return;
    }
    setMethodErr("");
    updateRequest(req.id, { paymentMethod: method });
    setStep("phone");
  };

  const submitPhone = (e) => {
    e.preventDefault();
    setPhoneTouched(true);
    if (!required(phone)) {
      setPhoneErr(T.phoneRequired);
      return;
    }
    if (!isPhone(phone)) {
      setPhoneErr(T.phoneInvalid);
      return;
    }
    setPhoneErr("");
    updateRequest(req.id, { payerPhone: phone });
    setStep("status");
  };

  const retry = () => updateRequest(req.id, { paymentStatus: "en_attente" });

  return (
    <div className="container pay">
      <ol className="pay-steps" aria-label="Étapes du paiement">
        {PAYMENT_STEPS.map((label, i) => (
          <li
            key={label}
            className={cn(
              "pay-steps__item",
              i === STEP_INDEX[step] && "pay-steps__item--active",
              i < STEP_INDEX[step] && "pay-steps__item--done",
            )}
            aria-current={i === STEP_INDEX[step] ? "step" : undefined}
          >
            <span className="pay-steps__num">{i + 1}</span>
            {label}
          </li>
        ))}
      </ol>

      <div className="pay-card">
        <p className="pay-eyebrow">{T.eyebrow}</p>

        <div className="pay-recap">
          <div className="pay-recap__row">
            <span>Membre concerné</span>
            <strong>{member.pseudo}</strong>
          </div>
          <div className="pay-recap__row pay-recap__row--amount">
            <span>{T.amountLabel}</span>
            <strong>{req.amount.toLocaleString("fr-FR")} FCFA</strong>
          </div>
          {selected && step !== "method" && (
            <div className="pay-recap__row">
              <span>Moyen de paiement</span>
              <strong>{selected.name}</strong>
            </div>
          )}
        </div>

        {step === "method" && (
          <div className="pay-step">
            <p className="pay-step__title">{T.chooseMethod}</p>
            <MethodSelector value={method} onChange={setMethod} />
            {methodErr && (
              <p className="pay-error" role="alert">
                <AlertCircle size={14} aria-hidden="true" />
                {methodErr}
              </p>
            )}
            <div className="pay-actions">
              <Button onClick={continueMethod}>{T.continue}</Button>
            </div>
          </div>
        )}

        {step === "phone" && (
          <form className="pay-step" onSubmit={submitPhone} noValidate>
            <p className="pay-step__title">{T.phoneTitle}</p>
            <p className="pay-step__hint">{T.phoneHint}</p>
            <TextField
              id="payer-phone"
              type="tel"
              label={selected?.phoneLabel ?? "Numéro Mobile Money"}
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={() => setPhoneTouched(true)}
              error={phoneErr}
              touched={phoneTouched}
              placeholder={selected?.phonePlaceholder}
              inputProps={{ inputMode: "tel" }}
            />
            <div className="pay-actions">
              <Button type="submit">
                <Phone size={15} aria-hidden="true" />
                {T.payCta}
              </Button>
              <Button variant="ghost" onClick={() => setStep("method")}>
                {T.back}
              </Button>
            </div>
          </form>
        )}

        {step === "status" && (
          <div className="pay-step">
            <p className="pay-demo" role="note">
              <Info size={15} aria-hidden="true" />
              {T.demoBanner}
            </p>

            {req.paymentStatus === "en_attente" && (
              <div className="pay-status">
                <p className="pay-status__icon pay-status__icon--pending">
                  <Clock size={22} aria-hidden="true" />
                </p>
                <h2 className="pay-status__title">{T.pending.title}</h2>
                <p className="pay-status__text">{T.pending.text}</p>
                <div className="pay-sim">
                  <p className="pay-sim__title">{T.pending.simTitle}</p>
                  <div className="pay-actions">
                    <Button onClick={() => markRequestPaid(req.id)}>
                      {T.pending.simConfirm}
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => markRequestFailed(req.id)}
                    >
                      {T.pending.simFail}
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => markRequestCancelled(req.id)}
                    >
                      {T.pending.simCancel}
                    </Button>
                  </div>
                  <p className="pay-sim__note">{T.pending.simNote}</p>
                </div>
              </div>
            )}

            {req.paymentStatus === "confirme" && (
              <div className="pay-status">
                <p className="pay-status__icon pay-status__icon--success">
                  <CheckCircle2 size={22} aria-hidden="true" />
                </p>
                <h2 className="pay-status__title">{T.confirmed.title}</h2>
                <dl className="pay-summary">
                  <div>
                    <dt>{T.confirmed.labels.amount}</dt>
                    <dd>{req.amount.toLocaleString("fr-FR")} FCFA</dd>
                  </div>
                  <div>
                    <dt>{T.confirmed.labels.method}</dt>
                    <dd>{methodById(req.paymentMethod)?.name ?? "—"}</dd>
                  </div>
                  <div>
                    <dt>{T.confirmed.labels.date}</dt>
                    <dd>{req.paidAt ? formatDateTime(req.paidAt) : "—"}</dd>
                  </div>
                  <div>
                    <dt>{T.confirmed.labels.ref}</dt>
                    <dd className="pay-summary__pending">
                      {T.confirmed.labels.refPending}
                    </dd>
                  </div>
                </dl>
                <p className="pay-next">
                  <strong>{T.confirmed.nextTitle}.</strong> {T.confirmed.nextText}
                </p>
                <div className="pay-actions">
                  <Button to={ROUTES.dashboardRequests}>
                    {T.confirmed.cta}
                  </Button>
                </div>
              </div>
            )}

            {req.paymentStatus === "echoue" && (
              <div className="pay-status">
                <p className="pay-status__icon pay-status__icon--danger">
                  <XCircle size={22} aria-hidden="true" />
                </p>
                <h2 className="pay-status__title">{T.failed.title}</h2>
                <p className="pay-status__text">{T.failed.text}</p>
                <div className="pay-actions">
                  <Button onClick={retry}>{T.failed.retry}</Button>
                  <Button variant="secondary" onClick={() => setStep("phone")}>
                    {T.failed.editPhone}
                  </Button>
                </div>
              </div>
            )}

            {req.paymentStatus === "annule" && (
              <div className="pay-status">
                <p className="pay-status__icon pay-status__icon--neutral">
                  <XCircle size={22} aria-hidden="true" />
                </p>
                <h2 className="pay-status__title">{T.cancelled.title}</h2>
                <p className="pay-status__text">{T.cancelled.text}</p>
                <div className="pay-actions">
                  <Button variant="secondary" to={ROUTES.dashboardRequests}>
                    {T.confirmed.cta}
                  </Button>
                  <Button variant="ghost" to={ROUTES.profiles}>
                    {T.notFound.cta}
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
