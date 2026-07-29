"use client";

import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { AppointmentForm } from "@/components/AppointmentForm";
import { PageHero } from "@/components/PageHero";
import { useLocaleContext } from "@/components/LocaleProvider";
import { siteConfig } from "@/lib/site";

export function ContactContent() {
  const { dict } = useLocaleContext();
  const p = dict.pages.contact;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ href: "/contact", label: dict.nav.contact }]}
      />

      <section className="section">
        <div className="container content-grid">
          <div className="contact-panel contact-details">
            <article>
              <strong>
                <PhoneIcon /> {p.call}
              </strong>
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            </article>
            <article>
              <strong>
                <WhatsAppIcon /> {p.whatsapp}
              </strong>
              <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">
                {p.chatWhatsapp}
              </a>
            </article>
            <article>
              <strong>
                <MapPinIcon /> {p.location}
              </strong>
              <a href={siteConfig.social.maps} target="_blank" rel="noopener noreferrer">
                {dict.site.address} — {p.openMaps}
              </a>
            </article>
            <article>
              <strong>
                <ClockIcon /> {p.workingTime}
              </strong>
              <span>
                {dict.site.hoursDays} · {dict.site.hoursTime}
                <br />
                {dict.site.hoursNote}
              </span>
            </article>
            <article>
              <strong>{p.social}</strong>
              <div className="social-row">
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
              </div>
            </article>
          </div>
          <AppointmentForm />
        </div>
      </section>
    </>
  );
}
