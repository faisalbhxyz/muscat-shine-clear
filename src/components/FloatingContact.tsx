"use client";

import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { siteConfig } from "@/lib/site";

export function FloatingContact() {
  const { dict } = useLocaleContext();

  return (
    <>
      <div className="floating-contact">
        <a
          className="float-btn float-call"
          href={siteConfig.phoneHref}
          aria-label={`${dict.floating.call} ${siteConfig.phone}`}
        >
          <PhoneIcon />
        </a>
        <a
          className="float-btn float-wa"
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${dict.floating.whatsapp} Muscat Shine Clear`}
        >
          <WhatsAppIcon />
        </a>
      </div>
      <div className="mobile-sticky">
        <a href={siteConfig.phoneHref}>
          <PhoneIcon /> {dict.floating.call}
        </a>
        <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> {dict.floating.whatsapp}
        </a>
      </div>
    </>
  );
}
