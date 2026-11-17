// Accès au brouillon de profil local (sessionStorage) — même source que
// le wizard /creer-profil. Le backend remplacera ce stockage.

const DRAFT_KEY = "rela.profileDraft.v2";

const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";

export function loadProfileData() {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.data ?? null;
  } catch {
    return null;
  }
}

export function patchProfileData(patch) {
  const current = loadProfileData() ?? {};
  const next = { ...current, ...patch };
  try {
    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ ...(JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "{}")), data: next }),
    );
  } catch {
    // Stockage indisponible — les changements restent en mémoire.
  }
  return next;
}

const COMPLETENESS_CHECKS = [
  "pseudo",
  "birthDate",
  "sexe",
  "paysResidence",
  "ville",
  "situationMatrimoniale",
  "niveauEtudes",
  "domaineFormation",
  "domaineProfessionnel",
  "niveauFrancais",
  "niveauAnglais",
  "province",
  "avancement",
  "presentation",
];

export function profileCompleteness(data) {
  if (!data) return 0;
  let done = COMPLETENESS_CHECKS.filter((k) => has(data[k])).length;
  if (Array.isArray(data.diplomes) && data.diplomes.some((d) => has(d?.intitule))) done += 1;
  if (Array.isArray(data.experiences) && data.experiences.some((e) => has(e?.poste))) done += 1;
  if (Array.isArray(data.relationTypes) && data.relationTypes.length > 0) done += 1;
  return Math.round((done / (COMPLETENESS_CHECKS.length + 3)) * 100);
}
