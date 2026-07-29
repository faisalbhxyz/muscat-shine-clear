"use client";

import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { getLocalizedServices } from "@/lib/i18n/services";

export function ServicesPreview({ limit }: { limit?: number }) {
  const { locale, dict, path } = useLocaleContext();
  const all = getLocalizedServices(locale);
  const items = limit ? all.slice(0, limit) : all;

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{dict.pages.services.previewEyebrow}</p>
          <h2>{dict.pages.services.previewTitle}</h2>
          <p className="section-lead">{dict.pages.services.previewLead}</p>
        </div>

        <div className="service-grid">
          {items.map((service, index) => (
            <article
              key={service.slug}
              className="service-tile"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <div className="service-tile-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={service.image} alt={service.imageAlt} loading="lazy" />
              </div>
              <div className="service-tile-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link href={path(`/services/${service.slug}`)} className="text-link">
                  {dict.common.learnMore} <ArrowIcon />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {limit ? (
          <div className="section-cta">
            <Link href={path("/services")} className="btn btn-primary">
              {dict.common.exploreAll}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
