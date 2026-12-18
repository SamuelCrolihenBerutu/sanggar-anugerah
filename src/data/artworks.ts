export const categories = [
  "Seni Ukir Kayu",
  "Seni Rupa / Lukis",
  "Relief & Ornamen",
  "Karya Custom",
] as const;

export type Category = (typeof categories)[number];
export type Status = "Tersedia" | "Pre-Order" | "Terjual";

export interface Artwork {
  slug: string;
  code: string;
  title: string;
  category: Category;
  material: string;
  dimensions: string;
  technique: string;
  status: Status;
  description: string;
  image?: string; // contoh: "/images/relief-gunungan.jpg"
  fit?: "cover" | "contain"; // "contain" = tampil utuh (foto landscape / potongan transparan)
}

export const artworks: Artwork[] = [
    {
    slug: "relief-teuku-umar-cut-nyak-dien", code: "SA-001", title: "Relief Perjuangan Teuku Umar & Cut Nyak Dien",
    category: "Seni Ukir Kayu", material: "Kayu Jati Tua", dimensions: "80 × 120 cm",
    technique: "Ukir relief dalam", status: "Tersedia",
    description: "Menggambarkan kepahlawanan Teuku Umar (berkupiah meukeutop) dan Cut Nyak Dien di tengah pertempuran rakyat Aceh melawan pasukan kolonial Belanda di darat dan pesisir laut.",
    image: "/images/ukir.png",
    fit: "contain",
  },
  {
    slug: "Ukiran Lambang Garuda Pancasila", code: "SA-002", title: "Ukiran Lambang Garuda Pancasila",
    category: "Seni Ukir Kayu", material: "Kayu Jati", dimensions: "60 × 50 cm",
    technique: "Ukir relief timbul (3D)", status: "Pre-Order",
    description: "Menampilkan keagungan lambang negara Garuda Pancasila dengan detail pahatan bulu sayap, perisai lima sila, serta pita semboyan Bhinneka Tunggal Ika yang tegas dan berwibawa. Cocok sebagai hiasan dinding ruang tamu, kantor, maupun instansi.",
    image: "/images/garuda.png",
  },
  {
    slug: "Ukiran Lambang Kodam III/Siliwangi", code: "SA-003", title: "Ukiran Lambang Kodam III/Siliwangi",
    category: "Seni Ukir Kayu", material: "Kayu Jati", dimensions: "50 × 50 cm",
    technique: "Ukir relief timbul (3D)", status: "Tersedia",
    description: "Menampilkan sosok ikonik kepala Macan Siliwangi yang gagah dengan pahatan ekspresi mengaum, lengkap dengan pita semboyan Esa Hilang Dua Terbilang. Melambangkan keberanian, ketangguhan, dan semangat pantang menyerah yang cocok sebagai koleksi maupun hiasan dinding berkarakter.",
    image: "/images/siliwangi.png",
  },
  {
    slug: "Lukisan Potret Jenderal Hoegeng", code: "SA-004", title: "Lukisan Potret Jenderal Hoegeng",
    category: "Seni Rupa / Lukis", material: "Cat Akrilik di atas Kanvas", dimensions: "60 × 80 cm",
    technique: "Lukis kuas ekspresif", status: "Pre-Order",
    description: "Menampilkan potret legendaris Jenderal Hoegeng Iman Santoso dengan sentuhan warna hangat yang tegas, dilengkapi kutipan ikonik Baik menjadi orang penting, tetapi jauh lebih penting menjadi orang baik. Mengabadikan sosok teladan kejujuran dan integritas yang sangat cocok untuk pajangan ruang kerja, kantor, maupun koleksi pribadi.",
    image: "/images/jendral.png",
  },
  {
    slug: "Lukisan Cat Kopi: Kolase Tokoh & Pembangunan", code: "SA-005", title: "Lukisan Cat Kopi: Kolase Tokoh & Pembangunan",
    category: "Seni Rupa / Lukis", material: "Cat Kopi di atas Kanvas (dilengkapi bingkai kayu)", dimensions: "60 × 90 cm",
    technique: "Lukis monokromatik (media kopi)", status: "Terjual",
    description: "Karya seni lukis unik menggunakan media cat kopi bernuansa cokelat sepia klasik yang menampilkan kolase potret tokoh, lanskap bangunan, alat berat, serta aktivitas pembangunan. Perpaduan goresan ekspresif dan warna hangat alami kopi menghadirkan kesan artistik, bersejarah, dan penuh karakter.",
    image: "/images/bupati.png",
    fit: "contain",
  },
  {
    slug: "Ukiran Nama & Gantungan Kunci Custom", code: "SA-006", title: "Ukiran Nama & Gantungan Kunci Custom",
    category: "Seni Ukir Kayu", material: "Kayu Solid / Multipleks", dimensions: "Custom sesuai pesanan",
    technique: "Ukir potong presisi (scroll saw) & finishing cat", status: "Tersedia",
    description: "Karya ukiran kayu custom berbentuk papan nama timbul (3D lettering) dan gantungan kunci dengan sentuhan akhir warna emas metalik yang elegan. Dikerjakan dengan potongan rapi dan presisi, sangat cocok sebagai papan nama meja, hiasan pintu, suvenir, maupun hadiah personal yang berkesan.",
    image: "/images/nama.png",
  },
  {
    slug: "Lukisan Lambang Kodam III/Siliwangi (Maung Siliwangi)", code: "SA-007", title: "Lukisan Lambang Kodam III/Siliwangi (Maung Siliwangi)",
    category: "Seni Rupa / Lukis", material: "Cat Akrilik di atas Kanvas", dimensions: "40 × 50 cm",
    technique: "Lukis kuas ekspresif", status: "Tersedia",
    description: "Menampilkan sosok gagah kepala macan (maung) yang mengaum dengan sapuan warna kuning-oranye yang kontras di atas latar biru cerah, lengkap dengan bendera Merah Putih, senjata tradisional kujang, serta pita semboyan Esa Hilang Dua Terbilang. Melambangkan keberanian, kewibawaan, dan semangat juang yang cocok sebagai hiasan dinding ruang tamu, kantor, maupun koleksi bertema kebangsaan.",
    image: "/images/lukisan.png",
  },
  {
    slug: "Kuda Goyang Kayu Klasik (Mainan Edukasi & Dekorasi)", code: "SA-008", title: "Kuda Goyang Kayu Klasik (Mainan Edukasi & Dekorasi)",
    category: "Karya Custom", material: "Kayu Jati", dimensions: "Sesuai pesanan",
    technique: "Potong, rakit pertukangan kayu, dan finishing cat duco/kayu", status: "Pre-Order",
    description: "Mainan kuda goyang kayu buatan tangan (handmade) dengan perpaduan warna putih, hitam, dan merah yang mencolok. Dirancang dengan konstruksi kayu yang kokoh, sandaran kaki, serta pegangan tangan yang aman dan nyaman. Cocok sebagai mainan edukatif anak sekaligus pelengkap dekorasi bertema klasik atau vintage.",
    image: "/images/kuda.png",
  },
];

export const getArtwork = (slug: string) => artworks.find((a) => a.slug === slug);
