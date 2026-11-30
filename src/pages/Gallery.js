import React, { useEffect, useState } from "react";
import PageBanner from "../components/PageBanner";
import SeoHead from "../components/SeoHead";
import { useLanguage } from "../context/LanguageContext";
import { SITE_CONTENT } from "../data/siteContent";
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from "../data/galleryData";

export default function Gallery() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];
  const { gallery } = content;

  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    activeCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % visibleItems.length);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) => (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  return (
    <>
      <SeoHead
        title={content.seo.gallery.title}
        description={content.seo.gallery.description}
      />
      <PageBanner
        eyebrow={gallery.eyebrow}
        title={gallery.title}
        lead={gallery.lead}
      />

      <section className="site-section">
        <div className="site-container">
          <div className="filter-bar" role="tablist" aria-label="Gallery categories">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`pill-btn ${activeCategory === cat ? "active" : ""}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
              >
                {cat === "all" ? gallery.allLabel : cat}
              </button>
            ))}
          </div>

          {visibleItems.length === 0 ? (
            <div className="editorial-card" style={{ padding: "32px 24px" }}>
              <p style={{ marginBottom: 0 }}>{gallery.categoryNote}</p>
            </div>
          ) : (
            <>
              <p style={{ fontSize: "0.9rem", color: "#6b6b6b", marginBottom: "20px" }}>
                {gallery.categoryNote}
              </p>
              <div className="gallery-grid">
                {visibleItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className="gallery-tile"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={lang === "ta" ? item.altTa : item.altEn}
                  >
                    <img
                      src={item.src}
                      alt={lang === "ta" ? item.altTa : item.altEn}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {lightboxIndex !== null && visibleItems[lightboxIndex] && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={visibleItems[lightboxIndex].src}
              alt={
                lang === "ta"
                  ? visibleItems[lightboxIndex].altTa
                  : visibleItems[lightboxIndex].altEn
              }
            />
            <div className="lightbox-controls">
              <button
                type="button"
                className="btn-outline-light-custom"
                style={{ padding: "8px 16px" }}
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                  )
                }
              >
                ← {gallery.prev}
              </button>
              <span style={{ fontSize: "0.9rem" }}>
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
              <button
                type="button"
                className="btn-outline-light-custom"
                style={{ padding: "8px 16px" }}
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                }
              >
                {gallery.next} →
              </button>
              <button
                type="button"
                className="btn-orange"
                style={{ padding: "8px 16px" }}
                onClick={() => setLightboxIndex(null)}
              >
                {gallery.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
