"use client";

import Link from "next/link";
import { useLocaleContext } from "@/components/LocaleProvider";

export function FAQPreview({ all = false }: { all?: boolean }) {
  const { dict, path } = useLocaleContext();
  const items = all ? dict.faqsList : dict.faqsList.slice(0, 4);

  return (
    <section className="section faq-section" id="faqs">
      <div className="container faq-layout">
        <div className="section-head">
          <p className="eyebrow">{dict.faq.eyebrow}</p>
          <h2>{dict.faq.title}</h2>
          <p className="section-lead">{dict.faq.lead}</p>
          {!all ? (
            <Link href={path("/faqs")} className="text-link">
              {dict.faq.viewAll}
            </Link>
          ) : null}
        </div>
        <div className="faq-list">
          {items.map((faq) => (
            <details key={faq.question} className="faq-item">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
