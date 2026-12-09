import {
  Briefcase,
  FileText,
  GraduationCap,
  Languages,
  MapPinned,
  ShieldCheck,
  User,
} from "lucide-react";
import { BRAND } from "./brand";

export const ONBOARDING_STEPS = [
  {
    id: "generales",
    title: "Informations générales",
    short: "Général",
    icon: User,
    heading: "Commençons par vous",
    sub: "Votre pseudo sera votre identité publique sur la plateforme. Votre âge est calculé automatiquement — la plateforme est réservée aux personnes majeures.",
  },
  {
    id: "formation",
    title: "Formation & études",
    short: "Études",
    icon: GraduationCap,
    heading: "Votre formation",
    sub: "Niveau d'études, domaine et diplômes : le socle académique de votre parcours.",
  },
  {
    id: "professionnel",
    title: "Parcours professionnel",
    short: "Professionnel",
    icon: Briefcase,
    heading: "Votre parcours professionnel",
    sub: "Votre domaine d'activité et vos expériences, présentés de manière structurée.",
  },
  {
    id: "langues",
    title: "Compétences linguistiques",
    short: "Langues",
    icon: Languages,
    heading: "Français & anglais",
    sub: "Les deux langues officielles du Canada, plus vos résultats de tests si vous en avez passé — ils restent facultatifs et déclaratifs.",
  },
  {
    id: "projet",
    title: "Projet Canada",
    short: "Projet Canada",
    icon: MapPinned,
    heading: "Votre projet Canada",
    sub: "La dimension centrale de votre profil : la province que vous envisagez et l'avancement réel de votre projet.",
  },
  {
    id: "presentation",
    title: "Présentation personnelle",
    short: "Présentation",
    icon: FileText,
    heading: "Présentez-vous",
    sub: "Quelques lignes pour raconter qui vous êtes et le type de mise en relation que vous recherchez.",
  },
  {
    id: "confidentialite",
    title: "Confidentialité & visibilité",
    short: "Confidentialité",
    icon: ShieldCheck,
    heading: "Ce qui reste privé",
    sub: "Vos coordonnées ne sont jamais publiques. Consultez les règles de la plateforme définies dans les conditions d'utilisation et vérifiez l'aperçu de votre profil.",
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

export const LANGUAGE_SELF_LEVELS = [
  "Débutant",
  "Intermédiaire",
  "Courant / avancé",
  "Langue maternelle",
];

export const PROVINCES = [
  "Québec",
  "Ontario",
  "Colombie-Britannique",
  "Alberta",
  "Manitoba",
  "Saskatchewan",
  "Nouvelle-Écosse",
  "Nouveau-Brunswick",
  "Île-du-Prince-Édouard",
  "Terre-Neuve-et-Labrador",
  "Je ne sais pas encore",
];

export const CANADA_PROGRESS = [
  "Simple intention, rien d'entamé",
  "Je me renseigne sur les programmes",
  "Préparation des tests linguistiques",
  "Profil Entrée express créé",
  "Invitation à présenter une demande (ITA) reçue",
  "Démarche administrative en cours",
  "Déjà installé·e au Canada",
];

export const RELATION_TYPES = [
  "Relation amoureuse / vie commune",
  "Entraide et amitiés",
  "Réseau professionnel",
  "Échange d'expériences sur les démarches",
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

export const CONTACT_GRANTS = [
  {
    key: "phone",
    label: "Numéro de téléphone",
    text: "Autoriser la transmission de votre numéro à un membre ayant confirmé une demande payante de vos coordonnées.",
  },
  {
    key: "email",
    label: "Adresse e-mail",
    text: "Autoriser la transmission de votre adresse e-mail dans le même cadre.",
  },
  {
    key: "other",
    label: "Autre coordonnée",
    text: "Autoriser la transmission d'une autre coordonnée que vous auriez renseignée (messagerie, réseau social…).",
  },
];

export const PRIVACY_INFO = {
  title: "Informations privées",
  note: "Votre numéro de téléphone, votre adresse e-mail et votre date de naissance exacte ne figurent jamais dans les cartes de profil, les résultats de recherche ou les pages publiques. Elles restent accessibles uniquement aux administrateurs autorisés et au mécanisme de traitement des demandes de coordonnées.",
  withdrawal:
    "Retirer une autorisation bloque les futures transmissions de cette coordonnée. Les communications déjà effectuées ne sont pas effacées rétroactivement.",
  historyLabel:
    "Historique des changements de consentement — données de démonstration stockées localement, non envoyées au serveur.",
  visibility:
    "Le masquage temporaire de profil est prévu par la plateforme. Cette bascule illustre le mécanisme : elle n'est pas encore connectée au serveur.",
};

export const DEMO_HISTORY = [
  {
    at: "12/11/2026 · 09:41",
    action: "Partage du numéro de téléphone activé",
  },
  {
    at: "12/11/2026 · 09:42",
    action: "Partage de l'adresse e-mail désactivé",
  },
];

export const STEP_ERRORS = {
  required: "Ce champ est obligatoire.",
  underage: `Vous devez avoir au moins 18 ans pour utiliser ${BRAND.name}.`,
  dateInvalid: "Saisissez une date de naissance valide.",
  minLength: (n) => `Écrivez au moins ${n} caractères.`,
  minRelations: "Sélectionnez au moins un type de mise en relation.",
  crs: "Indiquez un score CRS valide (0 à 1200).",
};

export const COMPLETION_TEXT = {
  title: "Profil enregistré — démonstration",
  text: `Votre profil est complet et vos choix sont conservés sur cet appareil. La publication réelle et la visibilité auprès des autres membres interviendront lorsque le serveur sera raccordé : aucune donnée n'a quitté votre navigateur.`,
  mobilityNote: `${BRAND.name} est une plateforme de mise en relation : elle ne garantit aucun visa, ni aucun résultat migratoire.`,
};
