"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, WhatsAppIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { portfolio } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

export function Hero() {
  const { dict, path } = useLocaleContext();

  return (
    <section className="hero hero-cinematic">
      <div className="hero-media">
        <Image
          src={portfolio.hero}
          alt={dict.hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={72}
        />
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
