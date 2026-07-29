"use client";

import { BroomIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";

const stepIcons = [
  <svg key="book" viewBox="0 0 72 72" fill="none" aria-hidden className="process-flow-icon">
    <path
      d="M28 46c-6-1-10-5-12-10 1-3 4-5 8-5h4l2 8 6-2"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="36" y="14" width="20" height="32" rx="3" stroke="currentColor" strokeWidth="2.2" />
    <circle cx="46" cy="28" r="5" stroke="currentColor" strokeWidth="2" />
    <path
      d="M43.5 28.2l1.8 1.8 3.4-3.6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M42 40h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>,
  <svg key="location" viewBox="0 0 72 72" fill="none" aria-hidden className="process-flow-icon">
    <circle cx="34" cy="30" r="14" stroke="currentColor" strokeWidth="2.2" />
    <circle cx="28" cy="24" r="2.2" fill="currentColor" />
    <circle cx="40" cy="22" r="1.6" fill="currentColor" />
    <circle cx="42" cy="32" r="2" fill="currentColor" />
    <path
      d="M48 24c4 1 8 5 9 10v4c-2 1-5 2-8 1"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path d="M50 22v8M46 26h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path
      d="M26 48c2-6 8-9 14-9s12 3 14 9"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>,
  <svg key="clean" viewBox="0 0 72 72" fill="none" aria-hidden className="process-flow-icon">
    <path
      d="M18 48c4-2 8-8 10-14 6 2 14 4 20 2-2 6-4 12-6 16H22c-2-1-3-2-4-4Z"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M28 34l4-10M34 36l6-12M40 36l5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path
      d="M48 18l1.2 3.2L52.4 22.4 49.2 23.6 48 26.8 46.8 23.6 43.6 22.4 46.8 21.2 48 18Z"
      fill="currentColor"
    />
    <path
      d="M58 28l.8 2.2L61 31.4 58.8 32.2 58 34.4 57.2 32.2 55 31.4 57.2 30.2 58 28Z"
      fill="currentColor"
    />
    <path
      d="M54 14l.6 1.6L56.2 16.2 54.6 16.8 54 18.4 53.4 16.8 51.8 16.2 53.4 15.6 54 14Z"
      fill="currentColor"
    />
  </svg>,
];

export function HowItWorks() {
  const { dict } = useLocaleContext();

  return (
    <section className="process-band" aria-labelledby="process-heading">
      <div className="container">
        <div className="process-head">
          <p className="process-eyebrow">
            <span className="process-eyebrow-icon" aria-hidden>
              <BroomIcon />
            </span>
            {dict.howItWorks.eyebrow}
          </p>
          <h2 id="process-heading">{dict.howItWorks.title}</h2>
        </div>

        <ol className="process-flow">
          {dict.howItWorks.steps.map((item, index) => (
            <li key={item.step} className="process-flow-step">
              <div className="process-flow-visual">{stepIcons[index]}</div>
              <div className="process-flow-label">
                <span>{item.title}</span>
              </div>
              <span className="process-flow-number" aria-hidden>
                {item.step}
              </span>
              <span className="sr-only">{item.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
