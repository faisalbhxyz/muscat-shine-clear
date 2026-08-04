"use client";

import Link from "next/link";
import { BuildingIcon, HomeBroomIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { fillYear } from "@/lib/i18n/bidi";
import { siteConfig } from "@/lib/site";

const collageImages = [
  {
    src: "/portfolio/kitchen-deep-clean-sq.webp",
    alt: "Kitchen deep cleaning by Muscat Shine Clear",
  },
  {
    src: "/portfolio/team-equipment-sq.webp",
    alt: "Muscat Shine Clear technician with professional cleaning equipment",
  },
  {
    src: "/portfolio/villa-floor-team-sq.webp",
    alt: "Villa floor cleaning team in Muscat",
  },
  {
    src: "/portfolio/floor-polish-sq.webp",
    alt: "Floor polishing and shine finish",
  },
] as const;

function parseUnderlinedTitle(template: string, year: string) {
  const text = fillYear(template, year);
  const match = text.match(/^(.*)\{underline\}(.+)\{\/underline\}(.*)$/);
  if (!match) {
    return { before: text, underline: "", after: "" };
  }
  return { before: match[1], underline: match[2], after: match[3] };
}

export function AboutPreview() {
  const { dict, path } = useLocaleContext();
  const years = Math.max(1, new Date().getFullYear() - siteConfig.foundedYear);
  const title = parseUnderlinedTitle(
    dict.aboutPreview.title,
    String(siteConfig.foundedYear),
  );

  return (
    <section className="section about-agency" aria-labelledby="about-agency-heading">
      <div className="container about-agency-grid">
        <div className="about-agency-visual">
          <div className="about-collage">
            {collageImages.map((image) => (
              <figure key={image.src} className="about-collage-cell">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.alt}
                  width={360}
                  height={360}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            ))}
            <span className="about-collage-cross" aria-hidden />
          </div>

          <aside className="about-experience" aria-label={`${years} ${dict.aboutPreview.yearsLabel}`}>
            <span className="about-experience-num">{years}</span>
            <span className="about-experience-label">{dict.aboutPreview.yearsLabel}</span>
          </aside>
        </div>

        <div className="about-agency-copy">
          <p className="about-agency-eyebrow">{dict.aboutPreview.eyebrow}</p>
          <h2 id="about-agency-heading">
            {title.before}
            {title.underline ? (
              <span className="about-agency-underline">{title.underline}</span>
            ) : null}
            {title.after}
          </h2>
          <p className="about-agency-lead">{dict.aboutPreview.lead}</p>

          <ul className="about-service-list">
            <li className="about-service-item">
              <span className="about-service-icon" aria-hidden>
                <HomeBroomIcon />
              </span>
              <span>{dict.aboutPreview.residential}</span>
            </li>
            <li className="about-service-item">
              <span className="about-service-icon" aria-hidden>
                <BuildingIcon />
              </span>
              <span>{dict.aboutPreview.commercial}</span>
            </li>
          </ul>

          <Link href={path("/about")} className="btn about-agency-cta">
            {dict.aboutPreview.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
