import { useState } from "react";
import { Link } from "react-router-dom";

// ── Design tokens ──────────────────────────────────────────────────────────
const C = {
  primary: "#2c3e50",
  accent: "#e74c3c",
  accentHover: "#c0392b",
  blue: "#3498db",
  lightBg: "#f8f9fa",
  white: "#ffffff",
  textDark: "#2c3e50",
  textLight: "#7f8c8d",
  border: "#ecf0f1",
};

// ── Reusable sub-components ────────────────────────────────────────────────

function InfoCard({ icon, title, children }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        background: C.white,
        padding: "2rem",
        borderRadius: 8,
        boxShadow: hovered
          ? "0 12px 24px rgba(0,0,0,0.15)"
          : "0 2px 8px rgba(0,0,0,0.08)",
        textAlign: "center",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
        cursor: "default",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>{icon}</div>
      <h3 style={{ fontSize: "1.2rem", marginBottom: "1rem", color: C.textDark }}>{title}</h3>
      <div style={{ color: C.textLight, fontSize: "0.95rem", lineHeight: 1.6 }}>{children}</div>
    </div>
  );
}

function CardLink({ href, children }) {
  return (
    <a href={href} style={{ color: C.accent, textDecoration: "none", fontWeight: 600 }}>
      {children}
    </a>
  );
}

function FormInput({ label, id, type = "text", required, as }) {
  const [focused, setFocused] = useState(false);
  const sharedStyle = {
    padding: "1.5rem",
    border: `1px solid ${focused ? C.blue : C.border}`,
    borderRadius: 6,
    fontSize: "1rem",
    fontFamily: "inherit",
    backgroundColor: focused ? C.white : C.lightBg,
    boxShadow: focused ? `0 0 0 3px rgba(52,152,219,0.1)` : "none",
    outline: "none",
    transition: "all 0.3s ease",
    width: "100%",
    boxSizing: "border-box",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", marginBottom: "1.5rem" }}>
      <label htmlFor={id} style={{ fontWeight: 600, marginBottom: "1rem", color: C.textDark }}>
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          id={id}
          name={id}
          required={required}
          rows={5}
          style={{ ...sharedStyle, resize: "vertical", minHeight: 150 }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      ) : (
        <input
          type={type}
          id={id}
          name={id}
          required={required}
          style={sharedStyle}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      )}
    </div>
  );
}

function FaqItem({ question, answer, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={() => setOpen((o) => !o)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: C.white,
        padding: "2rem",
        borderRadius: 8,
        boxShadow: hovered ? "0 8px 16px rgba(0,0,0,0.12)" : "0 2px 8px rgba(0,0,0,0.08)",
        cursor: "pointer",
        transition: "box-shadow 0.3s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "1.1rem",
          fontWeight: 600,
          color: C.textDark,
          marginBottom: open ? "1rem" : 0,
        }}
      >
        <span>{question}</span>
        <span
          style={{
            fontSize: "1.5rem",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.3s ease",
            display: "inline-block",
          }}
        >
          ▼
        </span>
      </div>
      {open && (
        <p
          style={{
            color: C.textLight,
            fontSize: "0.95rem",
            lineHeight: 1.6,
            marginTop: "1rem",
            animation: "fadeIn 0.3s ease-out",
          }}
        >
          {answer}
        </p>
      )}
    </div>
  );
}

function FooterSection({ title, links }) {
  return (
    <div>
      <h3 style={{ marginBottom: "1.5rem", fontSize: "1rem", fontWeight: 600, color: C.white }}>
        {title}
      </h3>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {links.map((link) => (
          <FooterLink key={link.label} to={link.to} href={link.href}>
            {link.label}
          </FooterLink>
        ))}
      </ul>
    </div>
  );
}

function FooterLink({ to, href, children }) {
  const [hovered, setHovered] = useState(false);
  const linkStyle = {
    color: hovered ? C.white : "rgba(255,255,255,0.7)",
    textDecoration: "none",
    fontSize: "0.9rem",
    transition: "color 0.3s ease",
  };
  return (
    <li style={{ marginBottom: "1rem" }}>
      {to ? (
        <Link
          to={to}
          style={linkStyle}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {children}
        </Link>
      ) : (
        <a
          href={href || "#"}
          style={linkStyle}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {children}
        </a>
      )}
    </li>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────

export default function ContactUs() {
  const [submitMsg, setSubmitMsg] = useState(null);
  const [submitBtnHovered, setSubmitBtnHovered] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    if (data.get("name") && data.get("email") && data.get("subject") && data.get("message")) {
      setSubmitMsg("success");
      e.target.reset();
    } else {
      setSubmitMsg("error");
    }
    setTimeout(() => setSubmitMsg(null), 4000);
  }

  const faqs = [
    {
      question: "How can I track my order?",
      answer:
        "You can track your order using the tracking ID sent to your email after placing the order. Simply visit our website, go to the order tracking page, and enter your tracking ID to get real-time updates on your delivery status.",
      defaultOpen: true,
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer a 30-day return policy on most items. Products must be in their original condition with all packaging intact. To initiate a return, please contact our support team with your order number and reason for return.",
    },
    {
      question: "Do you ship internationally?",
      answer:
        "Yes, we ship to select international locations. Shipping costs and delivery times vary based on the destination. Please check the shipping options available during checkout or contact us for specific information.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, debit cards, digital wallets (Google Pay, Apple Pay, PayPal), and bank transfers. All transactions are secured with industry-standard encryption technology.",
    },
    {
      question: "How long does delivery take?",
      answer:
        "Standard delivery typically takes 3–5 business days. Express delivery is available in most areas and takes 1–2 business days. Delivery times may vary during peak seasons.",
    },
    {
      question: "Is my personal information secure?",
      answer:
        "Yes, we use advanced SSL encryption to protect your personal and payment information. Your data is never shared with third parties without your consent. For more details, please review our Privacy Policy.",
    },
  ];

  const footerSections = [
    {
      title: "About Us",
      links: [
        { label: "Our Story", to: "/about" },
        { label: "Careers" },
        { label: "Press" },
        { label: "Blog" },
      ],
    },
    {
      title: "Customer Service",
      links: [
        { label: "Help Center" },
        { label: "Contact Us", to: "/contact" },
        { label: "Returns" },
        { label: "Shipping Info" },
      ],
    },
    {
      title: "Policies",
      links: [
        { label: "Privacy Policy" },
        { label: "Terms of Service" },
        { label: "Cookie Policy" },
        { label: "Accessibility" },
      ],
    },
    {
      title: "Follow Us",
      links: [
        { label: "Facebook" },
        { label: "Twitter" },
        { label: "Instagram" },
        { label: "LinkedIn" },
      ],
    },
  ];

  return (
    <div
      style={{
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
        backgroundColor: C.lightBg,
        color: C.textDark,
        lineHeight: 1.6,
        margin: 0,
        padding: 0,
      }}
    >
      {/* ── Header ── */}
      <header
        style={{
          backgroundColor: C.white,
          borderBottom: `1px solid ${C.border}`,
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            padding: "1.5rem 2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Link
            to="/"
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: C.primary,
              textDecoration: "none",
              letterSpacing: "-0.5px",
            }}
          >
            Bk <span style={{ color: C.accent }}>Super Mart</span>
          </Link>
          <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            <Link to="/products" style={{ textDecoration: "none", color: C.textDark, fontSize: "0.95rem", fontWeight: 500 }}>Products</Link>
            <Link to="/about" style={{ textDecoration: "none", color: C.textDark, fontSize: "0.95rem", fontWeight: 500 }}>About Us</Link>
            <Link to="/login" style={{ textDecoration: "none", color: C.textDark, fontSize: "0.95rem", fontWeight: 500 }}>Login</Link>
            <Link to="/register" style={{ textDecoration: "none", color: C.textDark, fontSize: "0.95rem", fontWeight: 500 }}>Register</Link>
            <div
              style={{
                width: 24, height: 24, background: C.accent, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: C.white, fontSize: "0.75rem", fontWeight: "bold", cursor: "pointer",
              }}
            >
              0
            </div>
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section
        style={{
          background: `linear-gradient(135deg, ${C.primary} 0%, #34495e 100%)`,
          color: C.white,
          padding: "3rem 2rem",
          textAlign: "center",
          minHeight: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute", top: "-50%", right: "-10%",
            width: 500, height: 500,
            background: "rgba(255,255,255,0.07)",
            borderRadius: "50%", pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative", zIndex: 2, maxWidth: 800 }}>
          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              marginBottom: "1.5rem",
              fontWeight: 700,
              letterSpacing: "-1px",
            }}
          >
            Get in Touch with Us
          </h1>
          <p style={{ fontSize: "1.1rem", opacity: 0.9 }}>
            Have questions or need assistance? We're here to help. Reach out to our friendly team anytime.
          </p>
        </div>
      </section>

      {/* ── Contact Info Cards ── */}
      <section style={{ maxWidth: 1400, margin: "3rem auto", padding: "0 2rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
            marginBottom: "3rem",
          }}
        >
          <InfoCard icon="📍" title="Our Location">
            <p>123 Market Street<br />Business District<br />Salem, Tamil Nadu 636001<br />India</p>
          </InfoCard>
          <InfoCard icon="📞" title="Phone Number">
            <p>Main Office: <CardLink href="tel:+914427123456">+91 44 2712 3456</CardLink></p>
            <p>Customer Support: <CardLink href="tel:+914427123789">+91 44 2712 3789</CardLink></p>
            <p>Toll Free: <CardLink href="tel:18004419999">1-800-441-9999</CardLink></p>
          </InfoCard>
          <InfoCard icon="✉️" title="Email Address">
            <p>General: <CardLink href="mailto:info@bksupermart.com">info@bksupermart.com</CardLink></p>
            <p>Support: <CardLink href="mailto:support@bksupermart.com">support@bksupermart.com</CardLink></p>
            <p>Sales: <CardLink href="mailto:sales@bksupermart.com">sales@bksupermart.com</CardLink></p>
          </InfoCard>
          <InfoCard icon="🕐" title="Business Hours">
            <p>Monday – Friday: 9:00 AM – 8:00 PM</p>
            <p>Saturday: 10:00 AM – 6:00 PM</p>
            <p>Sunday: 11:00 AM – 5:00 PM</p>
          </InfoCard>
          <InfoCard icon="💬" title="Live Chat">
            <p>Chat with our support team in real-time for instant assistance.</p>
            <p style={{ marginTop: "1.5rem" }}><CardLink href="#">Start Live Chat</CardLink></p>
          </InfoCard>
          <InfoCard icon="📱" title="Social Media">
            <p>Follow us for updates and exclusive offers:</p>
            <p style={{ marginTop: "1.5rem" }}>
              <CardLink href="#">Facebook</CardLink> &nbsp;•&nbsp;{" "}
              <CardLink href="#">Instagram</CardLink> &nbsp;•&nbsp;{" "}
              <CardLink href="#">Twitter</CardLink>
            </p>
          </InfoCard>
        </div>
      </section>

      {/* ── Contact Form ── */}
      <section style={{ background: C.white, padding: "3rem 2rem", margin: "3rem 0" }}>
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "3rem",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <h2 style={{ fontSize: "2rem", marginBottom: "2rem", color: C.textDark, fontWeight: 700 }}>
              Send us a Message
            </h2>
            {submitMsg === "success" && (
              <div style={{ background: "#d4edda", color: "#155724", border: "1px solid #c3e6cb", borderRadius: 6, padding: "1rem 1.5rem", marginBottom: "1.5rem" }}>
                Thank you for your message! We'll get back to you shortly.
              </div>
            )}
            {submitMsg === "error" && (
              <div style={{ background: "#f8d7da", color: "#721c24", border: "1px solid #f5c6cb", borderRadius: 6, padding: "1rem 1.5rem", marginBottom: "1.5rem" }}>
                Please fill in all required fields.
              </div>
            )}
            <form onSubmit={handleSubmit} noValidate>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                <FormInput label="Full Name *" id="name" required />
                <FormInput label="Email Address *" id="email" type="email" required />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                <FormInput label="Phone Number" id="phone" type="tel" />
                <FormInput label="Subject *" id="subject" required />
              </div>
              <FormInput label="Message *" id="message" as="textarea" required />
              <button
                type="submit"
                onMouseEnter={() => setSubmitBtnHovered(true)}
                onMouseLeave={() => setSubmitBtnHovered(false)}
                style={{
                  padding: "1.5rem 2rem",
                  background: submitBtnHovered ? C.accentHover : C.accent,
                  color: C.white,
                  border: "none",
                  borderRadius: 6,
                  fontSize: "1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transform: submitBtnHovered ? "translateY(-2px)" : "translateY(0)",
                  boxShadow: submitBtnHovered ? "0 8px 16px rgba(231,76,60,0.3)" : "none",
                  transition: "all 0.3s ease",
                  alignSelf: "flex-start",
                }}
              >
                Send Message
              </button>
            </form>
          </div>

          <div
            style={{
              background: C.lightBg,
              padding: "2rem",
              borderRadius: 8,
              borderLeft: `4px solid ${C.blue}`,
              alignSelf: "start",
            }}
          >
            <h3 style={{ fontSize: "1.2rem", marginBottom: "1.5rem", color: C.textDark }}>
              Why Contact Us?
            </h3>
            <p style={{ color: C.textLight, marginBottom: "1rem", lineHeight: 1.8 }}>
              We value your feedback and inquiries. Whether you have a question about our products,
              need technical support, or just want to share your experience, we'd love to hear from you.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "1.5rem 0 0" }}>
              {[
                "Product inquiries and recommendations",
                "Order tracking and delivery information",
                "Complaints and feedback",
                "Partnership opportunities",
                "Press and media inquiries",
                "Career opportunities",
              ].map((item) => (
                <li key={item} style={{ padding: "1rem 0", color: C.textLight, display: "flex", gap: "1rem" }}>
                  <span style={{ color: C.accent, fontWeight: "bold" }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: `1px solid ${C.border}` }}>
              <h4 style={{ marginBottom: "1rem", color: C.textDark }}>Response Time</h4>
              <p style={{ color: C.textLight }}>
                We aim to respond to all inquiries within 24 business hours. For urgent matters,
                please call our customer support line.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ maxWidth: 1400, margin: "3rem auto", padding: "0 2rem" }}>
        <h2 style={{ textAlign: "center", fontSize: "2rem", marginBottom: "3rem", color: C.textDark, fontWeight: 700 }}>
          Frequently Asked Questions
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "2rem" }}>
          {faqs.map((faq) => (
            <FaqItem key={faq.question} {...faq} />
          ))}
        </div>
      </section>

      {/* ── Map ── */}
      <section style={{ background: C.lightBg, padding: "3rem 2rem", margin: "3rem 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", fontSize: "2rem", marginBottom: "3rem", color: C.textDark, fontWeight: 700 }}>
            Find Us on the Map
          </h2>
          <div style={{ width: "100%", height: 400, borderRadius: 8, overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
            <iframe
              title="Bk Super Mart Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3905.7071896451434!2d78.14455!3d11.7541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babaf6b1234567d%3A0x1234567890abcdef!2sSalem%2C%20Tamil%20Nadu%20636001!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: "none" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: C.primary, color: C.white, padding: "3rem 2rem" }}>
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "2rem",
            marginBottom: "2rem",
          }}
        >
          {footerSections.map((s) => (
            <FooterSection key={s.title} {...s} />
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "1.5rem", textAlign: "center", fontSize: "0.9rem", opacity: 0.8 }}>
          <p>&copy; 2026 Bk Group. All rights reserved.</p>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>
    </div>
  );
}
