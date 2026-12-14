"use client";

import { createContext, useContext, useEffect, useState } from "react";
import translations from "@/lib/translations";

const LanguageContext = createContext(null);

// Cuva izabrani jezik i daje tekstove svim komponentama
export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState("de");

  // Kad se stranica otvori, vrati jezik koji je posjetilac izabrao prosli put
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved && translations[saved]) {
      setLang(saved);
    }
  }, []);

  // Kad se jezik promijeni, zapamti ga i postavi <html lang="...">
  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

// U komponenti: const { t, lang, setLang } = useLanguage();
export function useLanguage() {
  return useContext(LanguageContext);
}
