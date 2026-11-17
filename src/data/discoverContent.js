export const DISCOVER = {
  eyebrow: "Découverte",
  title: "Des profils qui partagent",
  accent: "votre projet Canada.",
  lead: "Parcourez les membres de la plateforme, filtrez selon vos critères et trouvez des personnes dont les ambitions ressemblent aux vôtres.",
  searchPlaceholder: "Rechercher par ville ou pays…",
  filtersTitle: "Filtres",
  apply: "Appliquer les filtres",
  reset: "Réinitialiser",
  results: (n) =>
    n === 0
      ? "Aucun profil ne correspond à vos critères."
      : `${n} profil${n > 1 ? "s" : ""} correspond${n > 1 ? "ent" : ""} à vos critères.`,
  filtersToggle: "Filtrer les profils",
  more: "Voir plus de profils",
  fields: {
    ageMin: "Âge min.",
    ageMax: "Âge max.",
    sexe: "Sexe",
    domaine: "Domaine professionnel",
    etudes: "Niveau d'études",
    avancement: "Avancement du projet",
  },
  card: {
    fr: "FR",
    en: "EN",
  },
  likeLabel: "Liker ce profil",
  unlikeLabel: "Retirer le like",
  favLabel: "Ajouter aux favoris",
  unfavLabel: "Retirer des favoris",
};

export const PROFILE_DETAIL = {
  back: "Retour à la découverte",
  notFoundTitle: "Profil introuvable",
  notFoundText:
    "Ce membre n'existe pas dans les données de démonstration, ou le lien est incorrect.",
  notFoundCta: "Retourner à la découverte",
  sections: {
    presentation: "Présentation",
    general: "Informations générales",
    formation: "Formation",
    professionnel: "Parcours professionnel",
    langues: "Langues",
    projet: "Projet Canada",
  },
  labels: {
    age: "Âge",
    sexe: "Sexe",
    residence: "Résidence",
    situation: "Situation",
    niveau: "Niveau d'études",
    domaineFormation: "Domaine de formation",
    diplomes: "Diplômes",
    domainePro: "Domaine professionnel",
    experiences: "Expériences",
    francais: "Français",
    anglais: "Anglais",
    tests: "Résultats linguistiques",
    province: "Province envisagée",
    avancement: "Avancement",
    crs: "Score CRS",
    crsNote: "déclaré par le membre, non vérifié",
    relation: "Mise en relation recherchée",
  },
  askContact: "Demander les coordonnées",
};
