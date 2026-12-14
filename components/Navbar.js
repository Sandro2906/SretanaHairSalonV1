"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";

const languages = ["de", "sr", "en"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { t, lang, setLang } = useLanguage();

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#salon", label: t.nav.salon },
    { href: "#arbeiten", label: t.nav.works },
    { href: "#videos", label: t.nav.videos },
    { href: "#kontakt", label: t.nav.contact },
  ];

  // Dugmad za jezik (DE | SR | EN)
  const languageButtons = (
    <div className="flex items-center gap-1 rounded-full border border-gold p-1 text-xs font-semibold">
      {languages.map((code) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          className={`rounded-full px-3 py-1.5 uppercase ${
            lang === code ? "bg-ink text-cream" : "hover:text-bordo"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[#d6c6ab] bg-beige">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <Image
            src="/images/logo-mark.png"
            alt="Sretana Logo"
            width={54}
            height={54}
          />
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-xl font-semibold tracking-wider text-bordo">
              SRETANA
            </span>
            <span className="text-[10px] tracking-[0.35em] text-bordo">
              HAIR STUDIO
            </span>
          </span>
        </a>

        {/* Linkovi za veliki ekran */}
        <nav className="hidden items-center gap-6 text-sm font-medium uppercase tracking-widest md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-bordo">
              {link.label}
            </a>
          ))}
          {languageButtons}
        </nav>

        {/* Dugme za meni na mobitelu */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-gold px-3 py-2 md:hidden"
          aria-label={t.nav.menu}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Meni na mobitelu */}
      {open && (
        <nav className="flex flex-col gap-1 border-t border-[#d6c6ab] px-6 pb-4 pt-2 text-sm font-medium uppercase tracking-widest md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-2">{languageButtons}</div>
        </nav>
      )}
    </header>
  );
}
