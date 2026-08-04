import Link from "next/link";
import { ArrowIcon, WhatsAppIcon } from "@/components/Icons";
import type { Dictionary } from "@/dictionaries/types";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { portfolio } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

export function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const path = (href = "/") => localePath(locale, href);

  return (
    <section className="hero hero-cinematic">
      <div className="hero-media">
        {/* Mobile LCP: tiny WebP. Desktop: sharper full hero. */}
        <picture>
          <source
            media="(min-width: 900px)"
            srcSet={portfolio.hero}
            type="image/webp"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portfolio.heroLcp}
            alt={dict.hero.imageAlt}
            width={412}
            height={733}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="hero-media-wash" />
      </div>

      <div className="container hero-content">
        <h1 className="hero-brand">
          <span>{dict.hero.title}</span>
          <span className="hero-brand-accent">{dict.hero.titleAccent}</span>
          <span>{dict.hero.titleEnd}</span>
        </h1>
        <p className="hero-lead">{dict.hero.lead}</p>
        <div className="hero-ctas">
          <Link href={path("/appointment")} className="btn btn-primary">
            {dict.hero.ctaPrimary} <ArrowIcon />
          </Link>
          <a
            className="btn btn-whatsapp"
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon /> {dict.common.bookOnWhatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
