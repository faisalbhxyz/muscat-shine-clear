import Image from "next/image";
import logo from "../../public/logo.png";
import { siteConfig } from "@/lib/site";

export function BrandLogo({
  className = "brand-logo",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={logo}
      alt={siteConfig.name}
      className={className}
      sizes="(max-width: 640px) 158px, 220px"
      preload={priority}
    />
  );
}
