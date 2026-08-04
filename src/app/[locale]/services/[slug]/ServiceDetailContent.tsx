"use client";

import Link from "next/link";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { useLocaleContext } from "@/components/LocaleProvider";
import type { Service } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export function ServiceDetailContent({ service }: { service: Service }) {
  const { dict, path } = useLocaleContext();
  const p = dict.pages.serviceDetail;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={service.title}
        lead={service.description}
        crumbs={[
          { href: "/services", label: dict.nav.services },
          { href: `/services/${service.slug}`, label: service.shortTitle },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="service-detail-hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={service.image}
              alt={service.imageAlt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div className="prose-block">
              <h2>{p.covers}</h2>
              <p>{service.longDescription}</p>
              <div className="hero-ctas">
                <a className="btn btn-primary" href={siteConfig.phoneHref}>
                  <PhoneIcon /> {siteConfig.phone}
                </a>
                <a
                  className="btn btn-whatsapp"
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon /> {p.bookWhatsapp}
                </a>
              </div>
            </div>
          </div>

          <div className="content-grid">
            <div>
              <h3>{p.benefits}</h3>
              <ul className="check-list">
                {service.benefits.map((item) => (
                  <li key={item}>
                    <CheckIcon /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{p.includes}</h3>
              <ul className="check-list">
                {service.includes.map((item) => (
                  <li key={item}>
                    <CheckIcon /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="section-cta">
            <Link href={path("/appointment")} className="btn btn-primary">
              {p.requestAppointment}
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
