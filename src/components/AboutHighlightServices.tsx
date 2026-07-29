"use client";

import Link from "next/link";
import { SparkleIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { getLocalizedServices } from "@/lib/i18n/services";

const highlightSlugs = [
  "villa-apartment-deep-cleaning",
  "office-restaurant-deep-cleaning",
  "sofa-carpet-mattress-shampooing",
] as const;

export function AboutHighlightServices() {
  const { locale, dict, path } = useLocaleContext();
  const p = dict.pages.about;
  const all = getLocalizedServices(locale);
  const highlights = highlightSlugs
    .map((slug) => all.find((service) => service.slug === slug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <section className="about-why" aria-labelledby="about-why-heading">
      <div className="container">
        <div className="about-why-intro">
          <p className="about-why-eyebrow">
            <SparkleIcon className="about-why-sparkle" />
            {p.whyEyebrow}
          </p>
          <h2 id="about-why-heading">
            {p.whyTitleBefore} <span>{p.whyTitleAccent}</span>
          </h2>
          <p className="about-why-lead">{p.whyLead}</p>
        </div>

        <div className="about-why-grid">
          {highlights.map((service) => (
            <article key={service.slug} className="about-why-card">
              <div className="about-why-card-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={service.image} alt={service.imageAlt} loading="lazy" />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link href={path(`/services/${service.slug}`)} className="about-why-link">
                {dict.common.viewDetails}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
