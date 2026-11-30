import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import SeoHead from "../components/SeoHead";
import { useLanguage } from "../context/LanguageContext";
import { PUBLIC_CONTACT, SITE_CONTENT } from "../data/siteContent";

export default function Contact() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];
  const { contact } = content;
  const [searchParams] = useSearchParams();

  const initialEnquiryType = useMemo(() => {
    const param = searchParams.get("enquiry");
    if (param === "speaking") return contact.enquiryTypes[0];
    if (param === "collaboration") return contact.enquiryTypes[1];
    return contact.enquiryTypes[0];
  }, [searchParams, contact.enquiryTypes]);

  const [formState, setFormState] = useState({
    name: "",
    organisation: "",
    email: "",
    enquiryType: initialEnquiryType,
    message: "",
    humanAnswer: "",
    websiteHoneypot: "",
  });

  const [challenge] = useState(() => {
    const a = 4;
    const b = 3;
    return { prompt: `${a} + ${b}`, expected: String(a + b) };
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[${formState.enquiryType}] Website Enquiry from ${formState.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nOrganisation: ${formState.organisation}\nEmail: ${formState.email}\nEnquiry Type: ${formState.enquiryType}\n\nMessage:\n${formState.message}`
    );
    return `mailto:${PUBLIC_CONTACT.emailPrimary}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    // Honeypot trap for automated spam bots
    if (formState.websiteHoneypot.trim() !== "") {
      return;
    }

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setErrorMsg(
        lang === "ta"
          ? "பெயர், மின்னஞ்சல் மற்றும் செய்தி ஆகியவற்றை நிரப்பவும்."
          : "Please complete your name, email address, and message."
      );
      return;
    }

    if (formState.humanAnswer.trim() !== challenge.expected) {
      setErrorMsg(
        lang === "ta"
          ? "ஸ்பேம் பாதுகாப்பு கேள்விக்கான விடை தவறானது."
          : "Please enter the correct answer for the spam protection check."
      );
      return;
    }

    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title={content.seo.contact.title}
        description={content.seo.contact.description}
      />
      <PageBanner
        eyebrow={contact.eyebrow}
        title={contact.title}
        lead={contact.lead}
      />

      <section className="site-section">
        <div className="site-container grid-2" style={{ alignItems: "start", gap: "36px" }}>
          {/* Contact Details */}
          <div>
            <div className="editorial-card" style={{ marginBottom: "24px" }}>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "18px" }}>
                {contact.detailsTitle}
              </h2>

              <div style={{ marginBottom: "16px" }}>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#b95306", textTransform: "uppercase" }}>
                  {contact.mobileLabel}
                </div>
                <a href={PUBLIC_CONTACT.mobileHref} style={{ fontWeight: 600, color: "#171717" }}>
                  {PUBLIC_CONTACT.mobileDisplay}
                </a>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#b95306", textTransform: "uppercase" }}>
                  {contact.emailLabel}
                </div>
                <a
                  href={`mailto:${PUBLIC_CONTACT.emailPrimary}`}
                  style={{ fontWeight: 600, color: "#171717" }}
                >
                  {PUBLIC_CONTACT.emailPrimary}
                </a>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#b95306", textTransform: "uppercase" }}>
                  {contact.locationLabel}
                </div>
                <div style={{ fontWeight: 600, color: "#171717" }}>
                  {content.brand.location}
                </div>
              </div>

              <div>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#b95306", textTransform: "uppercase" }}>
                  {contact.addressLabel}
                </div>
                {contact.addressLines.map((line, i) => (
                  <div key={i} style={{ color: "#4a4a4a", fontSize: "0.94rem" }}>
                    {line}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <iframe
                title="Nagercoil Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.2157156095545!2d77.42201881410064!3d8.18101160394669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04f0df586f9397%3A0x5f1c37da9aa6f9d0!2sTelecome%20Office!5e0!3m2!1sen!2sin!4v1597918697408!5m2!1sen!2sin"
                width="100%"
                height="280"
                style={{ border: 0, display: "block" }}
                loading="lazy"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="editorial-card">
            <h2 style={{ fontSize: "1.5rem", marginBottom: "18px" }}>
              {contact.formTitle}
            </h2>

            {submitted ? (
              <div
                style={{
                  backgroundColor: "var(--brand-orange-tint)",
                  border: "1px solid var(--brand-orange)",
                  borderRadius: "var(--radius-sm)",
                  padding: "20px",
                }}
              >
                <p style={{ color: "#171717", fontWeight: 600 }}>
                  {contact.successMessage}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <a href={buildMailtoHref()} className="btn-orange">
                    {contact.mailtoButton}
                  </a>
                  <a
                    href={PUBLIC_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-dark-custom"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form
                name="enquiry"
                method="POST"
                data-netlify="true"
                netlify-honeypot="websiteHoneypot"
                onSubmit={handleSubmit}
                noValidate
              >
                {/* Hidden Honeypot */}
                <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
                  <label htmlFor="websiteHoneypot">Leave blank</label>
                  <input
                    id="websiteHoneypot"
                    name="websiteHoneypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formState.websiteHoneypot}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label htmlFor="name" style={{ fontWeight: 600, display: "block", marginBottom: "6px" }}>
                    {contact.fields.name} *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="form-control-custom"
                    value={formState.name}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label htmlFor="organisation" style={{ fontWeight: 600, display: "block", marginBottom: "6px" }}>
                    {contact.fields.organisation}
                  </label>
                  <input
                    id="organisation"
                    name="organisation"
                    type="text"
                    className="form-control-custom"
                    value={formState.organisation}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label htmlFor="email" style={{ fontWeight: 600, display: "block", marginBottom: "6px" }}>
                    {contact.fields.email} *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="form-control-custom"
                    value={formState.email}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label htmlFor="enquiryType" style={{ fontWeight: 600, display: "block", marginBottom: "6px" }}>
                    {contact.fields.enquiryType}
                  </label>
                  <select
                    id="enquiryType"
                    name="enquiryType"
                    className="select-input"
                    value={formState.enquiryType}
                    onChange={handleChange}
                  >
                    {contact.enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label htmlFor="message" style={{ fontWeight: 600, display: "block", marginBottom: "6px" }}>
                    {contact.fields.message} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    className="form-control-custom"
                    value={formState.message}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label htmlFor="humanAnswer" style={{ fontWeight: 600, display: "block", marginBottom: "6px" }}>
                    {contact.fields.humanCheck} {challenge.prompt} *
                  </label>
                  <input
                    id="humanAnswer"
                    name="humanAnswer"
                    type="text"
                    required
                    className="form-control-custom"
                    style={{ maxWidth: "140px" }}
                    value={formState.humanAnswer}
                    onChange={handleChange}
                  />
                </div>

                {errorMsg && (
                  <p role="alert" style={{ color: "#b91c1c", fontWeight: 600, marginBottom: "14px" }}>
                    {errorMsg}
                  </p>
                )}

                <button type="submit" className="btn-orange">
                  {contact.fields.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
