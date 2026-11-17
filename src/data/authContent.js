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
    "Renseignez vos informations pour commencer. Tous les champs marqués d'un astérisque sont obligatoires.",
  groups: {
    account: "Informations du compte",
    personal: "Informations personnelles",
  },
  birthHint:
    "Votre âge est calculé automatiquement. Votre date de naissance n'apparaît jamais sur votre profil public.",
  submit: "Créer mon compte",
  submitting: "Création en cours…",
  altText: "Déjà membre ?",
  altLink: { label: "Se connecter", to: ROUTES.login },
  demo: {
    title: "Inscription prête — démonstration",
    text: "Vos informations sont valides. La création réelle de compte sera disponible lorsque le serveur sera raccordé : aucune donnée n'a été envoyée.",
  },
};

export const SHARING = {
  title: "Partage de vos coordonnées",
  intro: [
    "En créant mon compte, je reconnais que mes informations personnelles — notamment mon numéro de téléphone et mes coordonnées de contact — ne sont pas visibles sur mon profil public et sont accessibles à l'administration de la plateforme.",
    "J'accepte que les coordonnées que j'ai volontairement renseignées et autorisées à être partagées soient communiquées à un membre intéressé par mon profil, après paiement du service correspondant.",
    "Je comprends que je recevrai une notification par e-mail indiquant le pseudo du membre concerné lorsqu'un membre demandera mes coordonnées.",
  ],
  rules: [
    "Vos coordonnées sont privées par défaut.",
    "Un like ou un favori ne donne jamais accès à vos coordonnées.",
    "Une demande de coordonnées nécessite un paiement confirmé.",
    "Seules les coordonnées que vous avez autorisées sont transmises.",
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
    "Ces autorisations sont facultatives et modifiables à tout moment depuis votre espace personnel : leur retrait empêche toute nouvelle transmission.",
  privacyLink: "En savoir plus sur le traitement de vos données",
};

export const LOGIN_FORM = {
  title: "Se connecter",
  subtitle: `Accédez à votre espace personnel ${BRAND.name}.`,
  submit: "Se connecter",
  submitting: "Connexion en cours…",
  altText: "Pas encore membre ?",
  altLink: { label: "Créer un compte", to: ROUTES.signup },
  demo: {
    title: "Connexion simulée — démonstration",
    text: "Vos identifiants ont le bon format. L'authentification réelle sera disponible lorsque le serveur sera raccordé : aucune donnée n'a été envoyée.",
  },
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
