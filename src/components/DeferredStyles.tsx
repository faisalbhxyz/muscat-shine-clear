/** SSR-safe non-blocking CSS loader (no client hydration delay). */
export function DeferredStyles() {
  return (
    <>
      <link rel="stylesheet" href="/premium.css" media="print" id="premium-css" />
      <script
        dangerouslySetInnerHTML={{
          __html:
            "document.getElementById('premium-css').onload=function(){this.media='all'};",
        }}
      />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/premium.css" />
      </noscript>
    </>
  );
}
