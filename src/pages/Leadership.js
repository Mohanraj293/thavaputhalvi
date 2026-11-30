import React from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import SeoHead from "../components/SeoHead";
import { useLanguage } from "../context/LanguageContext";
import { SITE_CONTENT } from "../data/siteContent";

export default function Leadership() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];
  const { leadership } = content;

  return (
    <>
      <SeoHead
        title={content.seo.leadership.title}
        description={content.seo.leadership.description}
      />
      <PageBanner
        eyebrow={leadership.eyebrow}
        title={leadership.title}
        lead={leadership.lead}
      />

      <section className="site-section">
        <div className="site-container">
          <div className="section-eyebrow">{content.brand.brandLine}</div>
          <h2 className="section-title">{leadership.commitmentsTitle}</h2>

          <div className="grid-3" style={{ marginTop: "28px" }}>
            {leadership.commitments.map((item) => (
              <article key={item.number} className="editorial-card">
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.8rem",
                    fontWeight: 700,
                    color: "#e87518",
                    lineHeight: 1,
                    marginBottom: "10px",
                  }}
                >
                  {item.number}
                </span>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section-alt">
        <div className="site-container">
          <div className="section-eyebrow">Training & Facilitation</div>
          <h2 className="section-title">{leadership.expertiseTitle}</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "16px",
              marginTop: "24px",
            }}
          >
            {leadership.expertise.map((area, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid var(--border-subtle)",
                  borderLeft: "4px solid #e87518",
                  borderRadius: "var(--radius-sm)",
                  padding: "16px 18px",
                  fontWeight: 600,
                  color: "#171717",
                }}
              >
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section-dark">
        <div className="site-container" style={{ textAlign: "center", maxWidth: "760px" }}>
          <h2 className="section-title">{leadership.ctaTitle}</h2>
          <p className="section-lead" style={{ margin: "0 auto 26px" }}>
            {leadership.ctaText}
          </p>
          <Link to="/contact?enquiry=speaking" className="btn-orange">
            {leadership.ctaButton}
          </Link>
        </div>
      </section>
    </>
  );
}
