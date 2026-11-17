export const ROUTES = {
  home: "/",
  login: "/connexion",
  signup: "/inscription",
  forgotPassword: "/mot-de-passe-oublie",
  createProfile: "/creer-profil",
  profiles: "/decouvrir",
  profileDetail: "/profil/:id",
  payment: "/paiement/:requestId",
  dashboard: "/tableau-de-bord",
  dashboardProfile: "/tableau-de-bord/profil",
  dashboardViewed: "/tableau-de-bord/consultes",
  dashboardLikes: "/tableau-de-bord/likes",
  dashboardFavorites: "/tableau-de-bord/favoris",
  dashboardRequests: "/tableau-de-bord/demandes",
  dashboardHistory: "/tableau-de-bord/historique",
  dashboardNotifications: "/tableau-de-bord/notifications",
  dashboardSettings: "/tableau-de-bord/parametres",
  admin: "/admin",
  adminMembers: "/admin/membres",
  adminMemberDetail: "/admin/membres/:id",
  adminProfiles: "/admin/profils",
  adminRequests: "/admin/demandes",
  adminPayments: "/admin/paiements",
  adminReports: "/admin/signalements",
  adminActivity: "/admin/activite",
  adminSettings: "/admin/parametres",
  about: "/a-propos",
  contact: "/contact",
  faq: "/faq",
  legal: "/mentions-legales",
  privacy: "/politique-confidentialite",
  terms: "/conditions-utilisation",
};

export const paymentPath = (requestId) => `/paiement/${requestId}`;
export const adminMemberPath = (id) => `/admin/membres/${id}`;

export const PLACEHOLDER_TITLES = {
  [ROUTES.about]: "À propos",
  [ROUTES.forgotPassword]: "Mot de passe oublié",
  [ROUTES.contact]: "Nous contacter",
  [ROUTES.faq]: "Questions fréquentes",
  [ROUTES.legal]: "Mentions légales",
  [ROUTES.privacy]: "Politique de confidentialité",
  [ROUTES.terms]: "Conditions générales d'utilisation",
};

export const PLACEHOLDER_ROUTES = Object.keys(PLACEHOLDER_TITLES);
