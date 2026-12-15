"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import Decor from "@/components/Decor";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative isolate mx-auto flex max-w-6xl scroll-mt-24 flex-col items-center gap-10 px-6 pb-24 pt-14 md:flex-row"
    >
      {/* Ukrasi u pozadini */}
      <Decor name="fen" className="-left-16 bottom-4 w-48 rotate-12 md:w-72" />
      <Decor name="makaze" className="right-4 top-6 w-28 -rotate-12 md:w-40" />

      {/* Tekst */}
      <div className="flex flex-1 flex-col gap-6">
        <span className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-gold-dark">
          <span className="h-px w-10 bg-gold" />
          {t.hero.label}
        </span>

        <h1 className="font-heading text-5xl font-medium leading-tight text-bordo md:text-6xl">
          {t.hero.titleTop}
          <br />
          {t.hero.titleBefore}
          <em className="font-accent text-6xl text-gold-dark md:text-7xl">
            {t.hero.titleAccent}
          </em>
          {t.hero.titleAfter}
        </h1>

        <p className="max-w-md text-lg text-muted">{t.hero.text}</p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#arbeiten"
            className="rounded-full bg-ink px-7 py-4 font-semibold text-cream shadow-[0_8px_0_#c9a35e]"
          >
            {t.hero.buttonWorks}
          </a>
          <a
            href="#kontakt"
            className="rounded-full border-2 border-gold px-7 py-4 font-semibold"
          >
            {t.hero.buttonContact}
          </a>
        </div>
      </div>

      {/* 3D logo */}
      <div className="flex h-[420px] flex-1 flex-col items-center justify-center gap-2 [perspective:1000px] md:h-[540px]">
        <Image
          src="/images/logo-mark.png"
          alt="Sretana Monogramm"
          width={420}
          height={418}
          priority
          className="w-[300px] animate-sway drop-shadow-[0_30px_30px_rgba(63,11,22,0.28)] md:w-[420px]"
        />
        <div className="h-6 w-60 animate-shadow rounded-full bg-[#dccdb4] md:w-72" />
      </div>
    </section>
  );
}
