import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import SeoHead from "../components/SeoHead";
import { useLanguage } from "../context/LanguageContext";
import { SITE_CONTENT } from "../data/siteContent";
import { EDITORIAL_BOARD, MAGAZINE_ISSUES } from "../data/magazineData";

export default function Media() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];
  const { media } = content;
  const [showBoard, setShowBoard] = useState(false);

  return (
    <>
      <SeoHead title={content.seo.media.title} description={content.seo.media.description} />
      <PageBanner eyebrow={media.eyebrow} title={media.title} lead={media.lead} />

      {/* Independent News Coverage */}
      <section className="site-section">
        <div className="site-container">
          <div className="section-eyebrow">Press & Independent Reporting</div>
          <h2 className="section-title">{media.newsTitle}</h2>
          <div
            className="editorial-card"
            style={{
              backgroundColor: "var(--brand-orange-tint)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <p style={{ color: "#171717", marginBottom: 0 }}>{media.newsNote}</p>
          </div>
        </div>
      </section>

      {/* Official Channels */}
      <section className="site-section site-section-alt">
        <div className="site-container">
          <div className="section-eyebrow">Video & Public Profiles</div>
          <h2 className="section-title">{media.channelsTitle}</h2>
          <div className="grid-2" style={{ marginTop: "24px" }}>
            {media.channels.map((ch, idx) => (
              <article key={idx} className="editorial-card">
                <h3>{ch.name}</h3>
                <p style={{ marginBottom: "18px" }}>{ch.desc}</p>
                <a
                  href={ch.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-orange"
                  style={{ alignSelf: "flex-start" }}
                >
                  {ch.cta}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THAVAPUTHALVI Quarterly Tamil Magazine */}
      <section id="magazine" className="site-section">
        <div className="site-container">
          <div className="section-eyebrow">Self-Published Periodical</div>
          <h2 className="section-title">{media.magazineTitle}</h2>
          <p className="section-lead">{media.magazineDesc}</p>

          <div className="grid-4">
            {MAGAZINE_ISSUES.map((issue) => (
              <article key={issue.title} className="pub-card">
                <div className="pub-cover-wrap">
                  <img src={issue.cover} alt={issue.title} loading="lazy" />
                </div>
                <div className="pub-body">
                  <div className="pub-meta">
                    <span className="pub-badge">Tamil Quarterly</span>
                    <span className="pub-year">{issue.year}</span>
                  </div>
                  <h3 className="pub-title">{issue.title}</h3>
                  <a
                    href={issue.url}
                    target="_blank"
                    rel="noreferrer"
                    className="pub-action"
                  >
                    {media.readIssue} →
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div id="editorial-board" style={{ marginTop: "42px" }}>
            <button
              type="button"
              className="btn-outline-dark-custom"
              aria-expanded={showBoard}
              onClick={() => setShowBoard((prev) => !prev)}
            >
              {media.boardTitle} ({EDITORIAL_BOARD.length}) {showBoard ? "▲" : "▼"}
            </button>

            {showBoard && (
              <div className="grid-2" style={{ marginTop: "24px" }}>
                {EDITORIAL_BOARD.map((member, idx) => (
                  <div
                    key={idx}
                    className="editorial-card"
                    style={{ padding: "18px 20px" }}
                  >
                    <h3 style={{ fontSize: "1.05rem", marginBottom: "4px" }}>
                      {member.name}
                    </h3>
                    {member.qualification && (
                      <p
                        style={{
                          fontSize: "0.84rem",
                          fontWeight: 600,
                          color: "#b95306",
                          marginBottom: "6px",
                        }}
                      >
                        {member.qualification}
                      </p>
                    )}
                    <p style={{ fontSize: "0.92rem" }}>{member.role}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
