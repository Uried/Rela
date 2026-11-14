import {
  Briefcase,
  CreditCard,
  Eye,
  GraduationCap,
  HeartHandshake,
  Languages,
  MapPin,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";

export const HERO = {
  eyebrow: "Plateforme de mise en relation",
  title: "Certaines rencontres peuvent",
  accent: "changer une vie.",
  lead: "Découvrez des personnes qui partagent votre envie de construire une véritable vie à deux.",
  primaryCta: { label: "Créer mon profil", to: "/inscription" },
  secondaryCta: { label: "Découvrir Rela", to: "/#philosophie" },
  image: {
    src: "/images/rela/hero-home.jpg",
    alt: "Un couple marche et discute sur une place de ville.",
  },
};

export const PHILOSOPHY = {
  id: "philosophie",
  eyebrow: "Notre philosophie",
  title: "Une rencontre commence",
  accent: "par une intention.",
  paragraphs: [
    "La plupart des plateformes sont faites pour faire durer l'attente. Rela est née d'une conviction inverse : quand deux personnes savent ce qu'elles veulent, la rencontre n'a pas besoin d'être compliquée.",
    "Ici, on ne collectionne pas les conversations. On cherche un conjoint de fait — quelqu'un avec qui partager un foyer, des projets, un quotidien. Parfois dans la même ville, parfois à des milliers de kilomètres.",
    "Chaque profil raconte un parcours et un projet de vie. À vous de choisir celui qui ressemble à l'histoire que vous voulez écrire.",
  ],
  signature: "Rela — pour les rencontres qui construisent.",
  image: {
    src: "/images/rela/connection-section.jpg",
    alt: "Un couple marche côte à côte dans une architecture contemporaine, à la lumière du soir.",
    caption: "Deux parcours, une même intention.",
  },
};

export const HORIZONS = {
  id: "parcours",
  eyebrow: "Des parcours, des horizons",
  title: "Chaque profil raconte",
  accent: "un chemin singulier.",
  lead: "Sur Rela, un profil ne se résume pas à une photo. Il dessine un parcours de vie et le projet qui le prolonge.",
  blocks: [
    {
      icon: GraduationCap,
      index: "I",
      title: "Parcours académiques",
      text: "Formations, diplômes, domaines d'étude : chaque parcours est présenté avec clarté.",
      tags: ["Ingénierie", "Santé", "Droit", "Commerce", "Arts"],
      area: "a",
    },
    {
      icon: Briefcase,
      index: "II",
      title: "Expériences professionnelles",
      text: "Métiers, secteurs, années d'expérience : le concret d'un parcours.",
      tags: ["Entrepreneuriat", "Cadre", "Artisanat"],
      area: "b",
    },
    {
      icon: Languages,
      index: "III",
      title: "Compétences & langues",
      text: "Les langues parlées ouvrent des horizons — et des conversations.",
      tags: ["Français", "Anglais", "Espagnol"],
      area: "d",
    },
    {
      icon: HeartHandshake,
      index: "IV",
      title: "Projets de vie",
      text: "Union civile, foyer partagé, famille : l'intention qui réunit les membres de Rela.",
      tags: ["Conjoint de fait", "Vie commune"],
      area: "c",
      featured: true,
    },
    {
      icon: MapPin,
      index: "V",
      title: "Pays & horizons",
      text: "Construire ici ou là-bas : chacun indique les destinations qu'il envisage.",
      tags: ["France", "Canada", "Belgique", "Côte d'Ivoire", "Sénégal"],
      area: "e",
    },
  ],
};

export const HOW_IT_WORKS = {
  id: "fonctionnement",
  eyebrow: "Comment fonctionne Rela ?",
  title: "Trois étapes,",
  accent: "une intention claire.",
  steps: [
    {
      number: "01",
      title: "Créez votre profil",
      text: "Présentez votre parcours, votre situation et votre projet de vie. Un profil sincère attire des intentions sincères.",
    },
    {
      number: "02",
      title: "Découvrez des personnes",
      text: "Parcourez des profils détaillés de personnes majeures qui partagent votre vision d'une vie commune, ici ou à l'international.",
    },
    {
      number: "03",
      title: "Débloquez les coordonnées",
      text: "Quand un profil vous touche, débloquez ses coordonnées pour poursuivre la conversation en direct.",
      price: {
        amount: "10 000 FCFA",
        note: "par contact débloqué",
      },
    },
  ],
  note: "Aucun abonnement. Vous ne payez que lorsque vous choisissez de débloquer un contact.",
};

export const PRIVACY = {
  id: "confidentialite",
  eyebrow: "Confidentialité & transparence",
  title: "Ce qui vous appartient",
  accent: "reste protégé.",
  text: "Sur Rela, aucun profil n'affiche de coordonnées publiques. La confiance se construit d'abord par la conversation.",
  points: [
    {
      icon: Eye,
      title: "Aucune coordonnée publique",
      text: "Téléphone, e-mail et adresse n'apparaissent jamais sur un profil.",
    },
    {
      icon: CreditCard,
      title: "Déblocage après paiement validé",
      text: "Les coordonnées d'un membre deviennent accessibles uniquement après un déblocage confirmé.",
    },
    {
      icon: UserRoundCheck,
      title: "Consentement explicite",
      text: "Chaque membre accepte que ses coordonnées puissent être communiquées dans ce cadre.",
    },
    {
      icon: ShieldCheck,
      title: "Données protégées",
      text: "Vos données personnelles sont traitées et protégées conformément aux règles applicables.",
    },
  ],
  card: {
    name: "Profil Rela",
    fields: [
      { label: "Âge", value: "32 ans" },
      { label: "Localisation", value: "Abidjan → Paris" },
      { label: "Projet", value: "Vie commune" },
    ],
    contactTitle: "Coordonnées",
    contactRows: ["Téléphone", "E-mail", "Adresse"],
    unlockLabel: "Débloquer ce contact — 10 000 FCFA",
    note: "Visuel illustratif — aucune donnée réelle.",
  },
};

export const CTA = {
  eyebrow: "Rejoindre Rela",
  title: "Et si votre prochaine rencontre",
  accent: "commençait ici ?",
  text: "Créez votre profil et découvrez des personnes qui, comme vous, veulent construire une vie commune.",
  button: { label: "Créer mon profil", to: "/inscription" },
  note: "Réservé aux personnes majeures.",
  image: {
    src: "/images/rela/closing-section.jpg",
    alt: "Un couple échange autour d'un café, attablé face à face.",
  },
};

