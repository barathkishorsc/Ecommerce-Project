// src/context/AuthContext.jsx
//
// App-wide auth + cart state. Wrap your <App /> (or router) with
// <AuthProvider> once, then call useAuth() from any component.
//
// Token is kept in React state only (not localStorage) — it disappears on
// full page reload. See the note at the bottom for an optional persistence
// upgrade using sessionStorage.
//
// Cart count/items live here too (not in Products.jsx) so the header cart
// bubble can show the right count on every page, not just Products.

import { createContext, useContext, useState, useCallback } from "react";
import { authApi, cartApi } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [cart, setCart] = useState({ items: [] }); // NEW: shared cart state

  const login = useCallback(async ({ email, password }) => {
    const res = await authApi.login({ email, password });
    setUser(res.data);
    setToken(res.data.token);
    return res.data;
  }, []);

  const register = useCallback(async (payload) => {
    const res = await authApi.register(payload);
    setUser(res.data);
    setToken(res.data.token);
    return res.data;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setCart({ items: [] });
  }, []);

  // NEW: refreshCart pulls the latest cart from the backend.
  // Call this after login and after any add/update/remove so the header
  // bubble and cart page always reflect what's actually in the database.
  const refreshCart = useCallback(async (activeToken) => {
    const t = activeToken || token;
    if (!t) return;
    const res = await cartApi.get(t);
    setCart(res.data);
    return res.data;
  }, [token]);

  const cartCount = (cart?.items || []).reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    user,
    token,
    isAuthenticated: !!token,
    login,
    register,
    logout,
    cart,
    cartCount,
    refreshCart,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

// ── Optional: persistence across page reloads ──────────────────────────────
// If losing the session on refresh is annoying during development, swap the
// user/token useState lines above for this instead:
//
//   const [user, setUser] = useState(() => {
//     const saved = sessionStorage.getItem("bk_user");
//     return saved ? JSON.parse(saved) : null;
//   });
//   const [token, setToken] = useState(() => sessionStorage.getItem("bk_token"));
//
// ...and persist on change with a useEffect:
//
//   useEffect(() => {
//     if (token) {
//       sessionStorage.setItem("bk_token", token);
//       sessionStorage.setItem("bk_user", JSON.stringify(user));
//     } else {
//       sessionStorage.removeItem("bk_token");
//       sessionStorage.removeItem("bk_user");
//     }
//   }, [token, user]);
