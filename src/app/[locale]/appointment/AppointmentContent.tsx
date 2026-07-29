"use client";

import { AppointmentForm } from "@/components/AppointmentForm";
import { PageHero } from "@/components/PageHero";
import { useLocaleContext } from "@/components/LocaleProvider";
import { siteConfig } from "@/lib/site";

export function AppointmentContent() {
  const { dict } = useLocaleContext();
  const p = dict.pages.appointment;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ href: "/appointment", label: dict.nav.appointment }]}
      />

      <section className="section">
        <div className="container content-grid">
          <AppointmentForm />
          <div className="contact-panel contact-details">
            <article>
              <strong>{p.call}</strong>
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            </article>
            <article>
              <strong>{p.whatsapp}</strong>
              <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">
                {dict.common.messageWhatsapp} {siteConfig.phone}
              </a>
            </article>
            <article>
              <strong>{p.workingHours}</strong>
              <span>
                {dict.site.hoursDays}
                <br />
                {dict.site.hoursTime}
              </span>
            </article>
            <article>
              <strong>{p.serviceArea}</strong>
              <span>{dict.site.address}</span>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
