import {
  FileText,
  Globe2,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  User,
} from "lucide-react";

export const ONBOARDING_STEPS = [
  {
    id: "identite",
    title: "Informations personnelles",
    short: "Identité",
    icon: User,
    heading: "Commençons par vous",
    sub: "Ces informations nous aident à vous situer. Votre âge est calculé automatiquement — la plateforme est réservée aux personnes majeures.",
  },
  {
    id: "situation",
    title: "Situation & recherche",
    short: "Situation",
    icon: HeartHandshake,
    heading: "Votre situation, votre recherche",
    sub: "Présentez votre situation actuelle et ce que vous cherchez à construire. Soyez aussi sincère que possible.",
  },
  {
    id: "parcours",
    title: "Formation & parcours",
    short: "Parcours",
    icon: GraduationCap,
    heading: "Votre parcours",
    sub: "Formation et expériences professionnelles : le concret d'un chemin de vie.",
  },
  {
    id: "mobilite",
    title: "Langues & mobilité",
    short: "Horizons",
    icon: Globe2,
    heading: "Vos langues et vos horizons",
    sub: "Les langues que vous parlez et le projet de mobilité que vous envisagez, s'il existe.",
  },
  {
    id: "presentation",
    title: "Présentation personnelle",
    short: "Présentation",
    icon: FileText,
    heading: "Présentez-vous",
    sub: "Quelques lignes pour raconter qui vous êtes au-delà des cases à cocher.",
  },
  {
    id: "publication",
    title: "Confidentialité & publication",
    short: "Publication",
    icon: ShieldCheck,
    heading: "Ce que les autres verront",
    sub: "Relisez ce qui sera public, choisissez ce que vous partagez — vos coordonnées restent toujours privées.",
  },
];

export const SEXES = ["Femme", "Homme", "Autre"];

export const MARITAL_STATUS = [
  "Célibataire",
  "Divorcé·e",
  "Veuf·ve",
  "Séparé·e",
  "Union libre terminée",
];

export const CHILDREN_OPTIONS = [
  "Aucun enfant",
  "1 enfant",
  "2 enfants",
  "3 enfants et plus",
];

export const STUDY_LEVELS = [
  "Secondaire",
  "Baccalauréat",
  "Bac+2 / Technique",
  "Licence / Bachelor",
  "Master / Maîtrise",
  "Doctorat",
  "Formation professionnelle",
  "Autre",
];

export const JOB_STATUS = [
  "En activité salariée",
  "Entrepreneur·e / Indépendant·e",
  "En recherche d'emploi",
  "Étudiant·e",
  "Retraité·e",
  "Autre situation",
];

export const LANGUAGES = [
  "Français",
  "Anglais",
  "Espagnol",
  "Portugais",
  "Arabe",
  "Allemand",
  "Italien",
  "Lingala",
  "Wolof",
  "Bambara",
  "Dioula",
  "Autre",
];

export const LANGUAGE_LEVELS = [
  "Notions",
  "Intermédiaire",
  "Courant",
  "Bilingue / Langue maternelle",
];

export const MOBILITY_TYPES = [
  "Vie commune sur place",
  "Regroupement / vie à deux à l'étranger",
  "Travail ou carrière",
  "Études",
  "Nouvelle vie, pays ouvert",
  "Pas de projet particulier",
];

export const MOBILITY_PROGRESS = [
  "Simple envie, rien de commencé",
  "Réflexion en cours",
  "Démarches entamées",
  "Projet confirmé",
  "Déjà installé·e à l'étranger",
];

export const INTERESTS = [
  "Lecture",
  "Voyages",
  "Cuisine",
  "Sport",
  "Musique",
  "Cinéma & séries",
  "Nature & plein air",
  "Art & culture",
  "Bénévolat",
  "Famille",
  "Foi & spiritualité",
  "Entrepreneuriat",
];

export const VALUES = [
  "Honnêteté",
  "Fidélité",
  "Respect",
  "Famille",
  "Foi",
  "Ambition",
  "Simplicité",
  "Engagement",
  "Ouverture d'esprit",
  "Stabilité",
];

export const RELATION_TYPES = [
  "Conjoint de fait / vie commune",
  "Union civile",
  "Mariage",
  "PACS",
  "À construire ensemble",
];

export const COUNTRIES = [
  "Afrique du Sud",
  "Allemagne",
  "Algérie",
  "Belgique",
  "Bénin",
  "Brésil",
  "Burkina Faso",
  "Cameroun",
  "Canada",
  "Congo",
  "Côte d'Ivoire",
  "Espagne",
  "États-Unis",
  "France",
  "Gabon",
  "Ghana",
  "Guinée",
  "Haïti",
  "Italie",
  "Luxembourg",
  "Madagascar",
  "Mali",
  "Maroc",
  "Maurice",
  "Niger",
  "Pays-Bas",
  "Portugal",
  "RD Congo",
  "Royaume-Uni",
  "Rwanda",
  "Sénégal",
  "Suisse",
  "Togo",
  "Tunisie",
  "Autre",
];

export const CONSENTS = {
  intro:
    "Avant de publier, relisez ces engagements : ils définissent ce que les autres membres verront — et ce qui restera toujours privé.",
  privacyPoints: [
    "Votre adresse e-mail et votre numéro de téléphone n'apparaissent jamais sur votre profil public.",
    "Seules les informations de présentation que vous venez de renseigner seront affichées.",
    "Vos coordonnées ne sont communiquées à un membre qu'après un déblocage payant, selon le mécanisme prévu par la plateforme.",
    "Vous pouvez retirer ou modifier votre profil à tout moment.",
  ],
  publish: {
    label:
      "J'autorise Rela à publier mon profil et à le présenter aux autres membres de la plateforme.",
    note: "Requis pour rendre votre profil visible.",
  },
  share: {
    label:
      "Je consens à ce que mes coordonnées (e-mail et téléphone) soient communiquées à un membre ayant débloqué le contact, conformément au mécanisme de la plateforme.",
    note: "Requis pour permettre le déblocage de vos coordonnées.",
  },
  mobilityNote:
    "Un projet de mobilité est une dimension possible de votre parcours. Rela est une plateforme de mise en relation : elle ne garantit aucun visa, ni aucun résultat migratoire.",
};

export const STEP_ERRORS = {
  required: "Ce champ est obligatoire.",
  underage: "Vous devez être majeur·e pour utiliser Rela.",
  dateInvalid: "Saisissez une date de naissance valide.",
  minLanguages: "Ajoutez au moins une langue que vous parlez.",
  minInterests: "Sélectionnez au moins un centre d'intérêt.",
  minLength: (n) => `Écrivez au moins ${n} caractères.`,
};

export const COMPLETION_TEXT = {
  publishedTitle: "Profil enregistré — démonstration",
  publishedText:
    "Votre profil est complet et vos consentements sont enregistrés côté navigateur. La publication réelle interviendra lorsque le serveur sera raccordé : aucune donnée n'a quitté votre appareil.",
  draftTitle: "Brouillon enregistré — démonstration",
  draftText:
    "Votre profil est conservé en brouillon sur cet appareil et n'est présenté comme publiquement visible à personne. Vous pourrez le publier lorsque le serveur sera raccordé.",
};
