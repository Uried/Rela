// Session simulée côté navigateur — sera remplacée par la vraie
// authentification serveur (PHP + sessions/JWT) lors du raccordement.

const SESSION_KEY = "rela.session.v1";

export function getSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(user) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch {
    // Stockage indisponible — la session reste en mémoire.
  }
}

export function clearSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Stockage indisponible.
  }
}
