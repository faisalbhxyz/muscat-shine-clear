"use client";

import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServicesPreview } from "@/components/ServicesPreview";
import { useLocaleContext } from "@/components/LocaleProvider";

export function ServicesContent() {
  const { dict } = useLocaleContext();
  const p = dict.pages.services;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ href: "/services", label: dict.nav.services }]}
      />
      <ServicesPreview />
      <CtaBand />
    </>
  );
}
