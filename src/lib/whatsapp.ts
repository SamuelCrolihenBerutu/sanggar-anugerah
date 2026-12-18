import { site } from "@/data/site";
import type { Artwork } from "@/data/artworks";

export const generalMessage =
  "Halo Sanggar Anugerah, saya ingin berkonsultasi mengenai karya seni ukir / seni rupa.";

export const customMessage =
  "Halo Sanggar Anugerah, saya ingin memesan karya custom. Bisa dibantu diskusi konsep dan estimasi biayanya?";

export const artworkMessage = (a: Artwork) =>
  `Halo Sanggar Anugerah, saya tertarik dengan karya ${a.title} (Kode: ${a.code}, Kategori: ${a.category}). Apakah masih tersedia atau bisa dibuatkan custom?`;

export function openWhatsApp(message: string) {
  const url = `https://wa.me/${site.waParts.join("")}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
