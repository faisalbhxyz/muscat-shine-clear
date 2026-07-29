"use client";

import { FormEvent, useState } from "react";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import { getLocalizedServices } from "@/lib/i18n/services";
import { siteConfig } from "@/lib/site";

export function AppointmentForm() {
  const { locale, dict } = useLocaleContext();
  const services = getLocalizedServices(locale);
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const service = String(form.get("service") || "").trim();
    const date = String(form.get("date") || "").trim();
    const message = String(form.get("message") || "").trim();

    const text = [
      dict.form.waGreeting,
      dict.form.waBookLine,
      `${dict.form.waName}: ${name}`,
      `${dict.form.waPhone}: ${phone}`,
      `${dict.form.waService}: ${service}`,
      `${dict.form.waDate}: ${date || dict.form.waFlexible}`,
      message ? `${dict.form.waDetails}: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  }

  return (
    <div className="appointment-panel">
      <form className="appointment-form" onSubmit={onSubmit}>
        <div className="form-row">
          <label>
            {dict.form.fullName}
            <input
              name="name"
              required
              placeholder={dict.form.namePlaceholder}
              autoComplete="name"
            />
          </label>
          <label>
            {dict.form.phone}
            <input
              name="phone"
              required
              placeholder={dict.form.phonePlaceholder}
              autoComplete="tel"
              inputMode="tel"
            />
          </label>
        </div>
        <div className="form-row">
          <label>
            {dict.form.service}
            <select name="service" required defaultValue="">
              <option value="" disabled>
                {dict.form.selectService}
              </option>
              {services.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            {dict.form.preferredDate}
            <input name="date" type="date" />
          </label>
        </div>
        <label>
          {dict.form.message}
          <textarea
            name="message"
            rows={4}
            placeholder={dict.form.messagePlaceholder}
          />
        </label>
        <div className="form-actions">
          <button type="submit" className="btn btn-whatsapp">
            <WhatsAppIcon /> {dict.form.sendWhatsapp}
          </button>
          <a className="btn btn-primary" href={siteConfig.phoneHref}>
            <PhoneIcon /> {dict.form.callPhone} {siteConfig.phone}
          </a>
        </div>
        {submitted ? (
          <p className="form-note">{dict.form.openingWa}</p>
        ) : (
          <p className="form-note">{dict.form.confirmNote}</p>
        )}
      </form>
    </div>
  );
}
