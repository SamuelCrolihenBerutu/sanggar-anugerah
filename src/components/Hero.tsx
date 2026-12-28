import Link from "next/link";
import ArtImage from "./ArtImage";
import Relief3D from "./Relief3D";
import WaLink from "./WaLink";
import Reveal from "./Reveal";
import { artworks } from "@/data/artworks";
import { customMessage } from "@/lib/whatsapp";

export default function Hero() {
  const featured = artworks[0];
  return (
    <section
      id="beranda"
      className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20"
    >
      <Reveal className="lg:col-span-5">
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-walnut">Seni Ukir &amp; Seni Rupa</p>
        <h1 className="font-serif text-4xl leading-tight sm:text-5xl xl:text-6xl">
          Menjaga Jiwa dalam Setiap Pahatan &amp; Goresan
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-stone">
          Karya ukir kayu dan seni rupa buatan tangan, dari ornamen rumah hingga pesanan khusus
          untuk tempat ibadah dan ruang pribadi Anda.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#galeri" className="rounded-full border border-ink/40 px-7 py-3 text-sm transition hover:bg-ink hover:text-alabaster">
            Lihat Galeri
          </a>
          <WaLink message={customMessage}
            className="rounded-full bg-walnut px-7 py-3 text-sm font-medium text-alabaster transition hover:opacity-90">
            Pesan Custom
          </WaLink>
        </div>
      </Reveal>

      <div className="lg:col-span-7">
        <Link href={`/karya/${featured.slug}`} aria-label={`Lihat detail ${featured.title}`} className="block">
          {featured.image ? (
            <Relief3D src={featured.image} alt={featured.title} />
          ) : (
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
              <ArtImage art={featured} sizes="(min-width: 1024px) 58vw, 100vw" priority />
            </div>
          )}
        </Link>
        <div className="mt-5 border-l-2 border-walnut pl-4">
          <p className="text-[11px] uppercase tracking-[0.25em] text-walnut">Karya Pilihan · {featured.code}</p>
          <h2 className="mt-2 font-serif text-xl leading-snug sm:text-2xl">{featured.title}</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone">{featured.description}</p>
        </div>
      </div>
    </section>
  );
}