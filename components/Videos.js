"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import Decor from "@/components/Decor";

// Videi: public/videos/video-01.mp4 ... video-21.mp4
// Slike prije pokretanja: public/images/videos/video-01.jpg ...
// Ako dodas novi video, samo povecaj broj VIDEO_COUNT
const VIDEO_COUNT = 21;

const videos = Array.from({ length: VIDEO_COUNT }, (_, i) => {
  const number = String(i + 1).padStart(2, "0");
  return {
    src: `/videos/video-${number}.mp4`,
    poster: `/images/videos/video-${number}.jpg`,
  };
});

const STEP = 24; // ugao izmedju dva videa na luku (u stepenima)
const VISIBLE = 3; // koliko videa se vidi lijevo i desno od glavnog

export default function Videos() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const videoRefs = useRef([]);
  const dragStart = useRef(null);
  const wasDragged = useRef(false);

  function next() {
    setActive((active + 1) % videos.length);
  }

  function prev() {
    setActive((active - 1 + videos.length) % videos.length);
  }

  // Pusti samo glavni video, ostale pauziraj
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === active) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [active]);

  // Koliko je video udaljen od glavnog (-10 ... 10), traka je beskonacna
  function getOffset(i) {
    let offset = i - active;
    if (offset > videos.length / 2) offset -= videos.length;
    if (offset < -videos.length / 2) offset += videos.length;
    return offset;
  }

  // Prevlacenje misem ili prstom
  function handlePointerDown(e) {
    dragStart.current = e.clientX;
  }

  function handlePointerUp(e) {
    if (dragStart.current === null) return;
    const distance = e.clientX - dragStart.current;
    dragStart.current = null;
    wasDragged.current = Math.abs(distance) > 40;
    if (distance < -40) next();
    if (distance > 40) prev();
  }

  function handleKeyDown(e) {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  }

  return (
    <section id="videos" className="relative isolate scroll-mt-24 overflow-hidden bg-sand px-6 py-24">
      {/* Ukrasi u pozadini */}
      <Decor name="cetka-okrugla" className="-left-8 top-10 w-32 md:left-8 md:w-44" />
      <Decor name="fen" className="-right-12 bottom-6 w-44 -scale-x-100 md:right-4 md:w-64" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
        <span className="text-xs uppercase tracking-[0.35em] text-gold-dark">
          {t.videos.label}
        </span>
        <h2 className="font-heading text-4xl font-medium text-bordo md:text-5xl">
          {t.videos.title}
        </h2>
        <p className="max-w-xl text-muted">{t.videos.text}</p>
      </div>

      {/* 3D polukrug sa videima */}
      <div
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative mx-auto mt-10 h-[400px] max-w-6xl cursor-grab touch-pan-y select-none [--r:380px] [perspective:1400px] active:cursor-grabbing md:h-[540px] md:[--r:640px]"
      >
        {videos.map((video, i) => {
          const offset = getOffset(i);
          const distance = Math.abs(offset);
          const isActive = offset === 0;
          const isVisible = distance <= VISIBLE;

          return (
            <div
              key={video.src}
              onClick={() => {
                // poslije prevlacenja klik se ne racuna
                if (wasDragged.current) return;
                setActive(i);
              }}
              className="absolute left-1/2 top-1/2 -ml-[90px] -mt-[160px] h-[320px] w-[180px] transition-[transform,opacity,filter] duration-700 md:-ml-[125px] md:-mt-[222px] md:h-[444px] md:w-[250px]"
              style={{
                transform: `translateZ(calc(var(--r) * -1)) rotateY(${
                  offset * STEP
                }deg) translateZ(var(--r)) scale(${isActive ? 1.08 : 0.9})`,
                opacity: isVisible ? 1 - distance * 0.18 : 0,
                filter: isActive ? "none" : "brightness(0.6)",
                zIndex: 100 - distance,
                pointerEvents: isVisible ? "auto" : "none",
              }}
            >
              <video
                ref={(el) => (videoRefs.current[i] = el)}
                src={video.src}
                poster={video.poster}
                muted
                loop
                playsInline
                preload={isActive ? "auto" : "none"}
                className={`h-full w-full rounded-3xl object-cover ${
                  isActive
                    ? "border-4 border-gold shadow-[0_30px_60px_rgba(28,23,20,0.35)]"
                    : "border-2 border-cream"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Strelice i brojac */}
      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          onClick={prev}
          aria-label={t.videos.prev}
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold text-xl hover:bg-ink hover:text-cream"
        >
          ←
        </button>
        <span className="min-w-16 text-center font-heading text-lg">
          {active + 1} / {videos.length}
        </span>
        <button
          onClick={next}
          aria-label={t.videos.next}
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold text-xl hover:bg-ink hover:text-cream"
        >
          →
        </button>
      </div>
    </section>
  );
}
