import React, { useState } from "react";
import { Link } from "react-router-dom";

const styles = {
  page: {
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    backgroundColor: "#f8f9fa",
    color: "#2c3e50",
    lineHeight: 1.6,
    margin: 0,
    padding: 0,
    boxSizing: "border-box",
  },
  header: {
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #ecf0f1",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
  },
  headerContent: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "1.5rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: 700,
    color: "#2c3e50",
    textDecoration: "none",
    letterSpacing: "-0.5px",
  },
  logoAccent: {
    color: "#e74c3c",
  },
  nav: {
    display: "flex",
    gap: "2rem",
    alignItems: "center",
  },
  navLink: {
    textDecoration: "none",
    color: "#2c3e50",
    fontSize: "0.95rem",
    fontWeight: 500,
    transition: "color 0.3s ease",
  },
  cartIcon: {
    width: "24px",
    height: "24px",
    background: "#e74c3c",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#ffffff",
    fontSize: "0.75rem",
    fontWeight: "bold",
    cursor: "pointer",
  },
  btn: {
    display: "inline-block",
    padding: "0.75rem 2rem",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: 600,
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
  },
  btnPrimary: {
    backgroundColor: "#e74c3c",
    color: "#ffffff",
  },
  btnSecondary: {
    backgroundColor: "#3498db",
    color: "#ffffff",
  },
  btnOutline: {
    border: "2px solid #e74c3c",
    color: "#e74c3c",
    backgroundColor: "transparent",
  },
  hero: {
    background: "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)",
    color: "#ffffff",
    padding: "3rem 2rem",
    minHeight: "600px",
    display: "flex",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  heroContent: {
    maxWidth: "1400px",
    margin: "0 auto",
    width: "100%",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "3rem",
    alignItems: "center",
    position: "relative",
    zIndex: 2,
  },
  heroTextH1: {
    fontSize: "clamp(2.5rem, 6vw, 4rem)",
    marginBottom: "1.5rem",
    fontWeight: 700,
    letterSpacing: "-1px",
    lineHeight: 1.1,
  },
  heroTextP: {
    fontSize: "1.2rem",
    opacity: 0.9,
    marginBottom: "2rem",
    lineHeight: 1.6,
  },
  heroButtons: {
    display: "flex",
    gap: "1.5rem",
    flexWrap: "wrap",
  },
  heroImage: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "15rem",
    opacity: 0.9,
  },
  features: {
    maxWidth: "1400px",
    margin: "3rem auto",
    padding: "2rem",
  },
  sectionHeader: {
    textAlign: "center",
    marginBottom: "3rem",
  },
  sectionHeaderH2: {
    fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
    marginBottom: "1.5rem",
    color: "#2c3e50",
  },
  sectionHeaderP: {
    fontSize: "1.1rem",
    color: "#7f8c8d",
    maxWidth: "600px",
    margin: "0 auto",
  },
  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "2rem",
    marginBottom: "3rem",
  },
  featureCard: {
    textAlign: "center",
    padding: "2rem",
    background: "#ffffff",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  featureIcon: {
    fontSize: "3rem",
    marginBottom: "1.5rem",
  },
  featureCardH3: {
    fontSize: "1.2rem",
    marginBottom: "1rem",
    color: "#2c3e50",
  },
  featureCardP: {
    color: "#7f8c8d",
    fontSize: "0.95rem",
  },
  categories: {
    background: "#ffffff",
    padding: "3rem 2rem",
    margin: "3rem 0",
  },
  categoriesContainer: {
    maxWidth: "1400px",
    margin: "0 auto",
  },
  categoriesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "2rem",
  },
  categoryBox: {
    padding: "2rem",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    textAlign: "center",
    textDecoration: "none",
    color: "#2c3e50",
    display: "block",
  },
  categoryIcon: {
    fontSize: "3rem",
    marginBottom: "1rem",
  },
  categoryBoxH3: {
    fontSize: "1.1rem",
    fontWeight: 600,
  },
  featuredProducts: {
    maxWidth: "1400px",
    margin: "3rem auto",
    padding: "2rem",
  },
  productsShowcase: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "2rem",
    marginBottom: "2rem",
  },
  productPreview: {
    background: "#ffffff",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  productPreviewImage: {
    width: "100%",
    height: "200px",
    background: "linear-gradient(135deg, #f8f9fa 0%, #ecf0f1 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "4rem",
  },
  productPreviewDetails: {
    padding: "1.5rem",
  },
  productPreviewName: {
    fontWeight: 600,
    marginBottom: "0.5rem",
    color: "#2c3e50",
  },
  productPreviewPrice: {
    color: "#e74c3c",
    fontWeight: 700,
    fontSize: "1.2rem",
  },
  stars: {
    color: "#e74c3c",
    marginBottom: "0.5rem",
  },
  stats: {
    maxWidth: "1400px",
    margin: "3rem auto",
    padding: "2rem",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "2rem",
    textAlign: "center",
  },
  statCard: {
    padding: "2rem",
  },
  statNumber: {
    fontSize: "3rem",
    fontWeight: 700,
    color: "#e74c3c",
    marginBottom: "1rem",
  },
  statLabel: {
    color: "#7f8c8d",
    fontSize: "1rem",
  },
  howItWorks: {
    background: "#ffffff",
    padding: "3rem 2rem",
    margin: "3rem 0",
  },
  howItWorksContainer: {
    maxWidth: "1400px",
    margin: "0 auto",
  },
  stepsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "2rem",
  },
  stepCard: {
    background: "#f8f9fa",
    padding: "2rem",
    borderRadius: "8px",
    textAlign: "center",
    position: "relative",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  stepNumber: {
    position: "absolute",
    top: "-15px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "40px",
    height: "40px",
    background: "#e74c3c",
    color: "#ffffff",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: "1.2rem",
  },
  stepIcon: {
    fontSize: "3rem",
    margin: "2rem 0 1rem 0",
  },
  stepCardH3: {
    fontSize: "1.1rem",
    marginBottom: "1rem",
    color: "#2c3e50",
  },
  stepCardP: {
    color: "#7f8c8d",
    fontSize: "0.95rem",
    lineHeight: 1.6,
  },
  specialOffers: {
    background: "linear-gradient(135deg, #f8f9fa 0%, #ecf0f1 100%)",
    padding: "3rem 2rem",
    margin: "3rem 0",
  },
  specialOffersContainer: {
    maxWidth: "1400px",
    margin: "0 auto",
  },
  offersGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "2rem",
  },
  offerCard: {
    background: "#ffffff",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  offerHeader: {
    padding: "3rem 2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    minHeight: "150px",
  },
  offerDiscount: {
    fontSize: "2.5rem",
    fontWeight: 700,
    color: "#ffffff",
    textShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
  },
  offerBody: {
    padding: "2rem",
    textAlign: "center",
  },
  offerBodyH3: {
    fontSize: "1.2rem",
    marginBottom: "1rem",
    color: "#2c3e50",
  },
  offerBodyP: {
    color: "#7f8c8d",
    marginBottom: "1.5rem",
    fontSize: "0.95rem",
  },
  footer: {
    background: "#2c3e50",
    color: "#ffffff",
    padding: "3rem 2rem",
  },
  footerContent: {
    maxWidth: "1400px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "2rem",
    marginBottom: "2rem",
  },
  footerSectionH3: {
    marginBottom: "1.5rem",
    fontSize: "1rem",
    fontWeight: 600,
  },
  footerUl: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  footerLi: {
    marginBottom: "1rem",
  },
  footerLink: {
    color: "rgba(255, 255, 255, 0.7)",
    textDecoration: "none",
    fontSize: "0.9rem",
  },
  footerBottom: {
    borderTop: "1px solid rgba(255, 255, 255, 0.1)",
    paddingTop: "2rem",
    textAlign: "center",
    fontSize: "0.9rem",
    opacity: 0.8,
  },
};

const featureItems = [
  {
    icon: "🚚",
    title: "Fast Shipping",
    text: "Free shipping on orders over $50. Most items arrive within 3-5 business days.",
  },
  {
    icon: "🔒",
    title: "Secure Payment",
    text: "Your transactions are protected with industry-leading encryption technology.",
  },
  {
    icon: "↩️",
    title: "Easy Returns",
    text: "Not satisfied? Return items within 30 days for a full refund, no questions asked.",
  },
  {
    icon: "💬",
    title: "24/7 Support",
    text: "Our customer service team is always ready to help you with any questions or concerns.",
  },
];

const categoryItems = [
  { icon: "📱", title: "Electronics", bg: "linear-gradient(135deg, #ecf0f1 0%, #bdc3c7 100%)" },
  { icon: "👕", title: "Fashion", bg: "linear-gradient(135deg, #ffe5e5 0%, #ffcccc 100%)" },
  { icon: "🏠", title: "Home & Living", bg: "linear-gradient(135deg, #e5f2ff 0%, #ccebff 100%)" },
  { icon: "🏃", title: "Sports", bg: "linear-gradient(135deg, #e5ffe5 0%, #ccffcc 100%)" },
];

const featuredProductItems = [
  { icon: "🎧", name: "Wireless Headphones", stars: "★★★★★", price: "$199" },
  { icon: "⌚", name: "Smart Watch Pro", stars: "★★★★★", price: "$299" },
  { icon: "👜", name: "Leather Bag", stars: "★★★★★", price: "$89" },
  { icon: "👟", name: "Running Shoes", stars: "★★★★☆", price: "$120" },
];

const statItems = [
  { number: "50K+", label: "Happy Customers" },
  { number: "10K+", label: "Products Available" },
  { number: "99%", label: "Satisfaction Rate" },
  { number: "24/7", label: "Customer Support" },
];

const stepItems = [
  {
    number: 1,
    icon: "🔍",
    title: "Browse & Search",
    text: "Explore our vast collection and find exactly what you're looking for with our easy-to-use filters and search tools.",
  },
  {
    number: 2,
    icon: "🛒",
    title: "Add to Cart",
    text: "Simply add your favorite items to your cart. You can continue shopping or proceed to checkout whenever you're ready.",
  },
  {
    number: 3,
    icon: "💳",
    title: "Secure Checkout",
    text: "Complete your purchase with our secure payment methods. Choose from credit card, digital wallets, and more options.",
  },
  {
    number: 4,
    icon: "📦",
    title: "Receive Package",
    text: "Track your order in real-time and receive your package safely at your doorstep within 3-5 business days.",
  },
];

const offerItems = [
  {
    discount: "-20%",
    bg: "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)",
    title: "Electronics Sale",
    text: "Save on all electronics and gadgets",
    btnStyle: "primary",
  },
  {
    discount: "-30%",
    bg: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
    title: "Fashion Collection",
    text: "Exclusive discounts on new arrivals",
    btnStyle: "secondary",
  },
];

const footerColumns = [
  {
    title: "About Us",
    links: [
      { label: "Our Story", to: "/about" },
      { label: "Careers", to: null },
      { label: "Press", to: null },
      { label: "Blog", to: null },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "Help Center", to: null },
      { label: "Contact Us", to: "/contact" },
      { label: "Returns", to: null },
      { label: "Shipping Info", to: null },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy Policy", to: null },
      { label: "Terms of Service", to: null },
      { label: "Cookie Policy", to: null },
      { label: "Accessibility", to: null },
    ],
  },
  {
    title: "Follow Us",
    links: [
      { label: "Facebook", to: null },
      { label: "Twitter", to: null },
      { label: "Instagram", to: null },
      { label: "LinkedIn", to: null },
    ],
  },
];

export default function Home() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <Link to="/" style={styles.logo}>
            Bk <span style={styles.logoAccent}>Super Mart</span>
          </Link>
          <nav style={styles.nav}>
            <Link to="/products" style={styles.navLink}>Products</Link>
            <Link to="/about" style={styles.navLink}>About Us</Link>
            <Link to="/contact" style={styles.navLink}>Contact Us</Link>
            <Link to="/login" style={styles.navLink}>Login</Link>
            <Link to="/register" style={styles.navLink}>Register</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <div>
            <h1 style={styles.heroTextH1}>Discover Premium Quality Products</h1>
            <p style={styles.heroTextP}>
              Shop our curated collection of high-quality items designed for modern living. From
              cutting-edge electronics to stylish fashion, find everything you need.
            </p>
            <div style={styles.heroButtons}>
              <Link to="/products" style={{ ...styles.btn, ...styles.btnPrimary }}>
                Shop Now
              </Link>
              <a href="#featured" style={{ ...styles.btn, ...styles.btnOutline }}>
                Learn More
              </a>
            </div>
          </div>
          <div style={styles.heroImage}>🛍️</div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.features}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionHeaderH2}>Why Choose Us</h2>
          <p style={styles.sectionHeaderP}>
            Experience shopping like never before with our premium services
          </p>
        </div>
        <div style={styles.featuresGrid}>
          {featureItems.map((f) => (
            <div key={f.title} style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <h3 style={styles.featureCardH3}>{f.title}</h3>
              <p style={styles.featureCardP}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section style={styles.categories}>
        <div style={styles.categoriesContainer}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionHeaderH2}>Shop by Category</h2>
            <p style={styles.sectionHeaderP}>Browse our extensive selection of products</p>
          </div>
          <div style={styles.categoriesGrid}>
            {categoryItems.map((c) => (
              <Link
                key={c.title}
                to="/products"
                style={{ ...styles.categoryBox, background: c.bg }}
              >
                <div style={styles.categoryIcon}>{c.icon}</div>
                <h3 style={styles.categoryBoxH3}>{c.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={styles.featuredProducts} id="featured">
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionHeaderH2}>Featured Products</h2>
          <p style={styles.sectionHeaderP}>Check out our bestselling items</p>
        </div>
        <div style={styles.productsShowcase}>
          {featuredProductItems.map((p) => (
            <div key={p.name} style={styles.productPreview}>
              <div style={styles.productPreviewImage}>{p.icon}</div>
              <div style={styles.productPreviewDetails}>
                <div style={styles.productPreviewName}>{p.name}</div>
                <div style={styles.stars}>{p.stars}</div>
                <div style={styles.productPreviewPrice}>{p.price}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <Link to="/products" style={{ ...styles.btn, ...styles.btnSecondary }}>
            View All Products
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section style={styles.stats}>
        <div style={styles.statsGrid}>
          {statItems.map((s) => (
            <div key={s.label} style={styles.statCard}>
              <div style={styles.statNumber}>{s.number}</div>
              <div style={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section style={styles.howItWorks}>
        <div style={styles.howItWorksContainer}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionHeaderH2}>How It Works</h2>
            <p style={styles.sectionHeaderP}>
              Simple steps to get your favorite products delivered to your door
            </p>
          </div>
          <div style={styles.stepsGrid}>
            {stepItems.map((s) => (
              <div key={s.number} style={styles.stepCard}>
                <div style={styles.stepNumber}>{s.number}</div>
                <div style={styles.stepIcon}>{s.icon}</div>
                <h3 style={styles.stepCardH3}>{s.title}</h3>
                <p style={styles.stepCardP}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section style={styles.specialOffers}>
        <div style={styles.specialOffersContainer}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionHeaderH2}>Special Offers</h2>
            <p style={styles.sectionHeaderP}>Limited time deals you won't want to miss</p>
          </div>
          <div style={styles.offersGrid}>
            {offerItems.map((o) => (
              <div key={o.title} style={styles.offerCard}>
                <div style={{ ...styles.offerHeader, background: o.bg }}>
                  <div style={styles.offerDiscount}>{o.discount}</div>
                </div>
                <div style={styles.offerBody}>
                  <h3 style={styles.offerBodyH3}>{o.title}</h3>
                  <p style={styles.offerBodyP}>{o.text}</p>
                  <Link
                    to="/products"
                    style={{
                      ...styles.btn,
                      ...(o.btnStyle === "primary" ? styles.btnPrimary : styles.btnSecondary),
                      display: "block",
                      textAlign: "center",
                      marginTop: "1.5rem",
                    }}
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 style={styles.footerSectionH3}>{col.title}</h3>
              <ul style={styles.footerUl}>
                {col.links.map((link) => (
                  <li key={link.label} style={styles.footerLi}>
                    {link.to ? (
                      <Link to={link.to} style={styles.footerLink}>
                        {link.label}
                      </Link>
                    ) : (
                      <a href="#" style={styles.footerLink}>
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={styles.footerBottom}>
          <p>&copy; 2026 Bk Group. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
