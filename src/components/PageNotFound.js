import React from "react";
import { Link } from "react-router-dom";
import SeoHead from "./SeoHead";
import { useLanguage } from "../context/LanguageContext";

export default function PageNotFound() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  return (
    <section className="site-section">
      <SeoHead
        title={isTa ? "பக்கம் கிடைக்கவில்லை" : "Page Not Found | Prof. Dr. Subathra Chelladurai"}
      />
      <div className="site-container" style={{ textAlign: "center", padding: "48px 20px" }}>
        <div className="section-eyebrow" style={{ justifyContent: "center" }}>
          404
        </div>
        <h1 className="section-title">
          {isTa ? "நீங்கள் தேடும் பக்கம் கிடைக்கவில்லை" : "Page Not Found"}
        </h1>
        <p className="section-lead" style={{ margin: "0 auto 28px" }}>
          {isTa
            ? "இந்த இணைப்பு மாற்றப்பட்டிருக்கலாம் அல்லது இல்லாமல் இருக்கலாம்."
            : "The page you are looking for may have moved or does not exist."}
        </p>
        <Link to="/" className="btn-orange">
          {isTa ? "முகப்புப் பக்கத்திற்குச் செல்ல" : "Return to Home"}
        </Link>
      </div>
    </section>
  );
}
