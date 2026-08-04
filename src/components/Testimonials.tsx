"use client";

import { SparkleIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { reviews } from "@/lib/content";
import { siteConfig } from "@/lib/site";

function StarIcon({ filled = true }: { filled?: boolean }) {
  return (
    <svg
      className={`google-star${filled ? " is-filled" : ""}`}
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path d="M12 2.8l2.7 6.1 6.6.7-5 4.5 1.4 6.5L12 17.4 6.3 20.6 7.7 14.1 2.7 9.6l6.6-.7L12 2.8z" />
    </svg>
  );
}

function GoogleGIcon({ className = "google-g" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function GoogleWordmark() {
  return (
    <span className="google-wordmark" role="img" aria-label="Google">
      <span style={{ color: "#4285F4" }} aria-hidden>
        G
      </span>
      <span style={{ color: "#EA4335" }} aria-hidden>
        o
      </span>
      <span style={{ color: "#FBBC05" }} aria-hidden>
        o
      </span>
      <span style={{ color: "#4285F4" }} aria-hidden>
        g
      </span>
      <span style={{ color: "#34A853" }} aria-hidden>
        l
      </span>
      <span style={{ color: "#EA4335" }} aria-hidden>
        e
      </span>
    </span>
  );
}

function VerifiedIcon() {
  return (
    <svg className="google-verified" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="10" fill="#4285F4" />
      <path
        d="M10.2 15.4 7.1 12.3l1.3-1.3 1.8 1.8 4.4-4.4 1.3 1.3-5.7 5.7Z"
        fill="#fff"
      />
    </svg>
  );
}

function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="google-stars" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} filled={i < count} />
      ))}
    </span>
  );
}

export function Testimonials() {
  const { dict } = useLocaleContext();

  return (
    <section className="section google-reviews" aria-labelledby="google-reviews-heading">
      <div className="google-reviews-map" aria-hidden />
      <div className="container">
        <div className="google-reviews-head">
          <p className="google-reviews-eyebrow">
            <SparkleIcon className="google-reviews-sparkle" />
            {dict.testimonials.eyebrow}
          </p>
          <h2 id="google-reviews-heading">
            {dict.testimonials.titleBefore}{" "}
            <span>{dict.testimonials.titleAccent}</span>{" "}
            {dict.testimonials.titleAfter}
          </h2>
        </div>

        <div className="google-reviews-layout">
          <aside className="google-reviews-summary">
            <p className="google-reviews-grade">{dict.testimonials.grade}</p>
            <Stars count={5} />
            <p className="google-reviews-based">
              {dict.testimonials.basedOn}{" "}
              <strong>
                {siteConfig.reviewCount} {dict.testimonials.reviewsWord}
              </strong>
            </p>
            <GoogleWordmark />
          </aside>

          <div className="google-reviews-cards">
            {reviews.map((review) => (
              <article key={review.name} className="google-review-card">
                <header className="google-review-card-head">
                  <span
                    className="google-review-avatar"
                    style={{ background: review.color }}
                    aria-hidden
                  >
                    {review.initial}
                  </span>
                  <div className="google-review-meta">
                    <div className="google-review-name-row">
                      <h3>{review.name}</h3>
                      <GoogleGIcon />
                    </div>
                    <p>{review.date}</p>
                  </div>
                </header>

                <div className="google-review-rating">
                  <Stars count={review.rating} />
                  <VerifiedIcon />
                </div>

                <p className="google-review-text">{review.text}</p>

                {review.hasReply ? (
                  <p className="google-review-reply">↩ {dict.common.ownersReply}</p>
                ) : null}

                <a
                  className="google-review-more"
                  href={siteConfig.social.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.common.readMoreReviews.replace("{name}", review.name)}
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
