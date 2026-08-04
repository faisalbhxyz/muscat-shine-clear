"use client";

import { CheckIcon, PhoneIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { portfolio, portfolioThumb } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

const stepIcons = [
  <svg key="consult" viewBox="0 0 48 48" fill="none" aria-hidden>
    <path
      d="M14 18c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M24 28c-7.2 0-13 4.3-13 9.6V40h26v-2.4c0-5.3-5.8-9.6-13-9.6Z"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M32 16h8v6l-3 2 3 2v6h-8"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>,
  <svg key="plan" viewBox="0 0 48 48" fill="none" aria-hidden>
    <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="2.2" />
    <circle cx="12" cy="14" r="3.5" stroke="currentColor" strokeWidth="2" />
    <circle cx="36" cy="14" r="3.5" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="34" r="3.5" stroke="currentColor" strokeWidth="2" />
    <circle cx="36" cy="34" r="3.5" stroke="currentColor" strokeWidth="2" />
    <path
      d="M15 16.5 19.5 20.5M28.5 20.5 33 16.5M15 31.5l4.5-4M28.5 27.5 33 31.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>,
  <svg key="clean" viewBox="0 0 48 48" fill="none" aria-hidden>
    <path
      d="M16 34c3-2 6-7 8-12 5 1.5 11 3 16 1.5-1.5 5-3 10-5 13.5H19c-1.5-.8-2.5-1.8-3-3Z"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M24 22l3-8M29 23.5l4.5-9M33.5 23l4-6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M36 12l.9 2.4L39.4 15.3 36.9 16.2 36 18.6 35.1 16.2 32.6 15.3 35.1 14.4 36 12Z"
      fill="currentColor"
    />
  </svg>,
  <svg key="estimate" viewBox="0 0 48 48" fill="none" aria-hidden>
    <rect x="12" y="10" width="24" height="30" rx="3" stroke="currentColor" strokeWidth="2.2" />
    <path d="M18 18h12M18 24h12M18 30h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="32" cy="32" r="7" fill="var(--surface, #fff)" stroke="currentColor" strokeWidth="2.2" />
    <path
      d="M32 28.5v7M29.5 30.5c.6-.8 1.4-1.2 2.5-1.2 1.4 0 2.4.7 2.4 1.8s-1 1.7-2.5 2.1c-1.5.4-2.5 1-2.5 2.2 0 1.2 1.1 2 2.6 2 1.2 0 2-.5 2.5-1.3"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>,
];

export function ExcellenceProcess() {
  const { dict } = useLocaleContext();
  const d = dict.excellence;

  return (
    <section className="excellence-process" aria-labelledby="excellence-heading">
      <div className="container">
        <div className="excellence-shell">
          <div className="excellence-steps">
            <ol className="excellence-grid">
              {d.steps.map((item, index) => (
                <li key={item.step} className="excellence-card">
                  <span className="excellence-card-num" aria-hidden>
                    {item.step}
                  </span>
                  <span className="excellence-card-icon" aria-hidden>
                    {stepIcons[index]}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="excellence-banner" aria-labelledby="excellence-heading">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portfolioThumb(portfolio.teamEquipment)}
              alt=""
              className="excellence-banner-bg"
              aria-hidden
              loading="lazy"
              decoding="async"
            />
            <div className="excellence-banner-overlay" aria-hidden />

            <div className="excellence-banner-content">
              <h2 id="excellence-heading">{d.title}</h2>
              <ul className="excellence-checks">
                {d.points.map((point) => (
                  <li key={point}>
                    <span className="excellence-check-icon" aria-hidden>
                      <CheckIcon />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <a className="excellence-call" href={siteConfig.phoneHref}>
                <span className="excellence-call-icon" aria-hidden>
                  <PhoneIcon />
                </span>
                <span>
                  {d.callLabel} <strong>{siteConfig.phone}</strong>
                </span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
