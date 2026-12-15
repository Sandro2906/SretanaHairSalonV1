"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Decor from "@/components/Decor";

// Ovdje upisi pravi broj (bez + i razmaka), adresu i Instagram
const PHONE_NUMBER = "436677988330";
const PHONE_TEXT = "+43 667 7988330";
const ADDRESS = "Dauphinestraße 58, 4030 Linz";
const INSTAGRAM = "sretana_hairstudio";
const MAP_QUERY = "Dauphinestraße 58, 4030 Linz";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section
      id="kontakt"
      className="relative isolate mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-12 px-6 py-24 md:flex-row md:items-center"
    >
      {/* Ukrasi u pozadini */}
      <Decor name="makaze" className="right-2 top-6 w-24 rotate-45 md:w-32" />
      <Decor name="pegla" className="-left-6 bottom-10 w-40 rotate-6 md:w-52" />

      {/* Podaci */}
      <div className="flex flex-1 flex-col gap-6">
        <span className="text-xs uppercase tracking-[0.35em] text-gold-dark">
          {t.contact.label}
        </span>
        <h2 className="font-heading text-4xl font-medium text-bordo md:text-5xl">
          {t.contact.title}
        </h2>

        <div className="tilt-3d flex flex-col gap-4 rounded-3xl border border-gold bg-cream p-8 shadow-[14px_14px_0_#c9a35e]">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold-dark">
              {t.contact.address}
            </p>
            <p className="text-lg">{ADDRESS}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold-dark">
              {t.contact.phone}
            </p>
            <a href={`tel:+${PHONE_NUMBER}`} className="text-lg">
              {PHONE_TEXT}
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold-dark">
              {t.contact.hours}
            </p>
            <p>{t.contact.hoursValue}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold-dark">
              Instagram
            </p>
            <a
              href={`https://instagram.com/${INSTAGRAM}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              @{INSTAGRAM}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href={`tel:+${PHONE_NUMBER}`}
            className="rounded-full bg-ink px-7 py-4 font-semibold text-cream shadow-[0_8px_0_#c9a35e]"
          >
            {t.contact.call}
          </a>
          <a
            href={`https://wa.me/${PHONE_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border-2 border-gold px-7 py-4 font-semibold"
          >
            {t.contact.whatsapp}
          </a>
        </div>
      </div>

            {/* Google mapa */}
      <div className="w-full flex-1">
        <iframe
          title={t.contact.mapTitle}
          src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`}
          loading="lazy"
          className="h-[300px] w-full rounded-3xl border border-[#d4c2a0] md:h-[420px]"
        />
      </div>
    </section>
  );
}
