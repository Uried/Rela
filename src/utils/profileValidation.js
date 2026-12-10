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

function validateGenerales(d) {
  const errors = {};
  errors.pseudo = req(d.pseudo);
  const age = computeAge(d.birthDate);
  if (!d.birthDate) errors.birthDate = STEP_ERRORS.required;
  else if (age === null) errors.birthDate = STEP_ERRORS.dateInvalid;
  else if (age < 18) errors.birthDate = STEP_ERRORS.underage;
  errors.sexe = req(d.sexe);
  errors.paysResidence = req(d.paysResidence);
  errors.ville = req(d.ville);
  errors.situationMatrimoniale = req(d.situationMatrimoniale);
  errors.typeRequerant = req(d.typeRequerant);
  return errors;
}

function validateFormation(d) {
  const errors = {};
  errors.niveauEtudes = req(d.niveauEtudes);
  errors.domaineFormation = req(d.domaineFormation);
  if (
    (d.diplomes ?? []).some(
      (e) => (e.intitule || e.etablissement || e.annee) && !e.intitule.trim(),
    )
  ) {
    errors.diplomes = "Indiquez l'intitulé de chaque diplôme ajouté.";
  }
  return errors;
}

function validateProfessionnel(d) {
  const errors = {};
  errors.domaineProfessionnel = req(d.domaineProfessionnel);
  if (
    (d.experiences ?? []).some(
      (e) => (e.poste || e.organisation || e.periode) && !e.poste.trim(),
    )
  ) {
    errors.experiences = "Indiquez le poste de chaque expérience ajoutée.";
  }
  return errors;
}

function validateLangues(d) {
  const errors = {};
  errors.niveauFrancais = req(d.niveauFrancais);
  errors.niveauAnglais = req(d.niveauAnglais);
  return errors;
}

function validateProjet(d) {
  const errors = {};
  errors.province = req(d.province);
  errors.avancement = req(d.avancement);
  if (required(d.crs)) {
    const n = Number(d.crs);
    if (!Number.isFinite(n) || n < 0 || n > 1200) {
      errors.crs = STEP_ERRORS.crs;
    }
  }
  return errors;
}

function validatePresentation(d) {
  const errors = {};
  if (!required(d.presentation)) errors.presentation = STEP_ERRORS.required;
  else if (d.presentation.trim().length < 40) {
    errors.presentation = STEP_ERRORS.minLength(40);
  }
  if (!Array.isArray(d.relationTypes) || d.relationTypes.length === 0) {
    errors.relationTypes = STEP_ERRORS.minRelations;
  }
  return errors;
}

const VALIDATORS = [
  validateGenerales,
  validateFormation,
  validateProfessionnel,
  validateLangues,
  validateProjet,
  validatePresentation,
  () => ({}),
];

export function firstIncompleteStep(data) {
  if (!data) return 0;
  const index = VALIDATORS.findIndex((_, i) => Object.keys(validateStep(i, data)).length > 0);
  return index === -1 ? null : index;
}

export function profileEntryStep(data) {
  return firstIncompleteStep(data) ?? (data?.finalizedAt ? null : VALIDATORS.length - 1);
}

export function validateStep(stepIndex, data) {
  const raw = VALIDATORS[stepIndex](data);
  return Object.fromEntries(Object.entries(raw).filter(([, v]) => v));
}
