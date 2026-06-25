import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { productsApi, cartApi } from "../api/client";
import { useAuth } from "../context/AuthContext";

// ── Design tokens ───────────────────────────────────────────────────────────
const C = {
  primary: "#2c3e50",
  accent: "#e74c3c",
  blue: "#3498db",
  lightBg: "#f8f9fa",
  white: "#ffffff",
  textDark: "#2c3e50",
  textLight: "#7f8c8d",
  border: "#ecf0f1",
  green: "#27ae60",
};

const CATEGORIES = ["All", "Electronics", "Fashion", "Home & Living", "Sports"];
const SORT_OPTIONS = [
  { value: "default",    label: "Featured" },
  { value: "price-asc",  label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating",     label: "Top Rated" },
];

// ── Star renderer ────────────────────────────────────────────────────────────
function Stars({ count }) {
  return (
    <div style={{ color: C.accent, fontSize: "0.9rem", marginBottom: "0.25rem" }}>
      {"★".repeat(count)}{"☆".repeat(5 - count)}
    </div>
  );
}

// ── Product Card ─────────────────────────────────────────────────────────────
// NOTE: product._id (Mongo ObjectId string) is used as the identity key now,
// not product.id (the old hardcoded numeric id).
function ProductCard({ product, onAddToCart, addedId, addingId }) {
  const [hovered, setHovered] = useState(false);
  const added = addedId === product._id;
  const adding = addingId === product._id;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: C.white,
        borderRadius: 10,
        overflow: "hidden",
        boxShadow: hovered
          ? "0 12px 28px rgba(0,0,0,0.14)"
          : "0 2px 8px rgba(0,0,0,0.08)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Image area */}
      <div
        style={{
          width: "100%",
          height: 200,
          background: "linear-gradient(135deg, #f8f9fa 0%, #ecf0f1 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "4.5rem",
          position: "relative",
        }}
      >
        {product.badge && (
          <div
            style={{
              position: "absolute",
              top: "0.75rem",
              left: "0.75rem",
              background: product.badge === "NEW"
                ? "linear-gradient(135deg, #27ae60, #2ecc71)"
                : "linear-gradient(135deg, #e74c3c, #c0392b)",
              color: C.white,
              padding: "0.3rem 0.75rem",
              borderRadius: 20,
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.5px",
            }}
          >
            {product.badge}
          </div>
        )}
        {product.icon}
      </div>

      {/* Details */}
      <div style={{ padding: "1.25rem 1.5rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.35rem", flexGrow: 1 }}>
        <div style={{ color: C.blue, fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>
          {product.category}
        </div>
        <div style={{ fontWeight: 600, color: C.textDark, fontSize: "1rem", lineHeight: 1.3 }}>
          {product.name}
        </div>
        <Stars count={product.stars} />
        <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", marginTop: "0.25rem" }}>
          <span style={{ color: C.accent, fontWeight: 700, fontSize: "1.2rem" }}>${product.price}</span>
          {product.oldPrice && (
            <span style={{ color: C.textLight, fontSize: "0.88rem", textDecoration: "line-through" }}>
              ${product.oldPrice}
            </span>
          )}
          {product.oldPrice && (
            <span style={{ color: C.green, fontSize: "0.78rem", fontWeight: 700 }}>
              {Math.round((1 - product.price / product.oldPrice) * 100)}% off
            </span>
          )}
        </div>

        <button
          onClick={() => onAddToCart(product._id)}
          disabled={adding}
          style={{
            marginTop: "0.75rem",
            padding: "0.65rem 1rem",
            borderRadius: 7,
            border: "none",
            background: added ? C.green : C.blue,
            color: C.white,
            fontWeight: 600,
            fontSize: "0.9rem",
            cursor: adding ? "not-allowed" : "pointer",
            opacity: adding ? 0.7 : 1,
            transition: "all 0.25s ease",
            transform: added ? "scale(0.97)" : "scale(1)",
          }}
        >
          {added ? "✓ Added!" : adding ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────
export default function Products() {
  const navigate = useNavigate();
  const { isAuthenticated, token, cartCount, refreshCart } = useAuth();

  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [lastAdded, setLastAdded] = useState(null);
  const [addingId, setAddingId] = useState(null);
  const [showCartToast, setShowCartToast] = useState(false);
  const [cartError, setCartError] = useState("");

  // Fetch products whenever category or sort changes — the backend does the
  // filtering/sorting (?category=, ?sort=), so we always show fresh results.
  const loadProducts = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const res = await productsApi.getAll({ category: activeCategory, sort: sortBy });
      setProducts(res.data);
    } catch (err) {
      setLoadError(err.message || "Could not load products. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [activeCategory, sortBy]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Keep the header cart bubble in sync on first load, if already logged in.
  useEffect(() => {
    if (isAuthenticated) refreshCart(token);
  }, [isAuthenticated, token, refreshCart]);

  const handleAddToCart = async (productId) => {
    setCartError("");

    if (!isAuthenticated) {
      // No fake local-only cart anymore — the cart lives on the backend per
      // user, so we need a real login before anything can be added.
      navigate("/login");
      return;
    }

    setAddingId(productId);
    try {
      await cartApi.add(productId, 1, token);
      await refreshCart(token);
      setLastAdded(productId);
      setShowCartToast(true);
      setTimeout(() => {
        setLastAdded(null);
        setShowCartToast(false);
      }, 1500);
    } catch (err) {
      setCartError(err.message || "Could not add item to cart");
    } finally {
      setAddingId(null);
    }
  };

  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif", backgroundColor: C.lightBg, color: C.textDark, lineHeight: 1.6, margin: 0, padding: 0 }}>

      {/* ── Header ── */}
      <header style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}`, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "1.5rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Link to="/" style={{ fontSize: "1.5rem", fontWeight: 700, color: C.primary, textDecoration: "none", letterSpacing: "-0.5px" }}>
            Bk <span style={{ color: C.accent }}>Super Mart</span>
          </Link>
          <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            <Link to="/about"    style={{ textDecoration: "none", color: C.textDark, fontSize: "0.95rem", fontWeight: 500 }}>About Us</Link>
            <Link to="/contact"  style={{ textDecoration: "none", color: C.textDark, fontSize: "0.95rem", fontWeight: 500 }}>Contact Us</Link>
            {!isAuthenticated && (
              <>
                <Link to="/login"    style={{ textDecoration: "none", color: C.textDark, fontSize: "0.95rem", fontWeight: 500 }}>Login</Link>
                <Link to="/register" style={{ textDecoration: "none", color: C.textDark, fontSize: "0.95rem", fontWeight: 500 }}>Register</Link>
              </>
            )}
            {/* Cart bubble — now backed by real cart count from the backend */}
            <div style={{ position: "relative", cursor: "pointer" }}>
              <div style={{ width: 36, height: 36, background: C.accent, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: C.white, fontSize: "1rem" }}>
                🛒
              </div>
              {cartCount > 0 && (
                <div style={{
                  position: "absolute", top: -6, right: -6,
                  width: 20, height: 20,
                  background: C.primary,
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: C.white, fontSize: "0.7rem", fontWeight: 700,
                  border: `2px solid ${C.white}`,
                }}>
                  {cartCount}
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* ── Page Hero ── */}
      <section style={{ background: "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)", color: C.white, padding: "3rem 2rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, marginBottom: "1rem", letterSpacing: "-1px" }}>
          All Products
        </h1>
        <p style={{ fontSize: "1.1rem", opacity: 0.85 }}>
          Browse our full collection of products
        </p>
      </section>

      {/* ── Toast notifications ── */}
      <div style={{
        position: "fixed", bottom: "2rem", right: "2rem", zIndex: 999,
        background: C.green, color: C.white,
        padding: "1rem 1.5rem", borderRadius: 8,
        boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
        fontWeight: 600, fontSize: "0.95rem",
        transform: showCartToast ? "translateY(0)" : "translateY(120px)",
        opacity: showCartToast ? 1 : 0,
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
        pointerEvents: "none",
      }}>
        ✓ Item added to cart!
      </div>

      {cartError && (
        <div style={{
          position: "fixed", bottom: "2rem", right: "2rem", zIndex: 999,
          background: C.accent, color: C.white,
          padding: "1rem 1.5rem", borderRadius: 8,
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
          fontWeight: 600, fontSize: "0.95rem", maxWidth: 320,
        }}>
          {cartError}
        </div>
      )}

      {/* ── Main ── */}
      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "2rem" }}>

        {/* Toolbar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem" }}>

          {/* Category filters */}
          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "0.5rem 1.25rem",
                    borderRadius: 20,
                    border: `2px solid ${active ? C.accent : C.border}`,
                    background: active ? C.accent : C.white,
                    color: active ? C.white : C.textDark,
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Right: result count + sort */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ color: C.textLight, fontSize: "0.9rem" }}>
              {loading ? "Loading..." : `${products.length} products`}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: 7,
                border: `1.5px solid ${C.border}`,
                background: C.white,
                color: C.textDark,
                fontSize: "0.9rem",
                fontWeight: 500,
                cursor: "pointer",
                outline: "none",
              }}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div style={{ textAlign: "center", padding: "5rem 2rem", color: C.textLight }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>⏳</div>
            <p style={{ fontSize: "1.1rem" }}>Loading products...</p>
          </div>
        )}

        {/* Error state — most likely cause is the backend not running */}
        {!loading && loadError && (
          <div style={{ textAlign: "center", padding: "5rem 2rem", color: C.accent }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>⚠️</div>
            <p style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>{loadError}</p>
            <button
              onClick={loadProducts}
              style={{ marginTop: "1rem", padding: "0.6rem 1.5rem", borderRadius: 7, border: "none", background: C.blue, color: C.white, fontWeight: 600, cursor: "pointer" }}
            >
              Try Again
            </button>
          </div>
        )}

        {/* Grid */}
        {!loading && !loadError && (
          products.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.75rem", marginBottom: "3rem" }}>
              {products.map((p) => (
                <ProductCard
                  key={p._id}
                  product={p}
                  onAddToCart={handleAddToCart}
                  addedId={lastAdded}
                  addingId={addingId}
                />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "5rem 2rem", color: C.textLight }}>
              <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🔍</div>
              <p style={{ fontSize: "1.1rem" }}>No products found in this category.</p>
            </div>
          )
        )}
      </main>

      {/* ── Footer ── */}
      <footer style={{ background: C.primary, color: C.white, padding: "2rem", textAlign: "center" }}>
        <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>&copy; 2026 Bk Group. All rights reserved.</p>
      </footer>

      <style>{`
        button:hover { opacity: 0.9; }
        select:focus { border-color: #3498db !important; box-shadow: 0 0 0 3px rgba(52,152,219,0.1); }
        @media (max-width: 600px) {
          nav { gap: 1rem !important; flex-wrap: wrap; }
        }
      `}</style>
    </div>
  );
}
