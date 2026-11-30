import React from "react";

export default function PageBanner({ eyebrow, title, lead }) {
  return (
    <section className="page-banner">
      <div className="site-container">
        {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </div>
    </section>
  );
}
