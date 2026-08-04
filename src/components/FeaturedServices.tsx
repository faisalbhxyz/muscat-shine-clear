"use client";

import { useState } from "react";
import { SparkleIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { getLocalizedServices } from "@/lib/i18n/services";
import { portfolioThumb } from "@/lib/portfolio";

export function FeaturedServices() {
  const { locale, dict } = useLocaleContext();
  const services = getLocalizedServices(locale);
  const [activeSlug, setActiveSlug] = useState(services[0].slug);
  const active = services.find((service) => service.slug === activeSlug) ?? services[0];

  return (
    <section className="section featured-services" aria-labelledby="featured-services-heading">
      <div className="container">
        <div className="featured-services-head">
          <p className="featured-services-eyebrow">
            <SparkleIcon className="featured-services-sparkle" />
            {dict.featured.eyebrow}
          </p>
          <h2 id="featured-services-heading">
            {dict.featured.titleBefore} <span>{dict.featured.titleAccent}</span>{" "}
            {dict.featured.titleAfter}
          </h2>
        </div>

        <div className="featured-services-grid">
          <ul className="featured-services-list" aria-label={dict.featured.servicesLabel}>
            {services.map((service) => {
              const isActive = service.slug === active.slug;
              return (
                <li key={service.slug}>
                  <button
                    type="button"
                    className={`featured-service-item${isActive ? " is-active" : ""}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveSlug(service.slug)}
                  >
                    <span className="featured-service-name">{service.title}</span>
                    <span className="featured-service-arrow" aria-hidden>
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12h12M13 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>

                  {isActive ? (
                    <div className="featured-services-inline-media">
                      <div className="featured-services-frame" key={service.slug}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={portfolioThumb(service.image)}
                          alt={service.imageAlt}
                          loading="lazy"
                          decoding="async"
                          width={800}
                          height={450}
                        />
                      </div>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <div className="featured-services-media">
            <div className="featured-services-frame" key={active.slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portfolioThumb(active.image)}
                alt={active.imageAlt}
                loading="lazy"
                decoding="async"
                width={800}
                height={450}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
