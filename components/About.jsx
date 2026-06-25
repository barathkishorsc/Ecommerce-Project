import React from "react";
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
    position: "relative",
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
  pageTitle: {
    textAlign: "center",
    marginTop: "2rem",
  },
  bodyText: {
    maxWidth: "800px",
    margin: "1rem auto",
    textAlign: "center",
    fontSize: "1.1rem",
    lineHeight: 1.8,
    padding: "0 1.5rem",
  },
  footer: {
    background: "#2c3e50",
    color: "#ffffff",
    padding: "3rem 2rem",
    marginTop: "3rem",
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

const aboutParagraphs = [
  "Welcome to Super Mart, your one-stop destination for all your daily needs. We are committed to providing a wide range of high-quality products at affordable prices, all under one roof. Our store offers a comprehensive selection across multiple categories, including fresh groceries, fruits and vegetables, dairy and bakery items, household essentials, personal care and cosmetics, electronics and appliances, clothing and apparel, stationery, toys, and home decor. Whatever you're looking for, you'll find it on our shelves.",
  "We believe in making shopping convenient and enjoyable for every customer. Our clean, well-organized aisles, friendly staff, and efficient checkout process ensure that your shopping experience is smooth and hassle-free.",
  "Quality and trust are at the heart of everything we do. We work closely with reliable suppliers and brands to ensure that every product we stock meets the highest standards of freshness and quality. Our team regularly checks stock for freshness and proper storage, especially for perishable items, so you can shop with confidence.",
  "At Super Mart, we don't just sell products — we build relationships. We value every customer who walks through our doors and strive to exceed expectations with every visit. Our mission is to be the most trusted and preferred shopping destination in the community, known for our variety, value, and exceptional service.",
  "Thank you for choosing Super Mart. We look forward to serving you and making your shopping experience a delightful one. Visit us today and discover the difference!",
];

const footerColumns = [
  {
    title: "About Us",
    links: [
      { label: "Our Story", to: "/about" },
      { label: "Careers", to: null },
      { label: "Press", to: null },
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

export default function About() {
  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <Link to="/" style={styles.logo}>
            Bk <span style={styles.logoAccent}>Super Mart</span>
          </Link>
          <nav style={styles.nav}>
            <Link to="/products" style={styles.navLink}>
              Products
            </Link>
            <Link to="/contact" style={styles.navLink}>
              Contact
            </Link>
            <Link to="/register" style={styles.navLink}>
              Register
            </Link>
            <Link to="/login" style={styles.navLink}>
              Login
            </Link>
            <div style={styles.cartIcon}>3</div>
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <h1 style={styles.pageTitle}>About Us</h1>
      <div style={styles.bodyText}>
        {aboutParagraphs.map((paragraph, idx) => (
          <p key={idx} style={{ marginBottom: idx < aboutParagraphs.length - 1 ? "1.5rem" : 0 }}>
            {paragraph}
          </p>
        ))}
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          {footerColumns.map((col) => (
            <div key={col.title} className="footer-section">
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
