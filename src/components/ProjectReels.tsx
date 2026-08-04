"use client";

import { useEffect, useRef, useState } from "react";
import { SparkleIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { portfolioPortrait, projectReels } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

type Reel = (typeof projectReels)[number];

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8.5 6.8v10.4L18 12 8.5 6.8Z" />
    </svg>
  );
}

export function ProjectReels() {
  const { dict, locale } = useLocaleContext();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Reel | null>(null);
  const isRtl = locale === "ar";

  useEffect(() => {
    if (!active) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [active]);

  function scrollBy(direction: -1 | 1) {
    const node = scrollerRef.current;
    if (!node) return;
    const delta = direction * Math.min(320, node.clientWidth * 0.7);
    // RTL overflow scrollers invert physical `left` relative to visual prev/next.
    node.scrollBy({ left: isRtl ? -delta : delta, behavior: "smooth" });
  }

  return (
    <section className="section project-reels" aria-labelledby="project-reels-heading">
      <div className="container">
        <div className="project-reels-head">
          <p className="project-reels-eyebrow">
            <SparkleIcon className="project-reels-sparkle" />
            {dict.reels.eyebrow}
            <SparkleIcon className="project-reels-sparkle" />
          </p>
          <h2 id="project-reels-heading">
            {dict.reels.titleBefore} <span>{dict.reels.titleAccent}</span> {dict.reels.titleAfter}
          </h2>
        </div>
      </div>

      <div className="project-reels-track-wrap">
        <button
          type="button"
          className="project-reels-nav project-reels-nav-prev"
          aria-label={dict.reels.prev}
          onClick={() => scrollBy(-1)}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M15 6 9 12l6 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="project-reels-track" ref={scrollerRef} tabIndex={0}>
          {projectReels.map((reel) => (
            <article key={reel.id} className="reel-card">
              <button
                type="button"
                className="reel-card-hit"
                onClick={() => setActive(reel)}
                aria-label={`${dict.reels.play}: ${reel.title} ${reel.highlight}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={portfolioPortrait(reel.poster)}
                  alt=""
                  className="reel-card-bg"
                  loading="lazy"
                  decoding="async"
                  width={360}
                  height={640}
                />
                <span className="reel-card-shade" aria-hidden />
                <span className="reel-card-play" aria-hidden>
                  <PlayIcon />
                </span>
                <span className="reel-card-copy">
                  <span className="reel-card-title">
                    {reel.title} <em>{reel.highlight}</em>
                  </span>
                  <span className="reel-card-sub">{reel.subtitle}</span>
                </span>
              </button>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="project-reels-nav project-reels-nav-next"
          aria-label={dict.reels.next}
          onClick={() => scrollBy(1)}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M9 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="container project-reels-footer">
        <a
          href={siteConfig.social.instagram}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          {dict.reels.watchMore}
        </a>
      </div>

      {active ? (
        <div
          className="reel-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div className="reel-lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="reel-lightbox-close"
              aria-label={dict.reels.close}
              onClick={() => setActive(null)}
            >
              ×
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={active.poster} alt={`${active.title} ${active.highlight}`} />
            <div className="reel-lightbox-meta">
              <p>
                {active.title} <em>{active.highlight}</em>
              </p>
              <span>{active.subtitle}</span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
