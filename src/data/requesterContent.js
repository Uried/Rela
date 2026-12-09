import { Compass, Handshake } from "lucide-react";
import { BRAND } from "./brand";

export const REQUESTER_TYPES = [
  {
    id: "principal",
    title: "Requérant principal",
    icon: Compass,
    description:
      "Vous portez un projet d'immigration au Canada et souhaitez rencontrer des personnes susceptibles de contribuer positivement à votre projet de vie ou à votre parcours.",
    criteria: [
      "Vous menez votre propre démarche Canada",
      "Vous recherchez un profil complémentaire au vôtre",
      "Votre projet et votre avancement sont au centre de votre fiche",
    ],
  },
  {
    id: "secondaire",
    title: "Requérant secondaire",
    icon: Handshake,
    description:
      "Vous souhaitez rejoindre une personne ayant un projet Canada, ou apporter un profil complémentaire — compétences, expérience ou ressources — à une démarche commune.",
    criteria: [
      "Vous apportez compétences, expérience ou projet propre",
      "Vous souhaitez vous associer à une démarche existante",
      "Votre profil reste complet et valorisé à part entière",
    ],
  },
];

export const REQUESTER_LABELS = {
  principal: "Requérant principal",
  secondaire: "Requérant secondaire",
};

export const REQUESTER_TEXT = {
  stepTitle: "Votre type de profil",
  stepSub:
    "Choisissez la posture qui correspond à votre démarche. Ce choix est visible sur votre profil et modifiable plus tard dans vos paramètres.",
  requiredError: "Sélectionnez votre type de profil pour continuer.",
  disclaimer:
    "Ce choix décrit votre démarche sur la plateforme. Il ne garantit ni visa, ni résidence permanente, ni admissibilité à un programme d'immigration.",
  changeNote:
    "Le changement de type est appliqué à votre profil local. Des règles de vérification pourront s'appliquer côté serveur lors de l'intégration backend.",
};

export const INTEREST_OPTIONS = [
  "Lecture",
  "Sport",
  "Voyages",
  "Cuisine",
  "Musique",
  "Cinéma",
  "Bénévolat",
  "Entrepreneuriat",
  "Technologie",
  "Nature & plein air",
  "Arts & culture",
  "Famille",
];

export const SKILL_OPTIONS = [
  "Gestion de projet",
  "Soins de santé",
  "Enseignement",
  "Informatique / développement",
  "Comptabilité & finance",
  "Ingénierie",
  "Commerce & vente",
  "Logistique",
  "Agriculture & agroalimentaire",
  "Bâtiment & travaux",
  "Communication",
  "Langues & traduction",
];

export const CRS_INFO = {
  title: "Score CRS (Entrée express)",
  statusLabel: "Statut : score déclaré, non vérifié",
  fieldLabel: "Votre score CRS, si vous le connaissez",
  warning: `Cette information est déclarative et indicative : elle dépend des informations saisies par le membre et ne constitue pas un avis en immigration. ${BRAND.name} ne calcule ni ne certifie aucun score officiel.`,
};
