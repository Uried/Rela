# Rela

Plateforme de mise en relation entre personnes majeures qui recherchent un
conjoint de fait avec qui construire une véritable vie commune, éventuellement
dans le cadre d'un projet d'immigration.

Ce dépôt contient le **frontend** de l'application. Le backend (PHP / MySQL)
sera développé ultérieurement.

## Stack

- React 19 (JavaScript) + Vite
- React Router DOM (routes centralisées dans `src/routes/`)
- CSS personnalisé (tokens dans `src/styles/tokens.css`)
- Lucide React (icônes)
- GSAP + ScrollTrigger (animations discrètes)
- Fraunces Variable & Inter Variable via Fontsource (auto-hébergées)

## Commandes

```bash
npm install      # installer les dépendances
npm run dev      # serveur de développement
npm run build    # build de production
npm run preview  # prévisualiser le build
npm run lint     # oxlint
```

## Structure

```
src/
  assets/           images et ressources statiques
  components/
    common/         composants réutilisables (Button, Logo, Reveal…)
    layout/         Navbar, Footer, PageLayout, ScrollToTop
    home/           sections de la page d'accueil
  pages/            pages de l'application
  routes/           routes centralisées (constantes + AppRoutes)
  services/         couche d'accès aux données (futur backend PHP)
  hooks/            hooks réutilisables
  context/          contextes React (état global minimal)
  data/             contenus externalisés (textes, navigation)
  styles/           tokens, base, utilitaires CSS
  utils/            helpers (cn…)
```

## Variables d'environnement

Copier `.env.example` vers `.env` et renseigner `VITE_API_BASE_URL`
lorsque le backend sera disponible.
