import { ROUTES } from "../routes/routes";

export const NAV_LINKS = [
  { label: "Découvrir", to: ROUTES.profiles },
  { label: "Favoris", to: ROUTES.dashboardFavorites },
  { label: "Demandes de coordonnées", to: ROUTES.dashboardRequests },
  { label: "Mon profil", to: ROUTES.dashboardProfile },
];

export const LEGAL_LINKS = [
  { label: "Conditions d'utilisation", to: ROUTES.terms },
  { label: "Confidentialité", to: ROUTES.privacy },
  { label: "Mentions légales", to: ROUTES.legal },
];

export const ACCOUNT_LINKS = [
  { label: "Connexion", to: ROUTES.login },
  { label: "Inscription", to: ROUTES.signup },
];

export const APP_NAV_TEXT = {
  settings: "Paramètres",
  dashboard: "Tableau de bord",
  open: "Ouvrir le menu",
  close: "Fermer le menu",
  main: "Navigation principale",
  mobile: "Navigation mobile",
  legal: "Informations légales",
};
