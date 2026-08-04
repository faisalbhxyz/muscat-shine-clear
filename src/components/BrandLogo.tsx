import { siteConfig } from "@/lib/site";

export function BrandLogo({
  className = "brand-logo",
}: {
  className?: string;
  /** @deprecated unused — kept for call-site compatibility */
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static logo; avoids /_next/image overserve on LCP path
    <img
      src="/logo-sm.webp"
      alt={siteConfig.name}
      className={className}
      width={220}
      height={45}
      decoding="async"
      fetchPriority="low"
    />
  );
}
