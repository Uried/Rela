import { BRAND } from "./brand";

export const PAYMENT_AMOUNT = 10000; // FCFA

export const PAYMENT_METHODS = [
  {
    id: "orange_money",
    name: "Orange Money",
    short: "OM",
    variant: "pm--orange",
    hint: "Paiement via votre compte Orange Money.",
    phoneLabel: "Numéro Orange Money",
    phonePlaceholder: "Ex. 6 90 00 00 00",
  },
  {
    id: "mtn_momo",
    name: "MTN Mobile Money",
    short: "MTN",
    variant: "pm--mtn",
    hint: "Paiement via votre compte MTN MoMo.",
    phoneLabel: "Numéro MTN Mobile Money",
    phonePlaceholder: "Ex. 6 70 00 00 00",
  },
];

export const methodById = (id) =>
  PAYMENT_METHODS.find((m) => m.id === id) ?? null;

export const REQUEST_MODAL = {
  title: "Demander les coordonnées",
  priceLabel: "Tarif de la demande",
  intro: (pseudo) =>
    `Vous êtes sur le point de demander les coordonnées de ${pseudo}.`,
  rules: [
    "Les coordonnées renseignées pourront être communiquées selon les conditions d'utilisation de la plateforme.",
    "Après confirmation effective du paiement, elles seront envoyées à votre adresse e-mail — elles ne sont jamais affichées sur la plateforme.",
    "Le membre concerné recevra une notification par e-mail indiquant votre pseudo.",
    "Vos propres coordonnées ne seront pas communiquées automatiquement.",
  ],
  continue: "Continuer vers le paiement",
  cancel: "Annuler la demande",
};

export const PAYMENT_STEPS = [
  "Moyen de paiement",
  "Numéro Mobile Money",
  "Statut",
];

export const PAYMENT_PAGE = {
  eyebrow: "Demande de coordonnées",
  amountLabel: "Montant à payer",
  recapTitle: "Récapitulatif",
  chooseMethod: "Choisissez votre moyen de paiement",
  methodRequired: "Sélectionnez un moyen de paiement pour continuer.",
  continue: "Continuer",
  back: "Retour",
  phoneTitle: "Votre numéro Mobile Money",
  phoneHint:
    "Saisissez le numéro associé à votre compte. Il sert uniquement au paiement et n'est jamais communiqué au membre.",
  phoneRequired: "Indiquez votre numéro Mobile Money.",
  phoneInvalid: "Ce numéro semble invalide.",
  payCta: "Procéder au paiement",
  demoBanner:
    "Démonstration — aucun paiement réel n'est exécuté et aucun montant n'est débité.",
  pending: {
    title: "Paiement en attente",
    text: `Dans le fonctionnement réel, une demande de paiement serait envoyée sur votre téléphone et ${BRAND.name} vérifierait la confirmation auprès de l'opérateur avant de valider.`,
    simTitle: "Simulation (démonstration)",
    simNote:
      "Ces boutons existent uniquement pour parcourir les états de l'interface. En production, la transition se fera automatiquement après vérification par le backend.",
    simConfirm: "Simuler : paiement confirmé",
    simFail: "Simuler : échec du paiement",
    simCancel: "Annuler la demande",
  },
  confirmed: {
    title: "Paiement confirmé (démonstration)",
    labels: {
      amount: "Montant payé",
      method: "Moyen de paiement",
      date: "Date de confirmation",
      ref: "Référence de transaction",
      refPending: "Sera fournie par le backend après vérification opérateur",
    },
    nextTitle: "Prochaine étape",
    nextText:
      "Après vérification réelle du paiement, les coordonnées prévues par les conditions d'utilisation seront envoyées à votre adresse e-mail, et le membre sera notifié de votre pseudo.",
    cta: "Voir mes demandes",
  },
  failed: {
    title: "Le paiement a échoué",
    text: "Le paiement n'a pas abouti (démonstration). Vous pouvez réessayer ou modifier votre numéro Mobile Money.",
    retry: "Réessayer le paiement",
    editPhone: "Modifier le numéro",
  },
  cancelled: {
    title: "Demande annulée",
    text: "Cette demande de coordonnées a été annulée. Aucun montant n'a été prélevé.",
  },
  notFound: {
    title: "Demande introuvable",
    text: "Cette demande n'existe pas dans les données locales, ou le lien est incorrect.",
    cta: "Retour à la découverte",
  },
};
