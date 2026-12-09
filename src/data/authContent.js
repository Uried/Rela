import { HeartHandshake, Lock, UserRoundCheck } from "lucide-react";
import { BRAND } from "./brand";
import { ROUTES } from "../routes/routes";

export const AUTH_BRAND = {
  [ROUTES.signup]: {
    eyebrow: `Rejoindre ${BRAND.name}`,
    title: "Votre projet Canada commence",
    accent: "par votre profil.",
    text: "Quelques minutes suffisent pour créer votre compte et présenter votre parcours aux personnes qui partagent votre ambition.",
    points: [
      { icon: UserRoundCheck, label: "Réservé aux personnes majeures" },
      { icon: Lock, label: "Vos coordonnées restent protégées" },
      { icon: HeartHandshake, label: "Une démarche sincère et assumée" },
    ],
    footnote: `${BRAND.name} — des ambitions qui se rencontrent.`,
  },
  [ROUTES.login]: {
    eyebrow: "Bon retour",
    title: "Reprenez votre projet",
    accent: "là où vous l'avez laissé.",
    text: "Connectez-vous pour retrouver les profils qui vous intéressent et poursuivre vos démarches.",
    points: [
      { icon: Lock, label: "Un espace confidentiel" },
      { icon: HeartHandshake, label: "Des échanges à votre rythme" },
      { icon: UserRoundCheck, label: "Une communauté de personnes majeures" },
    ],
    footnote: `${BRAND.name} — des ambitions qui se rencontrent.`,
  },
};

export const SIGNUP_FORM = {
  title: "Créer votre compte",
  subtitle:
    "Quatre étapes pour créer votre compte. Tous les champs marqués d'un astérisque sont obligatoires.",
  groups: {
    account: "Informations du compte",
    personal: "Informations personnelles",
    location: "Localisation & contact",
  },
  birthHint:
    "Votre âge est calculé automatiquement. Votre date de naissance n'apparaît jamais sur votre profil public.",
  submit: "Créer mon compte",
  submitting: "Création en cours…",
  altText: "Déjà membre ?",
  altLink: { label: "Se connecter", to: ROUTES.login },
};

export const SHARING = {
  title: "Partage de vos coordonnées",
  intro: [
    "En créant mon compte, je reconnais que mes informations personnelles — notamment mon numéro de téléphone et mes coordonnées de contact — ne sont pas visibles sur mon profil public et sont accessibles à l'administration de la plateforme.",
    "Les coordonnées renseignées sont soumises aux règles de communication prévues dans les conditions d'utilisation, après confirmation d'une demande payante.",
    "Je comprends que je recevrai une notification par e-mail indiquant le pseudo du membre concerné lorsqu'un membre demandera mes coordonnées.",
  ],
  rules: [
    "Vos coordonnées sont privées par défaut.",
    "Un like ou un favori ne donne jamais accès à vos coordonnées.",
    "Une demande de coordonnées nécessite un paiement confirmé.",
    "Les coordonnées sont communiquées selon les règles des conditions d'utilisation.",
    "Elles sont envoyées uniquement au membre ayant payé.",
    "Vous êtes notifié par e-mail à chaque demande de vos coordonnées.",
  ],
  grantsTitle: "Coordonnées que j'autorise à partager",
  grants: [
    { key: "phone", label: "Mon numéro de téléphone" },
    { key: "email", label: "Mon adresse e-mail" },
    {
      key: "other",
      label: "Autres coordonnées de contact",
      hint: "messageries, réseaux sociaux…",
    },
  ],
  understoodLabel:
    "Je comprends le fonctionnement du partage des coordonnées décrit ci-dessus et je l'accepte.",
  revokeNote:
    "La plateforme applique les règles de visibilité et de communication définies dans les conditions d'utilisation. Aucun partage réel n'est effectué dans cette démonstration.",
  privacyLink: "En savoir plus sur le traitement de vos données",
};

export const TERMS_SHARING = {
  title: "Confidentialité et règles de la plateforme",
  linkLabel: "Consulter les conditions d'utilisation",
  previewLabel: "Voir l'aperçu de mon profil public",
  intro: "Les catégories de coordonnées concernées sont les suivantes :",
  categories: [
    "Numéro de téléphone.",
    "Adresse e-mail.",
    "Autres coordonnées volontairement renseignées : messageries et réseaux sociaux.",
  ],
  rules: [
    "Ces informations ne sont jamais affichées sur le profil public.",
    "La plateforme définit les règles de visibilité et de communication dans les conditions d'utilisation acceptées à l'inscription. Il n'existe pas de réglage individuel de partage ou de visibilité du profil.",
    "Les coordonnées renseignées ne peuvent être communiquées qu'au membre ayant effectué une demande payante dont le paiement a été confirmé, selon les présentes conditions. Un like ou un favori ne donne aucun accès aux coordonnées.",
    "Le masquage et la réactivation des profils relèvent de l'administration. Dans cette démonstration, ces actions restent locales et ne constituent pas un contrôle d'accès serveur.",
    "Cette version est une démonstration frontend : aucun paiement réel, envoi d'e-mail ou partage de coordonnées n'est effectué.",
  ],
  draftNote: "Section de démonstration — les conditions complètes restent à rédiger et à faire valider avant toute mise en production.",
};

export const LOGIN_FORM = {
  title: "Se connecter",
  subtitle: `Accédez à votre espace personnel ${BRAND.name}.`,
  submit: "Se connecter",
  submitting: "Connexion en cours…",
  altText: "Pas encore membre ?",
  altLink: { label: "Créer un compte", to: ROUTES.signup },
};

export const FIELD_ERRORS = {
  required: "Ce champ est obligatoire.",
  email: "Saisissez une adresse e-mail valide.",
  phone: "Saisissez un numéro de téléphone valide.",
  password: "Le mot de passe ne remplit pas toutes les exigences.",
  confirm: "Les deux mots de passe ne correspondent pas.",
  cgu: "Vous devez accepter les conditions générales pour continuer.",
  dateInvalid: "Saisissez une date de naissance valide.",
  underage: `Vous devez avoir au moins 18 ans pour utiliser ${BRAND.name}.`,
  understood:
    "Vous devez confirmer avoir compris le fonctionnement du partage des coordonnées.",
};
