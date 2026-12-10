// Accès au brouillon de profil local (sessionStorage) — même source que
// le wizard /creer-profil. Le backend remplacera ce stockage.

const DRAFT_KEY = "rela.profileDraft.v2";
const listeners = new Set();
let revision = 0;
let memoryDraft = null;

export const profileSnapshot = () => revision;
export function subscribeProfile(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function saveProfileDraft(data, step) {
  memoryDraft = { data, step };
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(memoryDraft));
  } catch {}
  revision += 1;
  listeners.forEach((listener) => listener());
}

export function loadProfileDraft() {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : memoryDraft;
  } catch {
    return memoryDraft;
  }
}

const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";

export function loadProfileData() {
  try {
    return loadProfileDraft()?.data ?? null;
  } catch {
    return null;
  }
}

export function patchProfileData(patch) {
  const current = loadProfileData() ?? {};
  const next = { ...current, ...patch };
  try {
    saveProfileDraft(next, loadProfileDraft()?.step ?? 0);
  } catch {
    // Stockage indisponible — les changements restent en mémoire.
  }
  return next;
}

const COMPLETENESS_FIELDS = [
  { key: "pseudo", label: "Pseudo" },
  { key: "birthDate", label: "Date de naissance" },
  { key: "sexe", label: "Sexe" },
  { key: "paysResidence", label: "Pays de résidence" },
  { key: "ville", label: "Ville" },
  { key: "situationMatrimoniale", label: "Situation matrimoniale" },
  { key: "typeRequerant", label: "Type de profil" },
  { key: "niveauEtudes", label: "Niveau d'études" },
  { key: "domaineFormation", label: "Domaine de formation" },
  { key: "domaineProfessionnel", label: "Domaine professionnel" },
  { key: "niveauFrancais", label: "Niveau de français" },
  { key: "niveauAnglais", label: "Niveau d'anglais" },
  { key: "province", label: "Province envisagée" },
  { key: "avancement", label: "Avancement du projet" },
  { key: "presentation", label: "Présentation personnelle" },
];

const COMPLETENESS_GROUPS = [
  {
    label: "Un diplôme",
    check: (d) =>
      Array.isArray(d.diplomes) && d.diplomes.some((x) => has(x?.intitule)),
  },
  {
    label: "Une expérience professionnelle",
    check: (d) =>
      Array.isArray(d.experiences) && d.experiences.some((x) => has(x?.poste)),
  },
  {
    label: "Type de mise en relation recherché",
    check: (d) => Array.isArray(d.relationTypes) && d.relationTypes.length > 0,
  },
  {
    label: "Centres d'intérêt",
    check: (d) =>
      Array.isArray(d.centresInteret) && d.centresInteret.length > 0,
  },
  {
    label: "Compétences clés",
    check: (d) => Array.isArray(d.competences) && d.competences.length > 0,
  },
  {
    label: "Objectifs",
    check: (d) => has(d.objectifs),
  },
];

export function profileCompletenessDetail(data) {
  if (!data) return { pct: 0, missing: COMPLETENESS_FIELDS.map((f) => f.label) };
  const missing = COMPLETENESS_FIELDS.filter((f) => !has(data[f.key])).map(
    (f) => f.label,
  );
  const missingGroups = COMPLETENESS_GROUPS.filter((g) => !g.check(data)).map(
    (g) => g.label,
  );
  const total = COMPLETENESS_FIELDS.length + COMPLETENESS_GROUPS.length;
  const done = total - missing.length - missingGroups.length;
  return {
    pct: Math.round((done / total) * 100),
    missing: [...missing, ...missingGroups],
  };
}

export function profileCompleteness(data) {
  return profileCompletenessDetail(data).pct;
}
