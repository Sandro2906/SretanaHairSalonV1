"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#salon", label: t.nav.salon },
    { href: "#arbeiten", label: t.nav.works },
    { href: "#videos", label: t.nav.videos },
    { href: "#kontakt", label: t.nav.contact },
  ];

  return (
    <footer className="bg-sand px-6 pb-7 pt-14 text-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <Image
            src="/images/logo-word.png"
            alt="Sretana Hair Studio"
            width={280}
            height={79}
          />
          <nav className="flex flex-wrap gap-6 text-sm uppercase tracking-widest">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gold-dark hover:text-bordo"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-[#c9b79a] pt-5 text-sm md:flex-row">
          <span>
            © 2026 Sretana Hair Studio · {t.footer.rights}
          </span>
          <span>
            {t.footer.imprint} · {t.footer.privacy}
          </span>
        </div>
      </div>
    </footer>
  );
}
