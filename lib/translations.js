// Svi tekstovi sajta na jednom mjestu: de (glavni), sr i en.
// Kad mijenjas tekst, promijeni ga u sva tri jezika.

const translations = {
  de: {
    nav: {
      home: "Home",
      salon: "Salon",
      works: "Arbeiten",
      videos: "Videos",
      contact: "Kontakt",
      menu: "Menü öffnen",
    },
    hero: {
      label: "Hair Studio · Linz",
      titleTop: "Wo Haare",
      titleBefore: "zu ",
      titleAccent: "Kunst",
      titleAfter: " werden.",
      text: "Schnitt, Farbe und Styling von Sretana – mit viel Erfahrung, Gefühl für Stil und Zeit für jede Kundin und jeden Kunden.",
      buttonWorks: "Meine Arbeiten",
      buttonContact: "Kontakt",
    },
    about: {
      label: "Über den Salon",
      titleTop: "Ein Studio mit",
      titleAccent: "Herz und Handschrift",
      text1:
        "Hallo, ich bin Sretana. Seit [X] Jahren lebe ich meine Leidenschaft für Haare – von klassischen Schnitten bis zu strahlenden Blondtönen. In meinem Studio in Linz nehme ich mir Zeit für jede Kundin und jeden Kunden.",
      text2:
        "[Kurzer Text: Ausbildung, Spezialgebiete, was den Salon besonders macht.]",
      services: ["Schnitt", "Blond & Balayage", "Farbe", "Styling & Locken"],
      photoAlt: "Sretana, Friseurin in Linz",
    },
    works: {
      label: "Portfolio",
      title: "Meine Arbeiten",
      text: "Eine Auswahl meiner Lieblingslooks – Blondtöne, Balayage und Styling aus dem Studio.",
      alt: "Frisur",
    },
    videos: {
      label: "Einblicke",
      title: "Aus dem Salon",
      text: "Kurze Videos von Verwandlungen und Styling. Wische oder nutze die Pfeile.",
      prev: "Vorheriges Video",
      next: "Nächstes Video",
    },
    contact: {
      label: "Kontakt",
      title: "Besuch mich im Studio",
      address: "Adresse",
      phone: "Telefon & WhatsApp",
      hours: "Öffnungszeiten",
      hoursValue: "Mo–Fr [09:00–18:00] · Sa [08:00–13:00]",
      call: "Anrufen",
      whatsapp: "WhatsApp schreiben",
      mapTitle: "Standort Sretana Hair Studio",
    },
    footer: {
      rights: "Alle Rechte vorbehalten",
      imprint: "Impressum",
      privacy: "Datenschutz",
    },
  },

  sr: {
    nav: {
      home: "Početna",
      salon: "Salon",
      works: "Radovi",
      videos: "Videi",
      contact: "Kontakt",
      menu: "Otvori meni",
    },
    hero: {
      label: "Hair Studio · Linz",
      titleTop: "Gdje kosa",
      titleBefore: "postaje ",
      titleAccent: "umjetnost",
      titleAfter: ".",
      text: "Šišanje, farbanje i styling – Sretana, sa puno iskustva, osjećajem za stil i vremenom za svaku mušteriju.",
      buttonWorks: "Moji radovi",
      buttonContact: "Kontakt",
    },
    about: {
      label: "O salonu",
      titleTop: "Studio sa",
      titleAccent: "srcem i potpisom",
      text1:
        "Zdravo, ja sam Sretana. Već [X] godina živim svoju strast prema kosi – od klasičnih frizura do blistavih plavih nijansi. U svom studiju u Linzu odvajam vrijeme za svaku mušteriju.",
      text2:
        "[Kratak tekst: školovanje, specijalnosti, šta salon čini posebnim.]",
      services: ["Šišanje", "Plava & balayage", "Farbanje", "Styling & lokne"],
      photoAlt: "Sretana, frizerka u Linzu",
    },
    works: {
      label: "Portfolio",
      title: "Moji radovi",
      text: "Izbor mojih omiljenih frizura – plave nijanse, balayage i styling iz studija.",
      alt: "Frizura",
    },
    videos: {
      label: "Iz salona",
      title: "Pogledaj kako nastaje",
      text: "Kratki videi transformacija i stylinga. Prevuci ili koristi strelice.",
      prev: "Prethodni video",
      next: "Sljedeći video",
    },
    contact: {
      label: "Kontakt",
      title: "Posjeti me u studiju",
      address: "Adresa",
      phone: "Telefon i WhatsApp",
      hours: "Radno vrijeme",
      hoursValue: "Pon–Pet [09:00–18:00] · Sub [08:00–13:00]",
      call: "Pozovi",
      whatsapp: "Piši na WhatsApp",
      mapTitle: "Lokacija Sretana Hair Studio",
    },
    footer: {
      rights: "Sva prava zadržana",
      imprint: "Impressum",
      privacy: "Zaštita podataka",
    },
  },

  en: {
    nav: {
      home: "Home",
      salon: "Salon",
      works: "Work",
      videos: "Videos",
      contact: "Contact",
      menu: "Open menu",
    },
    hero: {
      label: "Hair Studio · Linz",
      titleTop: "Where hair",
      titleBefore: "becomes ",
      titleAccent: "art",
      titleAfter: ".",
      text: "Cuts, colour and styling by Sretana – with years of experience, a feel for style and time for every client.",
      buttonWorks: "My work",
      buttonContact: "Contact",
    },
    about: {
      label: "About the salon",
      titleTop: "A studio with",
      titleAccent: "heart and signature",
      text1:
        "Hi, I'm Sretana. For [X] years I have been living my passion for hair – from classic cuts to radiant blonde tones. In my studio in Linz I take time for every client.",
      text2: "[Short text: training, specialities, what makes the salon special.]",
      services: ["Cuts", "Blonde & balayage", "Colour", "Styling & curls"],
      photoAlt: "Sretana, hairdresser in Linz",
    },
    works: {
      label: "Portfolio",
      title: "My work",
      text: "A selection of my favourite looks – blonde tones, balayage and styling from the studio.",
      alt: "Hairstyle",
    },
    videos: {
      label: "Behind the chair",
      title: "From the salon",
      text: "Short videos of transformations and styling. Swipe or use the arrows.",
      prev: "Previous video",
      next: "Next video",
    },
    contact: {
      label: "Contact",
      title: "Visit me at the studio",
      address: "Address",
      phone: "Phone & WhatsApp",
      hours: "Opening hours",
      hoursValue: "Mon–Fri [09:00–18:00] · Sat [08:00–13:00]",
      call: "Call",
      whatsapp: "Message on WhatsApp",
      mapTitle: "Location of Sretana Hair Studio",
    },
    footer: {
      rights: "All rights reserved",
      imprint: "Imprint",
      privacy: "Privacy",
    },
  },
};

export default translations;
