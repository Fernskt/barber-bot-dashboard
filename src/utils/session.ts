const SESSION_KEY = 'barber-bot-admin-session';

export function isFakeSessionEnabled() {
  return localStorage.getItem(SESSION_KEY) === 'true';
}

export function enableFakeSession() {
  localStorage.setItem(SESSION_KEY, 'true');
}

export function clearFakeSession() {
  localStorage.removeItem(SESSION_KEY);
}
