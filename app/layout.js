import { Cinzel, Cormorant_Garamond, Montserrat } from "next/font/google";
import LanguageProvider from "@/components/LanguageProvider";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
  variable: "--font-cormorant",
});

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-montserrat",
});

export const metadata = {
  title: "Sretana Hair Studio – Friseur in Linz",
  description:
    "Schnitt, Farbe und Styling von Sretana in Linz.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body
        className={`${cinzel.variable} ${cormorant.variable} ${montserrat.variable} bg-beige font-sans text-ink antialiased`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
