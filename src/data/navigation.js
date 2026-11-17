import { ROUTES } from "../routes/routes";

export const NAV_LINKS = [
  { label: "La plateforme", to: "/#philosophie" },
  { label: "Découvrir", to: ROUTES.profiles },
  { label: "Fonctionnement", to: "/#fonctionnement" },
  { label: "Confidentialité", to: "/#confidentialite" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Plateforme",
    links: [
      { label: "À propos", to: ROUTES.about },
      { label: "Nous contacter", to: ROUTES.contact },
      { label: "Questions fréquentes", to: ROUTES.faq },
    ],
  },
  {
    title: "Compte",
    links: [
      { label: "Mon espace", to: ROUTES.dashboard },
      { label: "Se connecter", to: ROUTES.login },
      { label: "Créer un compte", to: ROUTES.signup },
    ],
  },
  {
    title: "Légal",
    links: [
      { label: "Conditions générales d'utilisation", to: ROUTES.terms },
      { label: "Politique de confidentialité", to: ROUTES.privacy },
      { label: "Mentions légales", to: ROUTES.legal },
    ],
  },
];
