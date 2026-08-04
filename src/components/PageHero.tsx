"use client";

import Link from "next/link";
import { useLocaleContext } from "@/components/LocaleProvider";

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  align = "start",
}: {
  eyebrow: string;
  title: string;
  lead: string;
  crumbs?: { href: string; label: string }[];
  align?: "start" | "center";
}) {
  const { dict, path } = useLocaleContext();

  return (
    <section
      className={
        align === "center" ? "page-hero page-hero-center" : "page-hero"
      }
    >
      <div className="container">
        {crumbs?.length ? (
          <nav className="breadcrumbs" aria-label={dict.common.breadcrumb}>
            <Link href={path("/")}>{dict.common.home}</Link>
            {crumbs.map((crumb) => (
              <span key={crumb.href}>
                <span aria-hidden>/</span>
                <Link href={path(crumb.href)}>{crumb.label}</Link>
              </span>
            ))}
          </nav>
        ) : null}
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-lead">{lead}</p>
      </div>
    </section>
  );
}
