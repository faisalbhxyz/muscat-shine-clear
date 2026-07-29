"use client";

import { SparkleIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { portfolio } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

const featureIcons = [
  <svg key="1" viewBox="0 0 32 32" fill="none" aria-hidden>
    <path
      d="M7 14.5 16 7l9 7.5V25H7V14.5Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M13 25v-7h6v7" stroke="currentColor" strokeWidth="1.8" />
  </svg>,
  <svg key="2" viewBox="0 0 32 32" fill="none" aria-hidden>
    <path
      d="M14 8c0 4 2 7 6 9-1.5 4.5-5 7-9 7-4.5 0-7.5-3.5-7.5-8C3.5 10 8 8 14 8Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M18.5 7.5c1.2 2.2 3.5 3.5 6 3.5-.4 3-2.2 5.2-5 6.2"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>,
  <svg key="3" viewBox="0 0 32 32" fill="none" aria-hidden>
    <path
      d="M11 22h10l1.5-8.5a2 2 0 0 0-2-2.3H11.5a2 2 0 0 0-2 2.3L11 22Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M13 11.2V9.5a3 3 0 0 1 6 0v1.7" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M12 25h8M14 25v2M18 25v2"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>,
];

export function PurposeGallery() {
  const { dict } = useLocaleContext();
  const features = [
    {
      title: dict.purpose.feature1Title,
      text: dict.purpose.feature1Text.replace("{name}", siteConfig.name),
    },
    {
      title: dict.purpose.feature2Title,
      text: dict.purpose.feature2Text,
    },
    {
      title: dict.purpose.feature3Title,
      text: dict.purpose.feature3Text,
    },
  ];

  return (
    <section className="section reliable-section" aria-labelledby="reliable-heading">
      <div className="reliable-shell">
        <div className="reliable-topo" aria-hidden>
          <svg viewBox="0 0 1200 800" preserveAspectRatio="none">
            <path d="M-20 180C120 120 220 260 380 200S620 80 780 160 1040 280 1220 200" />
            <path d="M-20 280C140 220 260 340 420 270S680 160 840 250 1080 360 1220 280" />
            <path d="M-20 390C160 320 280 450 450 380S720 260 880 360 1100 470 1220 390" />
            <path d="M-20 510C150 450 300 560 470 500S740 390 900 480 1120 590 1220 520" />
            <path d="M-20 620C140 570 280 680 460 620S740 530 900 610 1120 700 1220 640" />
            <path d="M80 80C220 40 340 140 500 90S780 20 940 90 1140 160 1220 110" />
            <path d="M-20 720C180 680 320 760 500 720S820 650 980 720 1140 780 1220 740" />
          </svg>
        </div>

        <div className="reliable-sparkles" aria-hidden>
          <span className="reliable-spark reliable-spark-a" />
          <span className="reliable-spark reliable-spark-b" />
          <span className="reliable-spark reliable-spark-c" />
        </div>

        <div className="reliable-grid">
          <div className="reliable-intro">
            <p className="reliable-eyebrow">
              <SparkleIcon className="reliable-eyebrow-icon" />
              {dict.purpose.eyebrow.replace("{name}", siteConfig.name)}
            </p>
            <h2 id="reliable-heading">
              {dict.purpose.titleBefore} <span>{dict.purpose.titleAccent}</span>{" "}
              {dict.purpose.titleAfter}
            </h2>
            <p className="reliable-lead">
              {dict.purpose.lead.replace("{name}", siteConfig.name)}
            </p>
          </div>

          <ul className="reliable-features">
            {features.map((feature, index) => (
              <li key={feature.title}>
                <span className="reliable-feature-icon" aria-hidden>
                  {featureIcons[index]}
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="reliable-media">
            <div className="reliable-media-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portfolio.kitchen}
                alt={dict.purpose.imageAlt}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
