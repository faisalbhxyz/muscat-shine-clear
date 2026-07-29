const marqueeWords = [
  "Cleaning",
  "Spotless",
  "Steam",
  "Shine",
  "Muscat",
  "Clear",
  "Trusted",
  "Deep Clean",
] as const;

function SparkSep() {
  return (
    <svg className="brand-marquee-spark" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.2 13.8 9.2 20.8 11 13.8 12.8 12 19.8 10.2 12.8 3.2 11 10.2 9.2 12 2.2Z" />
    </svg>
  );
}

function MarqueeTrack() {
  return (
    <div className="brand-marquee-track">
      {marqueeWords.map((word) => (
        <span key={word} className="brand-marquee-item">
          <span>{word}</span>
          <SparkSep />
        </span>
      ))}
    </div>
  );
}

export function BrandMarquee() {
  return (
    <section className="brand-marquee" aria-hidden>
      <div className="brand-marquee-viewport">
        <div className="brand-marquee-rail">
          <MarqueeTrack />
          <MarqueeTrack />
        </div>
      </div>
    </section>
  );
}
