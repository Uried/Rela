import {
  CTA,
  HERO,
  HORIZONS,
  HOW_IT_WORKS,
  PHILOSOPHY,
  PRIVACY,
} from "../data/homeContent";

// Contenu statique pour le moment. Lorsque le backend PHP sera en place,
// ce service appellera `apiClient.get("/home")` sans changer les composants.
export function getHomeContent() {
  return {
    hero: HERO,
    philosophy: PHILOSOPHY,
    horizons: HORIZONS,
    howItWorks: HOW_IT_WORKS,
    privacy: PRIVACY,
    cta: CTA,
  };
}
