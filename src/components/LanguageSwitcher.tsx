"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLocaleContext } from "@/components/LocaleProvider";
import type { Locale } from "@/lib/i18n/config";
import { switchLocalePath } from "@/lib/i18n/path";

function UkFlag({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 40" aria-hidden>
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="5" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" />
      <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" />
    </svg>
  );
}

function ArabLeagueFlag({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 40" aria-hidden>
      <rect width="60" height="40" rx="2" fill="#007A3D" />
      <circle cx="30" cy="20" r="9" fill="none" stroke="#fff" strokeWidth="1.6" />
      <path
        d="M30 12.5c2.2 1.4 3.6 3.8 3.6 6.5S32.2 24.1 30 25.5c-2.2-1.4-3.6-3.8-3.6-6.5S27.8 13.9 30 12.5Z"
        fill="#fff"
      />
      <circle cx="30" cy="20" r="2.2" fill="#007A3D" />
    </svg>
  );
}

const options: {
  locale: Locale;
  Flag: typeof UkFlag;
  labelKey: "english" | "arabic";
  codeKey: "en" | "ar";
}[] = [
  { locale: "ar", Flag: ArabLeagueFlag, labelKey: "arabic", codeKey: "ar" },
  { locale: "en", Flag: UkFlag, labelKey: "english", codeKey: "en" },
];

export function LanguageSwitcher() {
  const { locale, dict } = useLocaleContext();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const current = options.find((item) => item.locale === locale) ?? options[1];
  const CurrentFlag = current.Flag;

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function selectLocale(next: Locale) {
    setOpen(false);
    if (next === locale) return;
    router.push(switchLocalePath(pathname, next));
  }

  return (
    <div className={`lang-switcher${open ? " is-open" : ""}`} ref={rootRef}>
      <button
        type="button"
        className="lang-switcher-trigger"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listId}
        aria-label={dict.lang.switchLanguage}
        onClick={() => setOpen((value) => !value)}
      >
        <CurrentFlag className="lang-flag" />
        <span className="lang-code">{dict.lang[current.codeKey]}</span>
        <svg className="lang-chevron" viewBox="0 0 12 8" aria-hidden>
          <path
            d="M1 1.5 6 6.5 11 1.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open ? (
        <ul id={listId} className="lang-switcher-menu" role="listbox" aria-label={dict.lang.switchLanguage}>
          {options.map(({ locale: optionLocale, Flag, labelKey, codeKey }) => {
            const selected = optionLocale === locale;
            return (
              <li key={optionLocale} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={`lang-option${selected ? " is-selected" : ""}`}
                  onClick={() => selectLocale(optionLocale)}
                >
                  <Flag className="lang-flag" />
                  <span>{optionLocale === "en" ? dict.lang[codeKey] : dict.lang[labelKey]}</span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
