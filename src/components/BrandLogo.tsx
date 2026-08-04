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
      width={220}
      height={45}
      sizes="220px"
      quality={85}
      priority={priority}
    />
  );
}
