import { HeartHandshake, Lock, UserRoundCheck } from "lucide-react";
import { ROUTES } from "../routes/routes";

export const AUTH_BRAND = {
  [ROUTES.signup]: {
    eyebrow: "Rejoindre Rela",
    title: "Votre histoire commence",
    accent: "par une intention.",
    text: "Quelques minutes suffisent pour créer votre profil et rejoindre des personnes qui, comme vous, veulent construire une vie commune.",
    points: [
      { icon: UserRoundCheck, label: "Réservé aux personnes majeures" },
      { icon: Lock, label: "Vos coordonnées restent protégées" },
      { icon: HeartHandshake, label: "Une démarche sincère et assumée" },
    ],
    footnote: "Rela — pour les rencontres qui construisent.",
  },
  [ROUTES.login]: {
    eyebrow: "Bon retour",
    title: "Reprenez votre histoire",
    accent: "là où vous l'avez laissée.",
    text: "Connectez-vous pour retrouver vos échanges et poursuivre les rencontres qui comptent pour vous.",
    points: [
      { icon: Lock, label: "Un espace confidentiel" },
      { icon: HeartHandshake, label: "Des échanges à votre rythme" },
      { icon: UserRoundCheck, label: "Une communauté de personnes majeures" },
    ],
    footnote: "Rela — pour les rencontres qui construisent.",
  },
};

export const SIGNUP_FORM = {
  title: "Créer votre compte",
  subtitle:
    "Renseignez vos informations pour commencer. Tous les champs marqués d'un astérisque sont obligatoires.",
  submit: "Créer mon compte",
  submitting: "Création en cours…",
  altText: "Déjà membre ?",
  altLink: { label: "Se connecter", to: ROUTES.login },
  demo: {
    title: "Inscription prête — démonstration",
    text: "Vos informations sont valides. La création réelle de compte sera disponible lorsque le serveur sera raccordé : aucune donnée n'a été envoyée.",
  },
};

export const LOGIN_FORM = {
  title: "Se connecter",
  subtitle: "Accédez à votre espace personnel Rela.",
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
};
