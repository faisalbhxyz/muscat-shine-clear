"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { useLocaleContext } from "@/components/LocaleProvider";
import {
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { portfolio, portfolioThumb } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const { dict, path } = useLocaleContext();
  const year = new Date().getFullYear();

  const navLinks = [
    { href: "/about", label: dict.nav.about },
    { href: "/services", label: dict.nav.services },
    { href: "/blog", label: dict.nav.blog },
    { href: "/appointment", label: dict.nav.appointment },
    { href: "/faqs", label: dict.nav.faqs },
    { href: "/contact", label: dict.nav.contact },
  ];

  const socialLinks = [
    {
      href: siteConfig.social.facebook,
      label: "Facebook",
      icon: <FacebookIcon />,
    },
    {
      href: siteConfig.social.instagram,
      label: "Instagram",
      icon: <InstagramIcon />,
    },
    {
      href: siteConfig.whatsappHref,
      label: "WhatsApp",
      icon: <WhatsAppIcon />,
    },
  ];

  return (
    <footer className="site-footer">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={portfolioThumb(portfolio.detailDoor)}
        alt=""
        className="footer-bg"
        aria-hidden
        loading="lazy"
        decoding="async"
      />
      <div className="footer-overlay" aria-hidden />

      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={path("/")} className="footer-logo-card" aria-label={siteConfig.name}>
              <BrandLogo className="brand-logo brand-logo-footer" />
            </Link>
            <p>
              {dict.site.footerBlurb.replace(
                "{year}",
                String(siteConfig.foundedYear),
              )}
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={path(link.href)}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-hours">
            <h3>{dict.site.footerWorkingTime}</h3>
            <p>{dict.site.hoursNote}</p>
          </div>

          <div className="footer-contact-block">
            <a className="footer-phone" href={siteConfig.phoneHref}>
              {siteConfig.phone}
            </a>
            <a className="footer-email" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            <p className="footer-address">
              <MapPinIcon className="footer-pin" />
              <span>{dict.site.address}</span>
            </p>
            <div className="footer-social" aria-label="Social media">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            {dict.site.footerCopyright
              .replace("{year}", String(year))
              .replace("{name}", siteConfig.name)}
          </p>
        </div>
      </div>
    </footer>
  );
}
