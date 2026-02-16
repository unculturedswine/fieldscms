const BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

export const api = {
  // Schemas
  getSchemas: () => request('/schemas'),
  getSchema: (type) => request(`/schemas/${type}`),
  setupSchemas: (types) => request('/schemas/setup', {
    method: 'POST',
    body: JSON.stringify({ types }),
  }),

  // Entries
  getEntries: (type) => request(`/entries/${type}`),
  getEntry: (type, slug) => request(`/entries/${type}/${slug}`),
  createEntry: (type, data) => request(`/entries/${type}`, {
    method: 'POST',
    body: JSON.stringify({ data }),
  }),
  updateEntry: (type, slug, data) => request(`/entries/${type}/${slug}`, {
    method: 'PUT',
    body: JSON.stringify({ data }),
  }),
  deleteEntry: (type, slug) => request(`/entries/${type}/${slug}`, {
    method: 'DELETE',
  }),
  duplicateEntry: (type, slug) => request(`/entries/${type}/${slug}/duplicate`, {
    method: 'POST',
  }),
  reorderEntries: (type, slugs) => request(`/entries/${type}/reorder`, {
    method: 'PUT',
    body: JSON.stringify({ slugs }),
  }),

  // Media
  getMedia: () => request('/media'),
  uploadMedia: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${BASE}/media/upload`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) throw new Error('Upload failed');
    return res.json();
  },
  deleteMedia: (filename) => request(`/media/${filename}`, { method: 'DELETE' }),
};
