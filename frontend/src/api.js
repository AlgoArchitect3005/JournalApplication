const BASE = '/journalApp';
const CREDS_KEY = 'journal_creds';

// Helper to extract string ID from MongoDB ObjectId object
export function getIdString(id) {
  if (typeof id === 'string') return id;
  if (id && typeof id === 'object') {
    return id.$oid || id.toString();
  }
  return '';
}

export function getCreds() {
  return localStorage.getItem(CREDS_KEY);
}

export function setCreds(username, password) {
  localStorage.setItem(CREDS_KEY, btoa(`${username}:${password}`));
}

export function clearCreds() {
  localStorage.removeItem(CREDS_KEY);
}

async function request(path, options = {}) {
  const creds = getCreds();
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(creds ? { Authorization: `Basic ${creds}` } : {}),
      ...(options.headers || {}),
    },
  });
  if (res.status === 401 || res.status === 403) {
    clearCreds();
    window.location.reload();
    throw new Error('Unauthorized');
  }
  if (res.status === 204 || res.status === 205) return null;
  const text = await res.text();
  if (!res.ok) throw new Error(text || `Request failed: ${res.status}`);
  return text ? JSON.parse(text) : null;
}

export const api = {
  // public
  register: (username, password) =>
    request('/public/create-user', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  // journal
  getEntries: () => request('/journal'),
  createEntry: (entry) =>
    request('/journal', { method: 'POST', body: JSON.stringify(entry) }),
  updateEntry: (id, entry) =>
    request(`/journal/id/${id}`, { method: 'PUT', body: JSON.stringify(entry) }),
  deleteEntry: (id) => request(`/journal/id/${id}`, { method: 'DELETE' }),

  // user
  getUser: () => request('/user'),
  getGreet: () => request('/user/greet'),
  updateUser: (user) =>
    request('/user', { method: 'PUT', body: JSON.stringify(user) }),
  deleteUser: () => request('/user', { method: 'DELETE' }),

  // weather
  getWeather: (city) => request(`/weather/${encodeURIComponent(city)}`),
};
