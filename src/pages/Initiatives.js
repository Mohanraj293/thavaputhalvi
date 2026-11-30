import React from "react";
import PageBanner from "../components/PageBanner";
import SeoHead from "../components/SeoHead";
import { useLanguage } from "../context/LanguageContext";
import { SITE_CONTENT } from "../data/siteContent";
import thavaputhalviLogo from "../assets/home-images/THAVAPUTHALVI  LOGO.png";
import awcedLogo from "../assets/pengal-amaippu-images/image2.png";
import trustLogo from "../assets/nivagam-images/image1.png";

export default function Initiatives() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];
  const { initiatives } = content;

  return (
    <>
      <SeoHead
        title={content.seo.initiatives.title}
        description={content.seo.initiatives.description}
      />
      <PageBanner
        eyebrow={initiatives.eyebrow}
        title={initiatives.title}
        lead={initiatives.lead}
      />

      {/* THAVAPUTHALVI */}
      <section id="thavaputhalvi" className="site-section">
        <div className="site-container">
          <div className="grid-2" style={{ alignItems: "center", gap: "36px" }}>
            <div>
              <div className="section-eyebrow">01 • Mission</div>
              <h2 className="section-title">{initiatives.thavaputhalvi.title}</h2>
              <p style={{ fontWeight: 700, color: "#b95306", fontSize: "1.05rem" }}>
                {initiatives.thavaputhalvi.tagline}
              </p>
              <p style={{ color: "#2e2e2e" }}>{initiatives.thavaputhalvi.description}</p>
              <h3 style={{ fontSize: "1.15rem", marginTop: "22px", marginBottom: "10px" }}>
                {initiatives.thavaputhalvi.areasTitle}
              </h3>
              <ul style={{ paddingLeft: "20px", color: "#2e2e2e" }}>
                {initiatives.thavaputhalvi.areas.map((area, idx) => (
                  <li key={idx} style={{ marginBottom: "6px" }}>
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="editorial-card" style={{ alignItems: "center", textAlign: "center" }}>
              <img
                src={thavaputhalviLogo}
                alt="THAVAPUTHALVI Logo"
                style={{ width: "180px", height: "180px", objectFit: "contain", marginBottom: "16px" }}
              />
              <img
                src={awcedLogo}
                alt="AWECD Logo"
                style={{ width: "160px", height: "160px", objectFit: "contain", marginBottom: "14px" }}
              />
              <h3 style={{ fontSize: "1.1rem" }}>{initiatives.thavaputhalvi.awcedTitle}</h3>
              <p style={{ fontSize: "0.94rem", marginBottom: "14px" }}>
                {initiatives.thavaputhalvi.awcedGoal}
              </p>
              <ul style={{ textAlign: "left", paddingLeft: "18px", fontSize: "0.9rem", color: "#4a4a4a", margin: 0 }}>
                {initiatives.thavaputhalvi.awcedObjectives.map((obj, idx) => (
                  <li key={idx} style={{ marginBottom: "5px" }}>
                    {obj}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WE THE CHANGE MOVEMENT */}
      <section id="we-the-change" className="site-section site-section-dark">
        <div className="site-container">
          <div className="section-eyebrow">02 • Movement</div>
          <h2 className="section-title">{initiatives.weTheChange.title}</h2>
          <p
            style={{
              display: "inline-block",
              backgroundColor: "#e87518",
              color: "#171717",
              fontWeight: 700,
              padding: "8px 16px",
              borderRadius: "6px",
              letterSpacing: "0.06em",
              marginBottom: "18px",
            }}
          >
            {initiatives.weTheChange.framework}
          </p>
          <p className="section-lead">{initiatives.weTheChange.description}</p>
          <h3 style={{ fontSize: "1.2rem", marginBottom: "16px" }}>
            {initiatives.weTheChange.pillarsTitle}
          </h3>
          <div className="grid-3">
            {initiatives.weTheChange.pillars.map((pillar, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#222222",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderTop: "3px solid #e87518",
                  borderRadius: "10px",
                  padding: "18px 20px",
                  fontWeight: 600,
                  color: "#ffffff",
                }}
              >
                {pillar}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OF BY & FOR YOU TRUST */}
      <section id="trust" className="site-section site-section-alt">
        <div className="site-container">
          <div className="grid-2" style={{ alignItems: "start", gap: "36px" }}>
            <div>
              <div className="section-eyebrow">03 • Trust & Governance</div>
              <h2 className="section-title">{initiatives.trust.title}</h2>
              <p style={{ fontWeight: 600, color: "#4a4a4a", marginBottom: "14px" }}>
                {initiatives.trust.tamilTitle}
              </p>
              <p style={{ color: "#2e2e2e" }}>{initiatives.trust.description}</p>

              <h3 style={{ fontSize: "1.15rem", marginTop: "22px", marginBottom: "10px" }}>
                {initiatives.trust.activitiesTitle}
              </h3>
              <ul style={{ paddingLeft: "20px", color: "#2e2e2e" }}>
                {initiatives.trust.activities.map((act, idx) => (
                  <li key={idx} style={{ marginBottom: "6px" }}>
                    {act}
                  </li>
                ))}
              </ul>
            </div>

            <div className="editorial-card">
              <div style={{ textAlign: "center", marginBottom: "18px" }}>
                <img
                  src={trustLogo}
                  alt="OF BY & FOR YOU TRUST Logo"
                  style={{ width: "140px", height: "140px", objectFit: "contain" }}
                />
              </div>
              <dl style={{ margin: 0 }}>
                {initiatives.trust.details.map((row, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "10px 0",
                      borderBottom:
                        idx < initiatives.trust.details.length - 1
                          ? "1px solid var(--border-subtle)"
                          : "none",
                    }}
                  >
                    <dt style={{ fontSize: "0.78rem", textTransform: "uppercase", color: "#6b6b6b" }}>
                      {row.label}
                    </dt>
                    <dd style={{ margin: "2px 0 0", fontWeight: 600, color: "#171717" }}>
                      {row.value.startsWith("http") ? (
                        <a href={row.value} target="_blank" rel="noreferrer">
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
