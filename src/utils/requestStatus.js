// Libellés et tons d'affichage dérivés du couple
// (statut de paiement, statut de traitement) d'une demande.

export const PAYMENT_STATUS_LABELS = {
  en_attente: "En attente",
  confirme: "Confirmé",
  echoue: "Échoué",
  annule: "Annulé",
};

export const PROCESSING_STATUS_LABELS = {
  en_attente: "En attente de paiement",
  en_traitement: "En cours de traitement",
  envoyees: "Coordonnées envoyées",
  erreur: "Erreur de traitement",
};

export function requestStatusMeta(r) {
  if (r.processingStatus === "envoyees") {
    return { label: "Coordonnées communiquées", tone: "done" };
  }
  if (r.paymentStatus === "confirme") {
    return { label: "Paiement confirmé", tone: "success" };
  }
  if (r.paymentStatus === "echoue") {
    return { label: "Paiement échoué", tone: "danger" };
  }
  if (r.paymentStatus === "annule") {
    return { label: "Demande annulée", tone: "neutral" };
  }
  return { label: "En attente de paiement", tone: "pending" };
}
