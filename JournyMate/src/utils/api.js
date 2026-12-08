export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export function adminHeaders(adminKey) {
  return {
    'Content-Type': 'application/json',
    'x-admin-key': adminKey || '',
  };
}

export async function apiGet(path) {
  const res = await fetch(`${API_BASE}${path}`);
  return res.json().then((data) => ({ ok: res.ok, status: res.status, data }));
}

export async function apiPost(path, body, headers = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  });
  return res.json().then((data) => ({ ok: res.ok, status: res.status, data }));
}

export async function apiPatch(path, body, headers = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  return res.json().then((data) => ({ ok: res.ok, status: res.status, data }));
}

export async function apiDelete(path, headers = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', ...headers },
  });
  return res.json().then((data) => ({ ok: res.ok, status: res.status, data }));
}

/** Safe image src with fallback */
export function safeImage(src, seed = 'fallback') {
  if (!src || src.includes('public/images') || src.startsWith('public/')) {
    return '/images/gallery/Golden Triangle Heritage.jpg';
  }
  return src;
}
