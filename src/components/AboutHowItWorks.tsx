"use client";

import { SparkleIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { portfolio } from "@/lib/portfolio";

const stepImages = [
  {
    image: portfolio.equipmentKit,
    imageAlt: "Cleaning checklist and professional equipment ready for booking",
  },
  {
    image: portfolio.teamEquipment,
    imageAlt: "Muscat Shine Clear team ready with cleaning equipment",
  },
  {
    image: portfolio.kitchen,
    imageAlt: "Professional deep cleaning in progress in a Muscat kitchen",
  },
] as const;

export function AboutHowItWorks() {
  const { dict } = useLocaleContext();
  const p = dict.pages.about;

  return (
    <section className="about-how" aria-labelledby="about-how-heading">
      <div className="about-how-decor about-how-decor-left" aria-hidden />
      <div className="about-how-decor about-how-decor-right" aria-hidden />

      <div className="container">
        <div className="about-how-head">
          <p className="about-how-eyebrow">
            <SparkleIcon className="about-how-sparkle" />
            {p.stepsEyebrow}
          </p>
          <h2 id="about-how-heading">
            {p.stepsTitleBefore} <span>{p.stepsTitleAccent}</span> {p.stepsTitleAfter}
          </h2>
        </div>

        <ol className="about-how-grid">
          {dict.howItWorks.steps.map((item, index) => {
            const media = stepImages[index] ?? stepImages[0];
            return (
              <li
                key={item.step}
                className={`about-how-card about-how-card-${index % 2 === 0 ? "up" : "down"}`}
              >
                <div className="about-how-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={media.image} alt={media.imageAlt} loading="lazy" />
                  <span className="about-how-badge" aria-hidden>
                    {item.step}
                  </span>
                </div>
                <div className="about-how-copy">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
