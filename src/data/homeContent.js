import {
  Briefcase,
  CreditCard,
  FileText,
  GraduationCap,
  Languages,
  Lock,
  MapPinned,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";
import { BRAND } from "./brand";
import { ROUTES } from "../routes/routes";

export const HERO = {
  eyebrow: "Plateforme de mise en relation — Canada",
  title: "Votre projet Canada mérite",
  accent: "les bonnes rencontres.",
  lead: "Découvrez des personnes qui partagent votre ambition de construire un avenir au Canada. Présentez votre parcours, explorez les profils et créez des opportunités de mise en relation.",
  primaryCta: { label: "Découvrir les profils", to: ROUTES.profiles },
  secondaryCta: { label: "Créer mon compte", to: ROUTES.signup },
  image: {
    src: "/images/rela/hero-home.jpg",
    alt: "Deux personnes marchent et discutent sur une place de ville.",
  },
};

export const PHILOSOPHY = {
  id: "philosophie",
  eyebrow: "Le principe de la plateforme",
  title: "Une plateforme,",
  accent: "une même ambition.",
  paragraphs: [
    `Sur ${BRAND.name}, chaque membre possède un profil qui raconte son parcours : sa formation, ses compétences, ses langues et — surtout — son projet de vie au Canada.`,
    "La plateforme facilite la découverte de personnes qui partagent des ambitions similaires : mêmes provinces envisagées, mêmes étapes de projet, mêmes envies de construire un avenir de l'autre côté de l'Atlantique.",
    "Notre rôle s'arrête à la mise en relation : nous ne sommes ni une agence d'immigration ni un cabinet de recrutement, et aucun visa, emploi ou résultat migratoire n'est garanti.",
  ],
  signature: `${BRAND.name} — des ambitions qui se rencontrent.`,
  image: {
    src: "/images/rela/connection-section.jpg",
    alt: "Deux personnes marchent côte à côte dans une architecture contemporaine, à la lumière du soir.",
    caption: "Deux parcours, une même destination.",
  },
};

export const HORIZONS = {
  id: "parcours",
  eyebrow: "Découvrez les profils",
  title: "Chaque profil raconte",
  accent: "un parcours vers le Canada.",
  lead: `Sur ${BRAND.name}, un profil ne se résume pas à une photo. Il présente un parcours, des compétences et un projet — jamais vos coordonnées.`,
  blocks: [
    {
      icon: GraduationCap,
      index: "I",
      title: "Formation & niveau d'études",
      text: "Diplômes, domaines d'étude, établissements : chaque parcours académique est présenté avec clarté.",
      tags: ["Ingénierie", "Santé", "Droit", "Commerce", "Informatique"],
      area: "a",
    },
    {
      icon: Briefcase,
      index: "II",
      title: "Domaine professionnel",
      text: "Métiers, secteurs d'activité et années d'expérience : le concret d'un parcours.",
      tags: ["Cadre", "Entrepreneuriat", "Technique", "Services"],
      area: "b",
    },
    {
      icon: Languages,
      index: "III",
      title: "Français & anglais",
      text: "Niveau de maîtrise des deux langues, avec possibilité d'indiquer ses résultats linguistiques.",
      tags: ["IELTS", "TEF", "CELPIP"],
      area: "d",
    },
    {
      icon: MapPinned,
      index: "IV",
      title: "Projet Canada & province",
      text: "Destination envisagée, type de projet et avancement : l'ambition qui réunit les membres.",
      tags: ["Québec", "Ontario", "Manitoba", "Alberta"],
      area: "c",
      featured: true,
    },
    {
      icon: FileText,
      index: "V",
      title: "Présentation personnelle",
      text: "Quelques lignes pour raconter qui vous êtes et ce que vous recherchez.",
      tags: ["Centres d'intérêt", "Valeurs", "Attentes"],
      area: "e",
    },
  ],
};

export const HOW_IT_WORKS = {
  id: "fonctionnement",
  eyebrow: "Comment ça fonctionne ?",
  title: "Trois étapes,",
  accent: "un projet clair.",
  steps: [
    {
      number: "01",
      title: "Créez votre profil",
      text: "Renseignez votre parcours académique et professionnel, vos langues et votre projet de mobilité vers le Canada.",
    },
    {
      number: "02",
      title: "Découvrez les membres",
      text: "Consultez et recherchez des profils selon vos critères, likez ceux qui vous intéressent et ajoutez-les à vos favoris — gratuitement.",
    },
    {
      number: "03",
      title: "Demandez les coordonnées",
      text: "Si un profil vous intéresse, demandez ses coordonnées. Elles sont communiquées après paiement confirmé et consentement du membre.",
      price: {
        amount: "10 000 FCFA",
        note: "tarif prévu par demande de coordonnées",
      },
    },
  ],
  note: "Aucun abonnement. La consultation, la recherche, les likes et les favoris sont gratuits.",
};

export const PRIVACY = {
  id: "confidentialite",
  eyebrow: "Confidentialité & transparence",
  title: "Vos coordonnées",
  accent: "restent privées.",
  text: `Sur ${BRAND.name}, aucun profil public n'affiche de coordonnées. Leur communication intervient uniquement sur demande, après paiement confirmé et accord du membre.`,
  points: [
    {
      icon: Lock,
      title: "Privées par défaut",
      text: "Téléphone, e-mail et adresse ne sont jamais affichés sur les profils publics.",
    },
    {
      icon: CreditCard,
      title: "Communication encadrée",
      text: "Les coordonnées ne sont communiquées qu'après une demande et un paiement confirmés.",
    },
    {
      icon: UserRoundCheck,
      title: "Consentement du membre",
      text: "Seules les coordonnées que le membre a autorisées peuvent être transmises.",
    },
    {
      icon: ShieldCheck,
      title: "Mécanismes de gestion",
      text: "Chaque membre dispose de mécanismes pour gérer son consentement et ses informations.",
    },
  ],
  disclaimer:
    "Ces protections décrivent le fonctionnement prévu de la plateforme — certains mécanismes sont en cours de déploiement.",
  card: {
    name: "Profil membre",
    fields: [
      { label: "Âge", value: "32 ans" },
      { label: "Localisation", value: "Abidjan" },
      { label: "Projet Canada", value: "Québec" },
    ],
    contactTitle: "Coordonnées",
    contactRows: ["Téléphone", "E-mail", "Adresse"],
    unlockLabel: "Demander les coordonnées — 10 000 FCFA",
    note: "Visuel illustratif — aucune donnée réelle.",
  },
};

export const CTA = {
  eyebrow: `Rejoindre ${BRAND.name}`,
  title: "Et si votre avenir au Canada",
  accent: "commençait ici ?",
  text: "Créez votre compte, présentez votre parcours et découvrez des personnes qui partagent votre ambition.",
  button: { label: "Créer mon compte", to: ROUTES.signup },
  note: "Réservé aux personnes majeures.",
  image: {
    src: "/images/rela/closing-section.jpg",
    alt: "Deux personnes échangent autour d'un café, attablées face à face.",
  },
};
