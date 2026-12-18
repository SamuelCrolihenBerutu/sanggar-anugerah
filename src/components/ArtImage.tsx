import Image from "next/image";
import type { Artwork, Category } from "@/data/artworks";

const tones: Record<Category, string> = {
  "Seni Ukir Kayu": "linear-gradient(135deg,#8c6a4a,#5b3f26)",
  "Seni Rupa / Lukis": "linear-gradient(135deg,#a8a29e,#57534e)",
  "Relief & Ornamen": "linear-gradient(135deg,#b08968,#7f5539)",
  "Karya Custom": "linear-gradient(135deg,#78350f,#3b1d08)",
};

export default function ArtImage({
  art, sizes = "(min-width:1024px) 33vw, 100vw", priority = false,
}: { art: Artwork; sizes?: string; priority?: boolean }) {
    if (art.image) {
    const contain = art.fit === "contain";
    return (
      <Image
        src={art.image}
        alt={art.title}
        fill
        sizes={sizes}
        priority={priority}
        className={
          contain
            ? "object-contain p-[5%] drop-shadow-[0_14px_22px_rgba(60,35,15,0.35)]"
            : "object-cover"
        }
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={art.title}
      className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-alabaster/80"
      style={{
        backgroundImage: `repeating-linear-gradient(95deg, rgba(255,255,255,.06) 0 2px, transparent 2px 9px), ${tones[art.category]}`,
      }}
    >
      <span className="text-[10px] uppercase tracking-[0.3em] opacity-70">{art.code}</span>
      <span className="mt-2 font-serif text-xl leading-snug">{art.title}</span>
    </div>
  );
}
