/** SSR-safe non-blocking CSS loader (no client hydration delay). */
export function DeferredStyles() {
  return (
    <>
      <link rel="stylesheet" href="/premium.css" media="print" id="premium-css" />
      <script
        dangerouslySetInnerHTML={{
          __html:
            "(function(l){function f(){l.media='all'}if(!l)return;l.onload=f;if(l.sheet)f()})(document.getElementById('premium-css'));",
        }}
      />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/premium.css" />
      </noscript>
    </>
  );
}
