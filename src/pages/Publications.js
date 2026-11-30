import React, { useMemo, useState } from "react";
import PageBanner from "../components/PageBanner";
import SeoHead from "../components/SeoHead";
import { useLanguage } from "../context/LanguageContext";
import { SITE_CONTENT } from "../data/siteContent";
import { PUBLICATIONS, PUBLICATION_CATEGORIES } from "../data/publicationsData";

export default function Publications() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];
  const { publications: pubText } = content;

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedYear, setSelectedYear] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const availableYears = useMemo(() => {
    const years = Array.from(
      new Set(PUBLICATIONS.map((p) => p.year).filter(Boolean))
    ).sort((a, b) => Number(b) - Number(a));
    return years;
  }, []);

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PUBLICATIONS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesYear = selectedYear === "all" || item.year === selectedYear;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.isbn && item.isbn.toLowerCase().includes(q)) ||
        (item.dateLabel && item.dateLabel.toLowerCase().includes(q));
      return matchesCategory && matchesYear && matchesQuery;
    });
  }, [selectedCategory, selectedYear, searchQuery]);

  return (
    <>
      <SeoHead
        title={content.seo.publications.title}
        description={content.seo.publications.description}
      />
      <PageBanner
        eyebrow={pubText.eyebrow}
        title={pubText.title}
        lead={pubText.lead}
      />

      <section className="site-section">
        <div className="site-container">
          {/* Category Filter Pills */}
          <div className="filter-bar" role="tablist" aria-label="Publication categories">
            {PUBLICATION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`pill-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {pubText.categoryLabels[cat] || cat}
              </button>
            ))}
          </div>

          {/* Search and Year Filter */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 220px",
              gap: "14px",
              marginBottom: "28px",
            }}
          >
            <input
              type="search"
              className="search-input"
              aria-label={pubText.searchPlaceholder}
              placeholder={pubText.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="select-input"
              aria-label={pubText.allYears}
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="all">{pubText.allYears}</option>
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          {filteredPublications.length === 0 ? (
            <div
              className="editorial-card"
              style={{ textAlign: "center", padding: "40px 24px" }}
            >
              <p style={{ marginBottom: 0 }}>{pubText.emptyMessage}</p>
            </div>
          ) : (
            <div className="grid-4">
              {filteredPublications.map((pub) => (
                <article key={pub.id} className="pub-card">
                  <div className="pub-cover-wrap">
                    <img src={pub.label} alt={pub.title} loading="lazy" />
                  </div>
                  <div className="pub-body">
                    <div className="pub-meta">
                      <span className="pub-badge">
                        {pubText.categoryLabels[pub.category] || pub.category}
                      </span>
                      {pub.dateLabel && (
                        <span className="pub-year">{pub.dateLabel}</span>
                      )}
                    </div>
                    <h2 className="pub-title">{pub.title}</h2>
                    {pub.isbn && (
                      <p
                        style={{
                          fontSize: "0.78rem",
                          color: "#6b6b6b",
                          marginBottom: "10px",
                        }}
                      >
                        ISBN: {pub.isbn}
                      </p>
                    )}
                    <a
                      href={pub.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pub-action"
                    >
                      {pubText.readPdf} →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
