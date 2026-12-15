"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import Decor from "@/components/Decor";

// Slike radova su u public/images (arbeit-01.jpg ... arbeit-09.jpg)
// Za novu sliku samo dodaj red ovdje - krug se sam podesi
const works = [
  "/images/arbeit-01.jpg",
  "/images/arbeit-02.jpg",
  "/images/arbeit-03.jpg",
  "/images/arbeit-04.jpg",
  "/images/arbeit-05.jpg",
  "/images/arbeit-06.jpg",
  "/images/arbeit-07.jpg",
  "/images/arbeit-08.jpg",
  "/images/arbeit-09.jpg",
];

export default function Works() {
  const { t } = useLanguage();
  const angle = 360 / works.length;

  return (
    <section id="arbeiten" className="relative isolate scroll-mt-24 px-6 pb-28 pt-24">
      {/* Ukrasi u pozadini */}
      <Decor name="makaze" className="-left-6 top-16 w-32 -rotate-12 md:left-10 md:w-48" />
      <Decor name="cesalj" className="-right-10 bottom-10 w-44 md:right-6 md:w-64" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
        <span className="text-xs uppercase tracking-[0.35em] text-gold-dark">
          {t.works.label}
        </span>
        <h2 className="font-heading text-4xl font-medium text-bordo md:text-5xl">
          {t.works.title}
        </h2>
        <p className="max-w-lg text-muted">{t.works.text}</p>

        {/* 3D krug koji se vrti. --radius je manji na mobitelu */}
        <div className="mt-6 flex h-[380px] w-full items-center justify-center [--radius:210px] [perspective:1200px] md:h-[460px] md:[--radius:340px]">
          <div className="relative h-[200px] w-[140px] animate-spin-y [transform-style:preserve-3d] md:h-[270px] md:w-[190px]">
            {works.map((src, i) => (
              <div
                key={src}
                className="absolute inset-0 overflow-hidden rounded-t-[100px] rounded-b-xl border-[3px] border-gold bg-sand"
                style={{
                  transform: `rotateY(${i * angle}deg) translateZ(var(--radius))`,
                }}
              >
                <Image
                  src={src}
                  alt={`${t.works.alt} ${i + 1}`}
                  fill
                  sizes="190px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
