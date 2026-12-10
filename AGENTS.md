# Rela — notes pour les agents

## Stack

React 19 (JS uniquement, pas de TypeScript) + Vite, React Router DOM,
CSS personnalisé (pas de framework CSS), Lucide React, GSAP.

## Commandes

- `npm run dev` — serveur de dev
- `npm run build` — vérifier la compilation
- `npm run lint` — oxlint

## Conventions

- Couleurs et tokens : `src/styles/tokens.css` (rouge `#C51F32` `--brand`,
  noir `#171717` `--ink`, surfaces blanches `--paper`/`--white`,
  accent clair `--accent-soft` réservé aux fonds sombres).
- Typographie : Poppins (titres et corps), importée dans `src/main.jsx`
  via Fontsource (graisses 400/500/600/700 + italiques).
- Contenus FR externalisés : `src/data/` — ne pas écrire de textes métier
  dans les composants.
- Nom de marque : `src/data/brand.js` (`BRAND.name`) — source unique,
  ne jamais écrire le nom en dur dans les textes.
- Routes : constantes dans `src/routes/routes.js`, déclaration dans
  `src/routes/AppRoutes.jsx`. Les pages non construites utilisent
  `pages/Placeholder.jsx`.
- Accès données : passer par `src/services/` (apiClient prêt pour le
  backend PHP, base URL via `VITE_API_BASE_URL`).
- Pages auth `/inscription` & `/connexion` : rendues dans
  `components/layout/AuthLayout.jsx` (écran partagé, sans navbar/footer
  globale). Champs réutilisables dans `src/components/form/`, validateurs
  dans `src/utils/validation.js`, textes dans `src/data/authContent.js`.
- Wizard `/creer-profil` : page autonome (chrome dédié), étapes dans
  `components/onboarding/steps/`, brouillon persisté en `sessionStorage`
  (clé `rela.profileDraft.v2`), options/textes dans
  `src/data/onboardingContent.js`, validations par étape dans
  `src/utils/profileValidation.js`.
- Animations : composant `components/common/Reveal.jsx` (GSAP ScrollTrigger,
  respecte prefers-reduced-motion). Ne pas appliquer de transform CSS sur un
  élément animé par Reveal — utiliser un enfant interne ou des marges.
- `/` et `/decouvrir` affichent la découverte publique ; les fiches `/profil/:id`
  sont également publiques, sans coordonnées privées. Aucune landing marketing.
- Actions like/favori/demande : `requireMemberAction` dans `AppContext` ouvre une
  invitation connexion/inscription sans session, ou mène au wizard si incomplet.
  Après connexion : profil valide et `finalizedAt` → découverte, sinon finalisation.
- Gardes frontend : `routes/MemberGate.jsx` pour paiement et espace personnel.
  Les paramètres restent accessibles aux sessions avec profil incomplet.
  Administration démo distincte, non sécurisée.
- État de profil partagé : `utils/profileStore.js` + `hooks/useProfileData.js`.
  Utiliser `saveProfileDraft` / `patchProfileData` pour notifier les consommateurs.
  Le contrôle d'accès au parcours utilise `profileEntryStep` (validations du wizard),
  jamais le pourcentage de complétude qui comprend des champs facultatifs.
- Pas de backend, pas d'auth réelle, pas d'appel API externe pour l'instant.
