"use client";

import { useLocaleContext } from "@/components/LocaleProvider";
import { serviceAreas, siteConfig } from "@/lib/site";

export function ServiceAreas() {
  const { dict } = useLocaleContext();

  return (
    <section className="section areas-section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{dict.areas.eyebrow}</p>
          <h2>{dict.areas.title}</h2>
          <p className="section-lead">{dict.areas.lead}</p>
        </div>
        <ul className="areas-list">
          {serviceAreas.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
        <p className="areas-note">
          {dict.site.notListed}{" "}
          <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">
            {dict.common.messageWhatsapp}
          </a>{" "}
          {dict.site.messageWhatsappCover}
        </p>
      </div>
    </section>
  );
}
