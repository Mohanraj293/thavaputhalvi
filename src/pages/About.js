import React from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import SeoHead from "../components/SeoHead";
import { useLanguage } from "../context/LanguageContext";
import { SITE_CONTENT } from "../data/siteContent";
import portraitImg from "../assets/nivagam-images/image3.png";

export default function About() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];
  const { about } = content;

  return (
    <>
      <SeoHead title={content.seo.about.title} description={content.seo.about.description} />
      <PageBanner eyebrow={about.eyebrow} title={about.title} lead={about.lead} />

      <section className="site-section">
        <div className="site-container">
          <div className="grid-2" style={{ alignItems: "start", gap: "42px" }}>
            <div>
              {about.bioParagraphs.map((para, idx) => (
                <p key={idx} style={{ fontSize: "1.04rem", color: "#2e2e2e" }}>
                  {para}
                </p>
              ))}
              <blockquote className="editorial-quote">{about.quote}</blockquote>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "24px" }}>
                <Link to="/leadership" className="btn-orange">
                  {content.nav[2].label}
                </Link>
                <Link to="/initiatives" className="btn-outline-dark-custom">
                  {content.nav[3].label}
                </Link>
              </div>
            </div>

            <div
              className="editorial-card"
              style={{
                backgroundColor: "#171717",
                color: "#ffffff",
                alignItems: "center",
                textAlign: "center",
                padding: "32px 24px",
              }}
            >
              <img
                src={portraitImg}
                alt={content.brand.name}
                style={{ width: "260px", maxWidth: "100%", height: "auto", marginBottom: "18px" }}
              />
              <h3 style={{ color: "#ffffff", marginBottom: "6px" }}>{content.brand.name}</h3>
              <p style={{ color: "#e87518", fontWeight: 600, fontSize: "0.92rem", marginBottom: "8px" }}>
                {content.brand.descriptor}
              </p>
              <p style={{ color: "#d4d4d4", fontSize: "0.88rem" }}>{content.brand.location}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section site-section-alt">
        <div className="site-container grid-2">
          <div className="editorial-card">
            <div className="section-eyebrow">Education</div>
            <h2 style={{ fontSize: "1.6rem", marginBottom: "18px" }}>
              {about.qualificationsTitle}
            </h2>
            <ul style={{ paddingLeft: "20px", margin: 0, color: "#2e2e2e" }}>
              {about.qualifications.map((q, i) => (
                <li key={i} style={{ marginBottom: "10px", fontWeight: 500 }}>
                  {q}
                </li>
              ))}
            </ul>
          </div>

          <div className="editorial-card">
            <div className="section-eyebrow">Positions & Service</div>
            <h2 style={{ fontSize: "1.6rem", marginBottom: "18px" }}>{about.rolesTitle}</h2>
            <ul style={{ paddingLeft: "20px", margin: 0, color: "#2e2e2e" }}>
              {about.roles.map((role, i) => (
                <li key={i} style={{ marginBottom: "10px" }}>
                  {role}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
