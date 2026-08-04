"use client";

import Link from "next/link";
import { PhoneIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { portfolio, portfolioThumb } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

export function CtaBand() {
  const { dict, path } = useLocaleContext();

  return (
    <section className="cta-promo" aria-labelledby="cta-promo-heading">
      <div className="container">
        <div className="cta-promo-shell">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portfolioThumb(portfolio.office)}
            alt=""
            className="cta-promo-bg"
            aria-hidden
            loading="lazy"
            decoding="async"
          />
          <div className="cta-promo-overlay" aria-hidden />

          <div className="cta-promo-content">
            <h2 id="cta-promo-heading">
              {dict.cta.titleBefore} <span>{dict.cta.titleAccent}</span> {dict.cta.titleAfter}
            </h2>

            <div className="cta-promo-actions">
              <Link href={path("/appointment")} className="cta-promo-book">
                {dict.cta.bookOnline}
                <span className="cta-promo-book-arrow" aria-hidden>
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
              </Link>

              <a className="cta-promo-help" href={siteConfig.phoneHref}>
                <span className="cta-promo-help-icon" aria-hidden>
                  <PhoneIcon />
                </span>
                <span>
                  <small>{dict.common.needHelp}</small>
                  <strong>{siteConfig.phone}</strong>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
