import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const inputBase = (hasError) => ({
  width: "100%",
  padding: "0.75rem 1.5rem",
  border: `1.5px solid ${hasError ? "#e74c3c" : "#ecf0f1"}`,
  borderRadius: 8,
  fontSize: "1rem",
  fontFamily: "inherit",
  backgroundColor: hasError ? "rgba(231,76,60,0.05)" : "#f8f9fa",
  boxSizing: "border-box",
  outline: "none",
  transition: "all 0.3s",
});

const errorText = {
  color: "#e74c3c",
  fontSize: "0.85rem",
  marginTop: "0.5rem",
};

function checkPasswordStrength(password) {
  if (!password) return null;
  if (password.length < 8) return "weak";
  if (password.length < 12) {
    const checks = [/[A-Z]/, /[a-z]/, /\d/, /[!@#$%^&*]/].filter((r) => r.test(password)).length;
    return checks >= 2 ? "fair" : "weak";
  }
  return "strong";
}

const strengthConfig = {
  weak:   { width: "33%", color: "#e74c3c", label: "Weak" },
  fair:   { width: "66%", color: "#f39c12", label: "Fair" },
  strong: { width: "100%", color: "#27ae60", label: "Strong" },
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "",
    phone: "", password: "", confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(""); // NEW: real backend error message
  const [termsChecked, setTermsChecked] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[\d\s\-+()]{10,}$/;
  const strength = checkPasswordStrength(form.password);

  const setField = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const blurValidate = (field) => () => {
    const newErrors = { ...errors };
    const { firstName, lastName, email, phone, password, confirmPassword } = form;
    if (field === "firstName") newErrors.firstName = !firstName.trim() ? "Please enter your first name" : "";
    if (field === "lastName") newErrors.lastName = !lastName.trim() ? "Please enter your last name" : "";
    if (field === "email") newErrors.email = email && !emailRegex.test(email) ? "Please enter a valid email address" : "";
    if (field === "phone") newErrors.phone = phone && !phoneRegex.test(phone) ? "Please enter a valid phone number" : "";
    if (field === "password") newErrors.password = password && password.length < 8 ? "Password must be at least 8 characters" : "";
    if (field === "confirmPassword") newErrors.confirmPassword = confirmPassword && password !== confirmPassword ? "Passwords do not match" : "";
    setErrors(newErrors);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, phone, password, confirmPassword } = form;
    const newErrors = {};
    let valid = true;

    if (!firstName.trim()) { newErrors.firstName = "Please enter your first name"; valid = false; }
    if (!lastName.trim()) { newErrors.lastName = "Please enter your last name"; valid = false; }
    if (!emailRegex.test(email)) { newErrors.email = "Please enter a valid email address"; valid = false; }
    if (phone && !phoneRegex.test(phone)) { newErrors.phone = "Please enter a valid phone number"; valid = false; }
    if (password.length < 8) { newErrors.password = "Password must be at least 8 characters"; valid = false; }
    if (password !== confirmPassword) { newErrors.confirmPassword = "Passwords do not match"; valid = false; }
    if (!termsChecked) { setTermsError(true); valid = false; } else { setTermsError(false); }

    setErrors(newErrors);
    setServerError("");
    if (!valid) return;

    setLoading(true);
    try {
      // calls POST /api/auth/register, stores JWT in context
      await register({ firstName, lastName, email, phone, password, confirmPassword });
      setSuccess(true);
      setTimeout(() => navigate("/"), 1200); // already logged in, so go to home rather than /login
    } catch (err) {
      // err.message comes straight from the backend, e.g. "An account with this email already exists"
      setServerError(err.message);
      setLoading(false);
    }
  };

  const handleSocialRegister = (provider) => {
    alert(`${provider.charAt(0).toUpperCase() + provider.slice(1)} registration coming soon!`);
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
            <Link to="/about" style={{ textDecoration: "none", color: "#2c3e50", fontSize: "0.95rem", fontWeight: 500 }}>About Us</Link>
            <Link to="/contact" style={{ textDecoration: "none", color: "#2c3e50", fontSize: "0.95rem", fontWeight: 500 }}>Contact Us</Link>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "3rem 2rem" }}>
        <div style={{ width: "100%", maxWidth: 500 }}>
          <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 10px 40px rgba(0,0,0,0.2)", padding: "3rem", animation: "slideUp 0.5s ease-out" }}>

            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <h1 style={{ fontSize: "2rem", color: "#2c3e50", marginBottom: "1rem", fontWeight: 700 }}>Create Account</h1>
              <p style={{ color: "#7f8c8d", fontSize: "0.95rem" }}>Join Bk Super Mart and start shopping today</p>
            </div>

            {success && (
              <div style={{ backgroundColor: "rgba(39,174,96,0.1)", border: "1px solid #27ae60", color: "#27ae60", padding: "1.5rem", borderRadius: 8, marginBottom: "1.5rem", fontWeight: 500 }}>
                ✓ Account created successfully! Redirecting...
              </div>
            )}

            {serverError && (
              <div style={{ backgroundColor: "rgba(231,76,60,0.1)", border: "1px solid #e74c3c", color: "#e74c3c", padding: "1.5rem", borderRadius: 8, marginBottom: "1.5rem", fontWeight: 500 }}>
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>

              {/* First & Last Name */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                {[["firstName", "First Name", "text", "First Name"], ["lastName", "Last Name", "text", "Last Name"]].map(([field, label, type, placeholder]) => (
                  <div key={field} style={{ marginBottom: "1.5rem" }}>
                    <label htmlFor={field} style={{ display: "block", fontWeight: 600, marginBottom: "1rem", color: "#2c3e50", fontSize: "0.95rem" }}>{label}</label>
                    <input type={type} id={field} name={field} placeholder={placeholder} value={form[field]} onChange={setField(field)} onBlur={blurValidate(field)} required style={inputBase(!!errors[field])} />
                    {errors[field] && <div style={errorText}>{errors[field]}</div>}
                  </div>
                ))}
              </div>

              {/* Email */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label htmlFor="email" style={{ display: "block", fontWeight: 600, marginBottom: "1rem", color: "#2c3e50", fontSize: "0.95rem" }}>Email Address</label>
                <input type="email" id="email" name="email" placeholder="you@gmail.com" value={form.email} onChange={setField("email")} onBlur={blurValidate("email")} required style={inputBase(!!errors.email)} />
                {errors.email && <div style={errorText}>{errors.email}</div>}
              </div>

              {/* Phone */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label htmlFor="phone" style={{ display: "block", fontWeight: 600, marginBottom: "1rem", color: "#2c3e50", fontSize: "0.95rem" }}>Phone Number</label>
                <input type="tel" id="phone" name="phone" placeholder="+91 XXXXXXXXXX" value={form.phone} onChange={setField("phone")} onBlur={blurValidate("phone")} style={inputBase(!!errors.phone)} />
                {errors.phone && <div style={errorText}>{errors.phone}</div>}
              </div>

              {/* Password */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label htmlFor="password" style={{ display: "block", fontWeight: 600, marginBottom: "1rem", color: "#2c3e50", fontSize: "0.95rem" }}>Password</label>
                <input type="password" id="password" name="password" placeholder="Create a strong password" value={form.password} onChange={setField("password")} onBlur={blurValidate("password")} required style={inputBase(!!errors.password)} />
                <div style={{ marginTop: "0.5rem" }}>
                  <div style={{ width: "100%", height: 4, backgroundColor: "#ecf0f1", borderRadius: 2, overflow: "hidden", marginBottom: "0.5rem" }}>
                    <div style={{ height: "100%", width: strength ? strengthConfig[strength].width : "0%", backgroundColor: strength ? strengthConfig[strength].color : "transparent", borderRadius: 2, transition: "all 0.3s" }} />
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#7f8c8d" }}>
                    Password strength:{" "}
                    <span style={{ color: strength ? strengthConfig[strength].color : "#7f8c8d" }}>
                      {strength ? strengthConfig[strength].label : "Enter a password"}
                    </span>
                  </div>
                </div>
                {errors.password && <div style={errorText}>{errors.password}</div>}
              </div>

              {/* Confirm Password */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label htmlFor="confirmPassword" style={{ display: "block", fontWeight: 600, marginBottom: "1rem", color: "#2c3e50", fontSize: "0.95rem" }}>Confirm Password</label>
                <input type="password" id="confirmPassword" name="confirmPassword" placeholder="Re-enter your password" value={form.confirmPassword} onChange={setField("confirmPassword")} onBlur={blurValidate("confirmPassword")} required style={inputBase(!!errors.confirmPassword)} />
                {errors.confirmPassword && <div style={errorText}>{errors.confirmPassword}</div>}
              </div>

              {/* Terms */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                  <input type="checkbox" id="terms" checked={termsChecked} onChange={(e) => { setTermsChecked(e.target.checked); if (e.target.checked) setTermsError(false); }} style={{ marginTop: "0.3rem", cursor: "pointer", width: 18, height: 18 }} />
                  <label htmlFor="terms" style={{ fontWeight: 400, color: "#7f8c8d", fontSize: "0.9rem", cursor: "pointer" }}>
                    I agree to the{" "}
                    <a href="#" style={{ color: "#3498db", textDecoration: "none", fontWeight: 500 }}>Terms of Service</a>
                    {" "}and{" "}
                    <a href="#" style={{ color: "#3498db", textDecoration: "none", fontWeight: 500 }}>Privacy Policy</a>
                  </label>
                </div>
                {termsError && <div style={errorText}>Please accept the terms and conditions</div>}
              </div>

              {/* Submit */}
              <button type="submit" disabled={loading}
                style={{ width: "100%", padding: "0.85rem", backgroundColor: "#e74c3c", color: "#fff", border: "none", borderRadius: 8, fontSize: "1rem", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1, marginBottom: "1.5rem", transition: "all 0.3s" }}>
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            {/* Divider */}
            <div style={{ display: "flex", alignItems: "center", margin: "1.5rem 0", gap: "1.5rem" }}>
              <div style={{ flex: 1, height: 1, backgroundColor: "#ecf0f1" }} />
              <span style={{ color: "#7f8c8d", fontSize: "0.85rem", fontWeight: 500 }}>OR</span>
              <div style={{ flex: 1, height: 1, backgroundColor: "#ecf0f1" }} />
            </div>

            {/* Social */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
              {[["google", "🔵"], ["facebook", "👥"]].map(([provider, icon]) => (
                <button key={provider} onClick={() => handleSocialRegister(provider)}
                  style={{ padding: "0.75rem", border: "1.5px solid #ecf0f1", borderRadius: 8, backgroundColor: "#fff", cursor: "pointer", fontWeight: 500, fontSize: "0.9rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", transition: "all 0.3s" }}>
                  <span style={{ fontSize: "1.2rem" }}>{icon}</span>
                  <span>{provider.charAt(0).toUpperCase() + provider.slice(1)}</span>
                </button>
              ))}
            </div>

            {/* Login Link */}
            <div style={{ textAlign: "center", color: "#7f8c8d", fontSize: "0.95rem" }}>
              Already have an account?{" "}
              <Link to="/login" style={{ color: "#3498db", textDecoration: "none", fontWeight: 600 }}>
                Sign in here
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
        input[type="text"]:focus,
        input[type="email"]:focus,
        input[type="tel"]:focus,
        input[type="password"]:focus {
          outline: none;
          background-color: #fff !important;
          border-color: #3498db !important;
          box-shadow: 0 0 0 3px rgba(52,152,219,0.1);
        }
        @media (max-width: 480px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
