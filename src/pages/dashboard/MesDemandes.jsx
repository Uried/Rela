import { useState } from "react";
import { ChevronRight, FileText } from "lucide-react";
import Button from "../../components/common/Button";
import EmptyState from "../../components/dashboard/EmptyState";
import Modal from "../../components/common/Modal";
import { useApp } from "../../context/AppContext";
import { REQUEST_DETAIL_NOTE } from "../../data/dashboardContent";
import { methodById } from "../../data/paymentContent";
import { MEMBERS } from "../../data/members";
import { formatDate } from "../../utils/format";
import {
  PROCESSING_STATUS_LABELS,
  requestStatusMeta,
} from "../../utils/requestStatus";
import { paymentPath, ROUTES } from "../../routes/routes";
import { cn } from "../../utils/cn";

export default function MesDemandes() {
  const { requests } = useApp();
  const [openId, setOpenId] = useState(null);

  const rows = requests
    .map((r) => ({ ...r, member: MEMBERS.find((m) => m.id === r.targetId) }))
    .filter((r) => r.member);
  const current = rows.find((r) => r.id === openId);

  return (
    <div className="dbp">
      <header className="dbp__head">
        <h1 className="dbp__title">Mes demandes de coordonnées</h1>
        <p className="dbp__sub">
          Suivez l'état de vos demandes. Les coordonnées ne sont jamais
          affichées sur la plateforme.
        </p>
      </header>

      {rows.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="Aucune demande"
          text="Vos demandes de coordonnées apparaîtront ici."
          ctaTo={ROUTES.profiles}
          ctaLabel="Découvrir les profils"
        />
      ) : (
        <>
          <ul className="req-list">
            {rows.map((r) => {
              const status = requestStatusMeta(r);
              const method = methodById(r.paymentMethod);
              return (
                <li key={r.id}>
                  <button
                    type="button"
                    className="req"
                    onClick={() => setOpenId(r.id)}
                    aria-label={`Détails de la demande pour ${r.member.pseudo}`}
                  >
                    <span className="req__who">
                      <span className="req__name">{r.member.pseudo}</span>
                      <span className="req__loc">
                        {r.member.ville}, {r.member.paysResidence}
                      </span>
                    </span>
                    <span className="req__date">{formatDate(r.createdAt)}</span>
                    <span className="req__method">
                      {method ? method.name : "—"}
                    </span>
                    <span className="req__amount">
                      {r.amount.toLocaleString("fr-FR")} FCFA
                    </span>
                    <span
                      className={cn("req__status", `req__status--${status.tone}`)}
                    >
                      {status.label}
                    </span>
                    <ChevronRight size={16} className="req__chev" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="db-note">{REQUEST_DETAIL_NOTE}</p>
        </>
      )}

      {current && (
        <Modal
          label={`Demande de coordonnées — ${current.member.pseudo}`}
          onClose={() => setOpenId(null)}
        >
          <h2 className="dbm__title">Détail de la demande</h2>
          <dl className="dbm__rows">
            <div>
              <dt>Profil concerné</dt>
              <dd>
                {current.member.pseudo} · {current.member.ville},{" "}
                {current.member.paysResidence}
              </dd>
            </div>
            <div>
              <dt>Date de la demande</dt>
              <dd>{formatDate(current.createdAt)}</dd>
            </div>
            <div>
              <dt>Montant</dt>
              <dd>{current.amount.toLocaleString("fr-FR")} FCFA</dd>
            </div>
            <div>
              <dt>Moyen de paiement</dt>
              <dd>{methodById(current.paymentMethod)?.name ?? "Non choisi"}</dd>
            </div>
            <div>
              <dt>Statut</dt>
              <dd>
                <span
                  className={cn(
                    "req__status",
                    `req__status--${requestStatusMeta(current).tone}`,
                  )}
                >
                  {requestStatusMeta(current).label}
                </span>
              </dd>
            </div>
            <div>
              <dt>Traitement</dt>
              <dd>
                {PROCESSING_STATUS_LABELS[current.processingStatus] ??
                  current.processingStatus}
              </dd>
            </div>
          </dl>
          <p className="dbm__note">{REQUEST_DETAIL_NOTE}</p>
          <div className="db-actions">
            {["en_attente", "echoue"].includes(current.paymentStatus) && (
              <Button to={paymentPath(current.id)}>
                {current.paymentStatus === "echoue"
                  ? "Reprendre le paiement"
                  : "Continuer le paiement"}
              </Button>
            )}
            <Button variant="secondary" to={`/profil/${current.member.id}`}>
              Voir la fiche du membre
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
