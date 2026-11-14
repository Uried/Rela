import { STEP_ERRORS } from "../data/onboardingContent";
import { required } from "./validation";

export function computeAge(dateString) {
  if (!dateString) return null;
  const dob = new Date(dateString);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age -= 1;
  return age;
}

const req = (v) => (required(v) ? "" : STEP_ERRORS.required);

function validateIdentite(d) {
  const errors = {};
  const age = computeAge(d.birthDate);
  if (!d.birthDate) errors.birthDate = STEP_ERRORS.required;
  else if (age === null) errors.birthDate = STEP_ERRORS.dateInvalid;
  else if (age < 18) errors.birthDate = STEP_ERRORS.underage;
  errors.sexe = req(d.sexe);
  errors.nationalite = req(d.nationalite);
  errors.paysResidence = req(d.paysResidence);
  errors.ville = req(d.ville);
  return errors;
}

function validateSituation(d) {
  const errors = {};
  errors.situationMatrimoniale = req(d.situationMatrimoniale);
  errors.enfants = req(d.enfants);
  if (!required(d.situationDescription)) {
    errors.situationDescription = STEP_ERRORS.required;
  } else if (d.situationDescription.trim().length < 30) {
    errors.situationDescription = STEP_ERRORS.minLength(30);
  }
  if (!required(d.recherche)) errors.recherche = STEP_ERRORS.required;
  else if (d.recherche.trim().length < 30) {
    errors.recherche = STEP_ERRORS.minLength(30);
  }
  if (!required(d.vision)) errors.vision = STEP_ERRORS.required;
  else if (d.vision.trim().length < 30) {
    errors.vision = STEP_ERRORS.minLength(30);
  }
  return errors;
}

function validateParcours(d) {
  const errors = {};
  errors.niveauEtudes = req(d.niveauEtudes);
  errors.domaineFormation = req(d.domaineFormation);
  errors.situationPro = req(d.situationPro);
  errors.profession = req(d.profession);
  errors.domaineActivite = req(d.domaineActivite);
  if (
    d.diplomes.some(
      (e) => (e.intitule || e.etablissement || e.annee) && !e.intitule.trim(),
    )
  ) {
    errors.diplomes = "Indiquez l'intitulé de chaque diplôme ajouté.";
  }
  if (
    d.experiences.some(
      (e) => (e.poste || e.organisation || e.periode) && !e.poste.trim(),
    )
  ) {
    errors.experiences = "Indiquez le poste de chaque expérience ajoutée.";
  }
  return errors;
}

function validateMobilite(d) {
  const errors = {};
  const started = d.langues.filter((l) => l.langue || l.niveau);
  if (started.length === 0) {
    errors.langues = STEP_ERRORS.minLanguages;
  } else if (started.some((l) => !l.langue || !l.niveau)) {
    errors.langues = "Complétez la langue et le niveau de chaque ligne.";
  }
  errors.mobiliteType = req(d.mobiliteType);
  errors.mobiliteProgress = req(d.mobiliteProgress);
  return errors;
}

function validatePresentation(d) {
  const errors = {};
  errors.displayName = req(d.displayName);
  if (!required(d.presentation)) errors.presentation = STEP_ERRORS.required;
  else if (d.presentation.trim().length < 60) {
    errors.presentation = STEP_ERRORS.minLength(60);
  }
  if (d.interets.length === 0) errors.interets = STEP_ERRORS.minInterests;
  errors.relationType = req(d.relationType);
  return errors;
}

const VALIDATORS = [
  validateIdentite,
  validateSituation,
  validateParcours,
  validateMobilite,
  validatePresentation,
  () => ({}),
];

export function validateStep(stepIndex, data) {
  const raw = VALIDATORS[stepIndex](data);
  return Object.fromEntries(Object.entries(raw).filter(([, v]) => v));
}
