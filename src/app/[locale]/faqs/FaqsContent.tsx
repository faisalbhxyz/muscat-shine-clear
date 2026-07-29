"use client";

import { CtaBand } from "@/components/CtaBand";
import { FAQPreview } from "@/components/FAQPreview";
import { PageHero } from "@/components/PageHero";
import { useLocaleContext } from "@/components/LocaleProvider";

export function FaqsContent() {
  const { dict } = useLocaleContext();
  const p = dict.pages.faqs;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ href: "/faqs", label: dict.nav.faqs }]}
      />
      <FAQPreview all />
      <CtaBand />
    </>
  );
}
