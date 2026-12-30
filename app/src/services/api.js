function resolveApiBaseUrl() {
  if (import.meta.env.VITE_API_BASE_URL) {
    return import.meta.env.VITE_API_BASE_URL.replace(/\/$/, '');
  }
  return 'http://127.0.0.1:8000/api';
}

export const API_BASE_URL = resolveApiBaseUrl();

export async function apiRequest(path, options = {}) {
  const url = `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const firstValidationErr = data?.errors
      ? Object.values(data.errors).flat()[0]
      : null;
    throw new Error(firstValidationErr || data?.message || `HTTP ${res.status}`);
  }
  return data;
}
