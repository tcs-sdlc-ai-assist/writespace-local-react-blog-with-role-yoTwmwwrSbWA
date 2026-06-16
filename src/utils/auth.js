const SESSION_KEY = 'writespace_session';

/**
 * Reads the current session from localStorage.
 * @returns {{ userId: string, username: string, displayName: string, role: string } | null}
 *   The parsed session object, or null if no valid session exists.
 */
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Persists a session object to localStorage.
 * @param {{ userId: string, username: string, displayName: string, role: string }} session
 *   The session object to store.
 */
export function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

/**
 * Removes the current session from localStorage.
 */
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
