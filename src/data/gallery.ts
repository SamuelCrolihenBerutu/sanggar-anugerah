import { artworks } from "@/data/artworks";

export interface GalleryItem {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
}

/**
 * OTOMATIS: mengambil maksimal 7 karya pertama yang sudah punya foto
 * (field `image` di src/data/artworks.ts).
 *
 * Mau memakai daftar sendiri? Hapus blok di bawah, lalu isi manual, contoh:
 *
 * export const galleryItems: GalleryItem[] = [
 *   { src: "/images/foto-1.webp", alt: "Deskripsi foto", title: "Judul", subtitle: "Keterangan" },
 * ];
 */
export const galleryItems: GalleryItem[] = artworks
  .filter((a) => Boolean(a.image))
  .slice(0, 7)
  .map((a) => ({
    src: a.image as string,
    alt: a.title,
    title: a.title,
    subtitle: a.category,
  }));