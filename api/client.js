// src/api/client.js
//
// Minimal fetch wrapper for the Bk Super Mart backend.
// Centralizes the base URL, JSON headers, and auth token attachment
// so every page makes requests the same way.

const BASE_URL = "http://localhost:5000/api";

/**
 * Core request helper.
 * @param {string} path - e.g. "/auth/login"
 * @param {object} options - fetch options (method, body, etc.)
 * @param {string|null} token - JWT to send as Authorization header, if any
 */
async function request(path, { method = "GET", body, token } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    // Surface the backend's message field when present, so forms can show
    // the real validation error (e.g. "Invalid email or password").
    const message = (data && data.message) || `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return data;
}

export const api = {
  get: (path, token) => request(path, { method: "GET", token }),
  post: (path, body, token) => request(path, { method: "POST", body, token }),
  put: (path, body, token) => request(path, { method: "PUT", body, token }),
  delete: (path, token) => request(path, { method: "DELETE", token }),
};

export const authApi = {
  register: (payload) => api.post("/auth/register", payload),
  login: (payload) => api.post("/auth/login", payload),
  me: (token) => api.get("/auth/me", token),
};

// NEW: products — query params match the backend's ?category, ?sort, ?search
export const productsApi = {
  getAll: (params = {}) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v && v !== "All" && v !== "default")
    ).toString();
    return api.get(`/products${qs ? `?${qs}` : ""}`);
  },
  getById: (id) => api.get(`/products/${id}`),
};

// NEW: cart — all routes require a token (the backend identifies the cart by
// the logged-in user, so there's no userId param to pass manually)
export const cartApi = {
  get: (token) => api.get("/cart", token),
  add: (productId, quantity, token) => api.post("/cart", { productId, quantity }, token),
  updateQuantity: (productId, quantity, token) => api.put(`/cart/${productId}`, { quantity }, token),
  remove: (productId, token) => api.delete(`/cart/${productId}`, token),
  clear: (token) => api.delete("/cart", token),
};

// NEW: orders — checkout converts the current cart into an order
export const ordersApi = {
  create: (payload, token) => api.post("/orders", payload, token),
  getMine: (token) => api.get("/orders", token),
  getById: (id, token) => api.get(`/orders/${id}`, token),
};

// NEW: contact form
export const contactApi = {
  submit: (payload) => api.post("/contact", payload),
};
