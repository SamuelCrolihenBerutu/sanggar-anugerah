export type Kegiatan = {
  url: string;
  lebar: number; // ukuran asli foto (px), agar bingkai pas tanpa memotong
  tinggi: number;
  judul: string;
  keterangan: string;
};

export const KEGIATAN: Kegiatan[] = [
  {
    url: "/kegiatan/kegiatan-1.jpg",
    lebar: 1280,
    tinggi: 932,
    judul: "Membuat Sketsa",
    keterangan: "Sketsa pensil di atas kanvas sebagai dasar lukisan potret.",
  },
  {
    url: "/kegiatan/kegiatan-2.jpg",
    lebar: 981,
    tinggi: 1280,
    judul: "Melukis Potret",
    keterangan: "Memberi warna pada potret sambil mencocokkan detail dengan foto acuan.",
  },
  {
    url: "/kegiatan/kegiatan-3.jpg",
    lebar: 720,
    tinggi: 776,
    judul: "Melukis Buah",
    keterangan: "Mengisi warna demi warna pada lukisan buah-buahan.",
  },
  {
    url: "/kegiatan/kegiatan-4.jpg",
    lebar: 980,
    tinggi: 1280,
    judul: "Karya Lukis & Ukir",
    keterangan: "Lukisan potret berdampingan dengan relief ukiran kayu.",
  },
  {
    url: "/kegiatan/kegiatan-5.jpg",
    lebar: 720,
    tinggi: 324,
    judul: "Penyerahan Lukisan Gubernur Aceh Muzakir Manaf",
    keterangan: "Momen menyerahkan lukisan potret yang sudah selesai.",
  },
  {
    url: "/kegiatan/kegiatan-6.jpg",
    lebar: 720,
    tinggi: 540,
    judul: "Gerakan Seniman Masuk Sekolah (GSMS) adalah program Kementerian Kebudayaan Republik Indonesia yang menghadirkan seniman profesional ke sekolah-sekolah",
    keterangan: "Pengarahan kepada Siswa/i UPTD SPF SMP Negeri 1 Danau Paris sebelum mulai berkarya.",
  },
  {
    url: "/kegiatan/kegiatan-7.jpg",
    lebar: 720,
    tinggi: 540,
    judul: "Latihan Bersama",
    keterangan: "Anak-anak berlatih di meja masing-masing dengan pendampingan.",
  },
];