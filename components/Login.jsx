import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {  
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [serverError, setServerError] = useState(""); // NEW: real backend error message
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateForm = () => {
    let valid = true;
    if (!emailRegex.test(email)) { setEmailError(true); valid = false; }
    if (password.length < 6) { setPasswordError(true); valid = false; }
    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailError(false);
    setPasswordError(false);
    setServerError("");
    if (!validateForm()) return;

    setLoading(true);
    try {
      await login({ email, password }); // calls POST /api/auth/login, stores JWT in context
      setSuccess(true);
      setTimeout(() => navigate("/"), 1200);
    } catch (err) {
      // err.message comes straight from the backend, e.g. "Invalid email or password"
      setServerError(err.message);
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    alert(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login coming soon!`);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif", background: "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)", color: "#2c3e50", lineHeight: 1.6 }}>

      {/* Header */}
      <header style={{ backgroundColor: "#fff", borderBottom: "1px solid #ecf0f1", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "1.5rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Link to="/" style={{ fontSize: "1.5rem", fontWeight: 700, color: "#2c3e50", textDecoration: "none", letterSpacing: "-0.5px" }}>
            Bk <span style={{ color: "#e74c3c" }}>Super Mart</span>
          </Link>
          <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            <Link to="/about" style={{ textDecoration: "none", color: "#2c3e50", fontSize: "0.95rem", fontWeight: 500 }}>About</Link>
            <Link to="/contact" style={{ textDecoration: "none", color: "#2c3e50", fontSize: "0.95rem", fontWeight: 500 }}>Contact</Link>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "3rem 2rem" }}>
        <div style={{ width: "100%", maxWidth: 450 }}>
          <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 10px 40px rgba(0,0,0,0.2)", padding: "3rem", animation: "slideUp 0.5s ease-out" }}>

            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <h1 style={{ fontSize: "2rem", color: "#2c3e50", marginBottom: "1rem", fontWeight: 700 }}>Welcome Back</h1>
              <p style={{ color: "#7f8c8d", fontSize: "0.95rem" }}>Sign in to your account to continue shopping</p>
            </div>

            {success && (
              <div style={{ backgroundColor: "rgba(39,174,96,0.1)", border: "1px solid #27ae60", color: "#27ae60", padding: "1.5rem", borderRadius: 8, marginBottom: "1.5rem", fontWeight: 500 }}>
                ✓ Login successful! Redirecting...
              </div>
            )}

            {serverError && (
              <div style={{ backgroundColor: "rgba(231,76,60,0.1)", border: "1px solid #e74c3c", color: "#e74c3c", padding: "1.5rem", borderRadius: 8, marginBottom: "1.5rem", fontWeight: 500 }}>
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Email */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label htmlFor="email" style={{ display: "block", fontWeight: 600, marginBottom: "1rem", color: "#2c3e50", fontSize: "0.95rem" }}>
                  Email Address
                </label>
                <input
                  type="email" id="email" name="email" placeholder="example@gmail.com"
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => { if (email && !emailRegex.test(email)) setEmailError(true); else setEmailError(false); }}
                  required
                  style={{ width: "100%", padding: "0.75rem 1.5rem", border: `1.5px solid ${emailError ? "#e74c3c" : "#ecf0f1"}`, borderRadius: 8, fontSize: "1rem", fontFamily: "inherit", backgroundColor: emailError ? "rgba(231,76,60,0.05)" : "#f8f9fa", boxSizing: "border-box", outline: "none", transition: "all 0.3s" }}
                />
                {emailError && <div style={{ color: "#e74c3c", fontSize: "0.85rem", marginTop: "0.5rem" }}>Please enter a valid email address</div>}
              </div>

              {/* Password */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label htmlFor="password" style={{ display: "block", fontWeight: 600, marginBottom: "1rem", color: "#2c3e50", fontSize: "0.95rem" }}>
                  Password
                </label>
                <input
                  type="password" id="password" name="password" placeholder="Enter your password"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => { if (password && password.length < 6) setPasswordError(true); else setPasswordError(false); }}
                  required
                  style={{ width: "100%", padding: "0.75rem 1.5rem", border: `1.5px solid ${passwordError ? "#e74c3c" : "#ecf0f1"}`, borderRadius: 8, fontSize: "1rem", fontFamily: "inherit", backgroundColor: passwordError ? "rgba(231,76,60,0.05)" : "#f8f9fa", boxSizing: "border-box", outline: "none", transition: "all 0.3s" }}
                />
                {passwordError && <div style={{ color: "#e74c3c", fontSize: "0.85rem", marginTop: "0.5rem" }}>Password must be at least 6 characters</div>}
              </div>

              {/* Remember Me + Forgot */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}>
                  <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} style={{ cursor: "pointer", width: 18, height: 18 }} />
                  <span style={{ fontWeight: 500, color: "#2c3e50" }}>Remember me</span>
                </label>
                <a href="#" style={{ color: "#3498db", textDecoration: "none", fontWeight: 500 }}>Forgot password?</a>
              </div>

              {/* Submit */}
              <button
                type="submit" disabled={loading}
                style={{ width: "100%", padding: "0.85rem", backgroundColor: "#e74c3c", color: "#fff", border: "none", borderRadius: 8, fontSize: "1rem", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1, marginBottom: "1.5rem", transition: "all 0.3s" }}
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            {/* Divider */}
            <div style={{ display: "flex", alignItems: "center", margin: "1.5rem 0", gap: "1.5rem" }}>
              <div style={{ flex: 1, height: 1, backgroundColor: "#ecf0f1" }} />
              <span style={{ color: "#7f8c8d", fontSize: "0.85rem", fontWeight: 500 }}>OR</span>
              <div style={{ flex: 1, height: 1, backgroundColor: "#ecf0f1" }} />
            </div>

            {/* Social Login */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
              {[["google", "🔵"], ["facebook", "👥"]].map(([provider, icon]) => (
                <button key={provider} onClick={() => handleSocialLogin(provider)}
                  style={{ padding: "0.75rem", border: "1.5px solid #ecf0f1", borderRadius: 8, backgroundColor: "#fff", cursor: "pointer", fontWeight: 500, fontSize: "0.9rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", transition: "all 0.3s" }}>
                  <span style={{ fontSize: "1.2rem" }}>{icon}</span>
                  <span>{provider.charAt(0).toUpperCase() + provider.slice(1)}</span>
                </button>
              ))}
            </div>

            {/* Sign Up Link */}
            <div style={{ textAlign: "center", color: "#7f8c8d", fontSize: "0.95rem" }}>
              Don't have an account?{" "}
              <Link to="/register" style={{ color: "#3498db", textDecoration: "none", fontWeight: 600 }}>
                Create one now
              </Link>
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: "#2c3e50", color: "#fff", padding: "2rem", textAlign: "center", opacity: 0.8, marginTop: "auto" }}>
        <p style={{ fontSize: "0.9rem" }}>&copy; 2026 Bk Group. All rights reserved.</p>
      </footer>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        input:focus {
          outline: none;
          background-color: #fff !important;
          border-color: #3498db !important;
          box-shadow: 0 0 0 3px rgba(52,152,219,0.1);
        }
      `}</style>
    </div>
  );
}
