# Sretana Hair Studio – sajt

Next.js + React + Tailwind CSS + JavaScript. Dizajn: V1 bež (bež pozadina, crveni naslovi, zlatni detalji).
Jezici: njemački (glavni), srpski i engleski.

## Pokretanje

```bash
npm install
npm run dev
```

Zatim otvori http://localhost:3000

## Folderi

```
app/
  layout.js              fontovi, naslov stranice, jezik
  page.js                slaže sve sekcije redom
  globals.css            boje, fontovi i 3D animacije
components/
  LanguageProvider.js    pamti izabrani jezik (DE / SR / EN)
  Navbar.js              meni + izbor jezika
  Hero.js                početna sa 3D logom koji se okreće
  About.js               o salonu (slika Sretane)
  Works.js               moji radovi – 3D krug koji se vrti
  Videos.js              3D polukrug sa videima (prevlačenje i strelice)
  Contact.js             adresa, telefon, WhatsApp, Instagram, mapa
  Footer.js              footer
lib/
  translations.js        SVI TEKSTOVI na sva 3 jezika
public/
  images/                logo, slike radova (arbeit-01 … arbeit-09), sretana.jpg
  images/videos/         slike koje se vide prije nego što video krene
  videos/                videi (video-01 … video-21)
```

## Šta treba popuniti

- **Tekstovi u [zagradama]** (godine iskustva, kratak tekst o salonu, radno vrijeme): u `lib/translations.js`, za sva 3 jezika
- **Telefon, adresa, Instagram, mapa:** na vrhu fajla `components/Contact.js`
- **Impressum i Datenschutz:** za Austriju su obavezni – to su još prazne stavke u footeru

## Dodavanje novih slika i videa

- **Nova slika rada:** stavi je u `public/images` (npr. `arbeit-10.jpg`) i dodaj red u nizu `works` u `Works.js`
- **Novi video:** stavi ga u `public/videos` kao `video-22.mp4`, sliku u `public/images/videos/video-22.jpg`, i u `Videos.js` povećaj `VIDEO_COUNT` na 22

Videi su smanjeni na 720×1280, bez zvuka, da se sajt brzo učitava.
