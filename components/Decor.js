import Image from "next/image";

// Ukrasi u pozadini (public/images/decor)
const images = {
  fen: { src: "/images/decor/fen.png", width: 634, height: 700 },
  makaze: { src: "/images/decor/makaze.png", width: 700, height: 484 },
  pegla: { src: "/images/decor/pegla.png", width: 700, height: 379 },
  "cetka-okrugla": { src: "/images/decor/cetka-okrugla.png", width: 698, height: 700 },
  "cetka-ravna": { src: "/images/decor/cetka-ravna.png", width: 272, height: 700 },
  cesalj: { src: "/images/decor/cesalj.png", width: 700, height: 590 },
};

// Upotreba: <Decor name="fen" className="left-0 top-10 w-60" />
// Sekcija u kojoj stoji mora imati klase "relative isolate",
// tada je ukras iza teksta i slika, ali ispred pozadine sekcije.
export default function Decor({ name, className = "" }) {
  const image = images[name];

  return (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt=""
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 h-auto select-none opacity-30 ${className}`}
    />
  );
}
