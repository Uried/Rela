import { ROUTES } from "../routes/routes";

export const NAV_LINKS = [
  { label: "Philosophie", to: "/#philosophie" },
  { label: "Parcours", to: "/#parcours" },
  { label: "Fonctionnement", to: "/#fonctionnement" },
  { label: "Confidentialité", to: "/#confidentialite" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Plateforme",
    links: [
      { label: "Notre philosophie", to: "/#philosophie" },
      { label: "Parcours & horizons", to: "/#parcours" },
      { label: "Comment ça marche", to: "/#fonctionnement" },
      { label: "Créer un compte", to: ROUTES.signup },
    ],
  },
  {
    title: "Aide",
    links: [
      { label: "Nous contacter", to: ROUTES.contact },
      { label: "Questions fréquentes", to: ROUTES.faq },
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
