export const ROUTES = {
  home: "/",
  login: "/connexion",
  signup: "/inscription",
  forgotPassword: "/mot-de-passe-oublie",
  createProfile: "/creer-profil",
  contact: "/contact",
  faq: "/faq",
  legal: "/mentions-legales",
  privacy: "/politique-confidentialite",
  terms: "/conditions-utilisation",
};

export const PLACEHOLDER_TITLES = {
  [ROUTES.forgotPassword]: "Mot de passe oublié",
  [ROUTES.contact]: "Nous contacter",
  [ROUTES.faq]: "Questions fréquentes",
  [ROUTES.legal]: "Mentions légales",
  [ROUTES.privacy]: "Politique de confidentialité",
  [ROUTES.terms]: "Conditions générales d'utilisation",
};

export const PLACEHOLDER_ROUTES = Object.keys(PLACEHOLDER_TITLES);
