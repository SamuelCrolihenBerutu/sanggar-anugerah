import Link from "next/link";
import { Art404, DoodleBackground } from "@/components/NotFoundArt";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden bg-sand px-5 py-12 lg:min-h-[calc(100svh-5rem)]">
      <div className="absolute inset-0 opacity-70">
        <DoodleBackground />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#f2f0ec_30%,transparent_78%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <Art404 />
        <h1 className="mt-6 font-serif text-3xl text-ink sm:text-4xl">Halaman Tidak Ditemukan</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-stone">
          Sepertinya karya atau halaman yang Anda cari sudah berpindah, atau alamatnya keliru.
          Mari kembali ke galeri dan temukan karya lainnya.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-walnut px-8 py-3 text-sm font-medium text-alabaster transition hover:opacity-90"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/#galeri"
            className="rounded-full border border-ink/40 px-8 py-3 text-sm text-ink transition hover:bg-ink hover:text-alabaster"
          >
            Lihat Galeri
          </Link>
        </div>
      </div>
    </section>
  );
}