"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLocaleContext } from "@/components/LocaleProvider";
import { ArrowIcon, CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/Icons";
import { siteConfig } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const { dict, path } = useLocaleContext();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { href: "/", label: dict.nav.home },
    { href: "/about", label: dict.nav.about },
    { href: "/services", label: dict.nav.services },
    { href: "/blog", label: dict.nav.blog },
    { href: "/appointment", label: dict.nav.appointment },
    { href: "/faqs", label: dict.nav.faqs },
    { href: "/contact", label: dict.nav.contact },
  ];

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 8);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function isActive(href: string) {
    const full = path(href);
    if (href === "/") return pathname === full;
    return pathname === full || pathname.startsWith(`${full}/`);
  }

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Link href={path("/")} className="brand" aria-label={`${siteConfig.name} home`}>
          <BrandLogo />
        </Link>

        <nav className="nav-desktop" aria-label={dict.nav.primaryNav}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={path(link.href)}
              className={isActive(link.href) ? "is-active" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageSwitcher />
          <Link href={path("/appointment")} className="btn btn-primary btn-sm header-cta">
            {dict.nav.getStarted} <ArrowIcon />
          </Link>
          <a
            className="btn btn-whatsapp btn-sm header-wa"
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={dict.nav.whatsapp}
          >
            <WhatsAppIcon />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`mobile-nav${open ? " is-open" : ""}`}>
        <nav aria-label={dict.nav.mobileNav}>
          {navLinks.map((link) => (
            <Link key={link.href} href={path(link.href)}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-nav-ctas">
          <div className="mobile-lang">
            <LanguageSwitcher />
          </div>
          <Link href={path("/appointment")} className="btn btn-primary">
            {dict.nav.getStarted} <ArrowIcon />
          </Link>
          <a
            className="btn btn-whatsapp"
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon /> {dict.nav.whatsapp}
          </a>
        </div>
      </div>
    </header>
  );
}
