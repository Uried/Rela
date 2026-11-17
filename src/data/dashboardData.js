// Données locales de démonstration pour le tableau de bord.
// Les demandes ne contiennent jamais de coordonnées — uniquement
// un profil concerné, une date, un montant et un statut.

export const REQUEST_AMOUNT = 10000; // FCFA

// Structure évolutive prévue pour le backend PHP/MySQL :
// statut de paiement et statut de traitement sont distincts.
export const DEMO_REQUESTS = [
  {
    id: "req-1",
    requesterId: "me",
    targetId: "yannick-k",
    createdAt: "2025-06-18T10:24:00",
    amount: REQUEST_AMOUNT,
    paymentMethod: "orange_money",
    payerPhone: "",
    paymentStatus: "en_attente",
    processingStatus: "en_attente",
    paidAt: null,
  },
  {
    id: "req-2",
    requesterId: "me",
    targetId: "marc-andre-l",
    createdAt: "2025-06-15T16:02:00",
    amount: REQUEST_AMOUNT,
    paymentMethod: "mtn_momo",
    payerPhone: "6 70 12 34 56",
    paymentStatus: "confirme",
    processingStatus: "en_traitement",
    paidAt: "2025-06-15T16:05:00",
  },
  {
    id: "req-3",
    requesterId: "me",
    targetId: "nadia-b",
    createdAt: "2025-06-11T09:45:00",
    amount: REQUEST_AMOUNT,
    paymentMethod: "orange_money",
    payerPhone: "6 91 22 33 44",
    paymentStatus: "confirme",
    processingStatus: "envoyees",
    paidAt: "2025-06-11T09:50:00",
  },
  {
    id: "req-4",
    requesterId: "me",
    targetId: "elodie-r",
    createdAt: "2025-06-08T19:31:00",
    amount: REQUEST_AMOUNT,
    paymentMethod: "mtn_momo",
    payerPhone: "6 75 44 55 66",
    paymentStatus: "echoue",
    processingStatus: "en_attente",
    paidAt: null,
  },
];

export const DEMO_HISTORY = [
  { at: "2025-06-18T10:24:00", type: "request", text: "Demande de coordonnées envoyée pour Yannick K." },
  { at: "2025-06-17T21:10:00", type: "view", text: "Profil consulté : Yannick K." },
  { at: "2025-06-15T16:05:00", type: "payment_ok", text: "Paiement confirmé — demande pour Marc-André L." },
  { at: "2025-06-15T15:58:00", type: "view", text: "Profil consulté : Marc-André L." },
  { at: "2025-06-12T14:20:00", type: "like", text: "Like envoyé à Nadia B." },
  { at: "2025-06-11T09:52:00", type: "contact", text: "Coordonnées communiquées par e-mail — Nadia B." },
  { at: "2025-06-08T19:31:00", type: "payment_ko", text: "Paiement échoué — demande pour Élodie R." },
  { at: "2025-06-02T11:00:00", type: "account", text: "Compte créé sur Destination Canada" },
];

export const DEMO_NOTIFICATIONS = [
  {
    id: "notif-1",
    type: "request_received",
    title: "Un membre souhaite vos coordonnées",
    message:
      "Un membre a initié une demande de coordonnées vous concernant. Si le paiement est confirmé, seules les coordonnées que vous avez autorisées seront transmises.",
    at: "2025-06-19T08:15:00",
    read: false,
  },
  {
    id: "notif-2",
    type: "payment",
    title: "Paiement confirmé",
    message:
      "Votre paiement de 10 000 FCFA pour la demande concernant Marc-André L. a été confirmé. La demande est en cours de traitement.",
    at: "2025-06-15T16:05:00",
    read: false,
  },
  {
    id: "notif-3",
    type: "contact",
    title: "Coordonnées disponibles",
    message:
      "Suite à votre demande, les coordonnées autorisées de Nadia B. vous ont été transmises par e-mail. Elles ne sont jamais affichées sur la plateforme.",
    at: "2025-06-11T09:52:00",
    read: true,
  },
  {
    id: "notif-4",
    type: "account",
    title: "Bienvenue sur Destination Canada",
    message:
      "Votre compte a bien été créé. Complétez votre profil pour apparaître dans la découverte des membres.",
    at: "2025-06-02T11:00:00",
    read: true,
  },
];
