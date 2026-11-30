import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { PUBLIC_CONTACT, SITE_CONTENT } from "../data/siteContent";

export default function Footer() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];

  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-grid">
          <div>
            <h2 className="footer-heading">{content.brand.name}</h2>
            <p style={{ marginBottom: "14px", maxWidth: "420px" }}>
              {content.footer.tagline}
            </p>
            <p style={{ fontSize: "0.86rem", color: "#a3a3a3", marginBottom: "18px" }}>
              {content.footer.trustNote}
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <a
                className="social-pill"
                href={PUBLIC_CONTACT.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f" aria-hidden="true" />
              </a>
              <a
                className="social-pill"
                href={PUBLIC_CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp" aria-hidden="true" />
              </a>
              <a
                className="social-pill"
                href={PUBLIC_CONTACT.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <i className="fab fa-youtube" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="footer-heading">{content.footer.quickLinksTitle}</h2>
            <ul className="footer-links">
              {content.nav.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">{content.footer.connectTitle}</h2>
            <ul className="footer-links">
              <li>
                <a href={PUBLIC_CONTACT.mobileHref}>{PUBLIC_CONTACT.mobileDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${PUBLIC_CONTACT.emailPrimary}`}>
                  {PUBLIC_CONTACT.emailPrimary}
                </a>
              </li>
              <li style={{ color: "#d4d4d4", fontSize: "0.92rem" }}>
                {content.brand.location}
              </li>
            </ul>
            <div style={{ marginTop: "18px" }}>
              <Link to="/contact" className="btn-orange" style={{ padding: "10px 18px", fontSize: "0.8rem" }}>
                {content.home.heroButtons.speak}
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {content.footer.copyright}
          </span>
          <span>{content.brand.brandLine}</span>
        </div>
      </div>
    </footer>
  );
}
