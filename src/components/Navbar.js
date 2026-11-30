import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { SITE_CONTENT } from "../data/siteContent";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const content = SITE_CONTENT[lang];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-container site-nav-inner">
        <NavLink to="/" className="site-brand" onClick={handleLinkClick}>
          <span className="site-brand-name">{content.brand.shortName}</span>
          <span className="site-brand-tag">{content.brand.headline}</span>
        </NavLink>

        <nav aria-label="Primary navigation">
          <ul className={`site-nav-links ${menuOpen ? "open" : ""}`}>
            {content.nav.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={Boolean(item.end)}
                  className={({ isActive }) =>
                    `site-nav-link ${isActive ? "active" : ""}`
                  }
                  onClick={handleLinkClick}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <div className="lang-toggle" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={`lang-toggle-btn ${lang === "en" ? "active" : ""}`}
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-toggle-btn ${lang === "ta" ? "active" : ""}`}
              onClick={() => setLang("ta")}
              aria-pressed={lang === "ta"}
            >
              தமிழ்
            </button>
          </div>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
