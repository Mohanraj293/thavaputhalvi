import React from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import SeoHead from "../components/SeoHead";
import { useLanguage } from "../context/LanguageContext";
import { SITE_CONTENT } from "../data/siteContent";

export default function Impact() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];
  const { impact } = content;

  return (
    <>
      <SeoHead title={content.seo.impact.title} description={content.seo.impact.description} />
      <PageBanner eyebrow={impact.eyebrow} title={impact.title} lead={impact.lead} />

      <section className="site-section">
        <div className="site-container">
          <div
            style={{
              backgroundColor: "var(--brand-orange-tint)",
              borderLeft: "4px solid var(--brand-orange)",
              padding: "16px 20px",
              borderRadius: "0 var(--radius-sm) var(--radius-sm) 0",
              marginBottom: "32px",
              color: "#2e2e2e",
              fontSize: "0.95rem",
            }}
          >
            {impact.notice}
          </div>

          <div className="grid-4">
            {impact.metrics.map((metric, idx) => (
              <article key={idx} className="impact-card">
                <div>
                  <div className="impact-figure">{metric.figure}</div>
                  <p className="impact-desc">{metric.desc}</p>
                </div>
                <Link to={metric.linkTo} className="impact-evidence-link">
                  {metric.linkLabel} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
