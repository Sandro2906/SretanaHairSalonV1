"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import Decor from "@/components/Decor";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="salon" className="relative isolate scroll-mt-24 bg-cream px-6 py-24">
      {/* Ukrasi u pozadini */}
      <Decor name="cetka-ravna" className="-right-6 top-10 w-32 rotate-12 md:right-10 md:w-44" />
      <Decor name="pegla" className="bottom-8 left-4 hidden w-56 -rotate-6 md:block" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-16 md:flex-row">
        {/* Slika sa 3D zlatnim okvirima */}
        <div className="w-full max-w-md flex-1 p-6 [perspective:1200px]">
          <div className="relative [transform:rotateY(12deg)_rotateX(3deg)] [transform-style:preserve-3d]">
            <div className="absolute inset-0 rounded-t-[240px] rounded-b-2xl border-2 border-gold [transform:translate3d(-22px,22px,-60px)]" />
            <div className="absolute inset-0 rounded-t-[240px] rounded-b-2xl border border-gold/60 [transform:translate3d(-44px,44px,-120px)]" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[240px] rounded-b-2xl bg-sand">
              <Image
                src="/images/sretana.jpg"
                alt={t.about.photoAlt}
                fill
                sizes="(min-width: 768px) 450px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Tekst */}
        <div className="flex flex-1 flex-col gap-5">
          <span className="text-xs uppercase tracking-[0.35em] text-gold-dark">
            {t.about.label}
          </span>
          <h2 className="font-heading text-4xl font-medium leading-tight text-bordo md:text-5xl">
            {t.about.titleTop}
            <br />
            <em className="font-accent text-5xl text-gold-dark md:text-6xl">
              {t.about.titleAccent}
            </em>
          </h2>
          <p className="text-muted">{t.about.text1}</p>
          <p className="text-muted">{t.about.text2}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            {t.about.services.map((service) => (
              <span
                key={service}
                className="rounded-full border border-gold px-4 py-2 text-sm"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
