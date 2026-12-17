const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

export const getItems = (params) => request(`/items?${new URLSearchParams(params)}`);
export const createItem = (payload) => request('/items', { method: 'POST', body: JSON.stringify(payload) });
export const updateItem = (id, payload) => request(`/items/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
export const deleteItem = (id) => request(`/items/${id}`, { method: 'DELETE' });
