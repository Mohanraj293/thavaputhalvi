import React from "react";
import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { useLanguage } from "../context/LanguageContext";
import { SITE_CONTENT } from "../data/siteContent";
import { PUBLICATIONS } from "../data/publicationsData";
import portraitImg from "../assets/nivagam-images/image3.png";

export default function Home() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];
  const featuredPubs = PUBLICATIONS.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <SeoHead title={content.seo.home.title} description={content.seo.home.description} />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="site-container hero-grid">
          <div>
            <div className="section-eyebrow">{content.brand.brandLine}</div>
            <p className="hero-name">{content.brand.name}</p>
            <h1 className="hero-headline">{content.brand.headline}</h1>
            <p className="hero-descriptor">{content.brand.descriptor}</p>
            <p className="hero-summary">{content.home.heroSummary}</p>
            <div className="hero-cta-group">
              <Link to="/about" className="btn-orange">
                {content.home.heroButtons.journey}
              </Link>
              <Link to="/initiatives" className="btn-outline-light-custom">
                {content.home.heroButtons.initiatives}
              </Link>
              <Link to="/contact?enquiry=speaking" className="btn-outline-light-custom">
                {content.home.heroButtons.speak}
              </Link>
            </div>
          </div>

          <div className="hero-portrait-frame">
            <img
              src={portraitImg}
              alt={content.brand.name}
              loading="eager"
            />
            <div className="hero-portrait-caption">
              <strong>{content.brand.name}</strong>
              <div style={{ color: "#e87518", fontSize: "0.8rem", marginTop: "2px" }}>
                {content.brand.location}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="site-section">
        <div className="site-container" style={{ maxWidth: "880px" }}>
          <div className="section-eyebrow">{content.home.introEyebrow}</div>
          <h2 className="section-title">{content.home.introTitle}</h2>
          <p style={{ fontSize: "1.1rem", color: "#2e2e2e" }}>
            {content.home.introParagraph}
          </p>
          <blockquote className="editorial-quote">
            {content.brand.coreMessage}
          </blockquote>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="site-section site-section-alt">
        <div className="site-container">
          <div className="section-eyebrow">{content.home.pillarsEyebrow}</div>
          <h2 className="section-title">{content.home.pillarsTitle}</h2>
          <div className="grid-3" style={{ marginTop: "28px" }}>
            {content.home.pillars.map((pillar, idx) => (
              <article key={idx} className="editorial-card">
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "#b95306",
                    letterSpacing: "0.1em",
                    marginBottom: "8px",
                  }}
                >
                  0{idx + 1}
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Initiatives */}
      <section className="site-section">
        <div className="site-container">
          <div className="section-eyebrow">{content.home.initiativesEyebrow}</div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
              marginBottom: "28px",
            }}
          >
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              {content.home.initiativesTitle}
            </h2>
            <Link to="/initiatives" className="btn-outline-dark-custom">
              {content.home.initiativesCta}
            </Link>
          </div>
          <div className="grid-3">
            {content.home.featuredInitiatives.map((item) => (
              <article key={item.id} className="editorial-card">
                <h3>{item.title}</h3>
                <p style={{ marginBottom: "18px" }}>{item.text}</p>
                <Link
                  to={`/initiatives#${item.id}`}
                  style={{
                    marginTop: "auto",
                    fontWeight: 700,
                    fontSize: "0.86rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {content.home.initiativesCta} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Publications */}
      <section className="site-section site-section-alt">
        <div className="site-container">
          <div className="section-eyebrow">{content.home.featuredPubEyebrow}</div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
              marginBottom: "28px",
            }}
          >
            <div>
              <h2 className="section-title">{content.home.featuredPubTitle}</h2>
              <p className="section-lead" style={{ marginBottom: 0 }}>
                {content.home.featuredPubLead}
              </p>
            </div>
            <Link to="/publications" className="btn-outline-dark-custom">
              {content.home.featuredPubCta}
            </Link>
          </div>

          <div className="grid-4">
            {featuredPubs.map((pub) => (
              <article key={pub.id} className="pub-card">
                <div className="pub-cover-wrap">
                  <img src={pub.label} alt={pub.title} loading="lazy" />
                </div>
                <div className="pub-body">
                  <div className="pub-meta">
                    <span className="pub-badge">
                      {content.publications.categoryLabels[pub.category] || pub.category}
                    </span>
                    {pub.dateLabel && <span className="pub-year">{pub.dateLabel}</span>}
                  </div>
                  <h3 className="pub-title">{pub.title}</h3>
                  <a
                    href={pub.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pub-action"
                  >
                    {content.publications.readPdf} →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="site-section site-section-dark">
        <div className="site-container" style={{ textAlign: "center", maxWidth: "820px" }}>
          <div className="section-eyebrow" style={{ justifyContent: "center" }}>
            {content.brand.brandLine}
          </div>
          <h2 className="section-title" style={{ marginBottom: "28px" }}>
            {content.home.ctaTitle}
          </h2>
          <div className="hero-cta-group" style={{ justifyContent: "center" }}>
            <Link to="/contact?enquiry=speaking" className="btn-orange">
              {content.home.ctaButtons.speak}
            </Link>
            <Link to="/contact?enquiry=collaboration" className="btn-outline-light-custom">
              {content.home.ctaButtons.collaborate}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
