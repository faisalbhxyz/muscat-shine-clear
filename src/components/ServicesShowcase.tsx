"use client";

import Link from "next/link";
import { ArrowIcon, SparkleIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { getLocalizedServices } from "@/lib/i18n/services";
import { portfolioThumb } from "@/lib/portfolio";

export function ServicesShowcase() {
  const { locale, dict, path } = useLocaleContext();
  const featured = getLocalizedServices(locale).slice(0, 4);

  return (
    <section
      className="section services-tiles"
      id="services"
      aria-labelledby="services-tiles-heading"
    >
      <div className="container">
        <div className="svc-tiles-intro">
          <p className="svc-tiles-eyebrow">
            <SparkleIcon className="svc-tiles-sparkle" />
            {dict.featured.showcaseEyebrow}
          </p>
          <div className="svc-tiles-intro-row">
            <div className="svc-tiles-intro-copy">
              <h2 id="services-tiles-heading">
                {dict.featured.showcaseTitleBefore}{" "}
                <span>{dict.featured.showcaseTitleAccent}</span>{" "}
                {dict.featured.showcaseTitleAfter}
              </h2>
              <p className="svc-tiles-lead">{dict.featured.showcaseLead}</p>
            </div>
            <Link href={path("/services")} className="btn btn-outline svc-tiles-all">
              {dict.common.exploreAll} <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="svc-tiles-grid">
          {featured.map((service, index) => (
            <article key={service.slug} className="svc-tile">
              <div className="svc-tile-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={portfolioThumb(service.image)}
                  alt={service.imageAlt}
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={480}
                />
                <span className="svc-tile-media-wash" aria-hidden />
                <span className="svc-tile-index" aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="svc-tile-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <Link
                href={path(`/services/${service.slug}`)}
                className="svc-tile-go"
                aria-label={`${dict.common.readMore} ${service.title}`}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M5 12h12M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
