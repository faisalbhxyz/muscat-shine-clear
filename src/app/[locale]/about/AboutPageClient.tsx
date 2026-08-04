"use client";

import Link from "next/link";
import { AboutHighlightServices } from "@/components/AboutHighlightServices";
import { AboutHowItWorks } from "@/components/AboutHowItWorks";
import { AboutPreview } from "@/components/AboutPreview";
import { CheckIcon } from "@/components/Icons";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Testimonials } from "@/components/Testimonials";
import { useLocaleContext } from "@/components/LocaleProvider";
import { fillYear } from "@/lib/i18n/bidi";
import { siteConfig } from "@/lib/site";

export default function AboutPageClient() {
  const { dict, path } = useLocaleContext();
  const p = dict.pages.about;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={fillYear(p.lead, siteConfig.foundedYear)}
        crumbs={[{ href: "/about", label: dict.nav.about }]}
      />

      <AboutPreview />

      <section className="section about-story">
        <div className="container content-grid">
          <div className="prose-block">
            <h2>{p.h2}</h2>
            <p>{fillYear(p.p1, siteConfig.foundedYear)}</p>
            <p>{p.p2}</p>
            <ul className="check-list">
              <li>
                <CheckIcon /> {p.check1}
              </li>
              <li>
                <CheckIcon /> {p.check2}
              </li>
              <li>
                <CheckIcon /> {p.check3}
              </li>
              <li>
                <CheckIcon /> {p.check4}
              </li>
            </ul>
            <div className="section-cta">
              <Link href={path("/appointment")} className="btn btn-primary">
                {dict.common.bookAppointment}
              </Link>
            </div>
          </div>

          <div className="why-grid">
            {dict.whyChoose.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AboutHighlightServices />
      <AboutHowItWorks />
      <Testimonials />
      <CtaBand />
    </>
  );
}
