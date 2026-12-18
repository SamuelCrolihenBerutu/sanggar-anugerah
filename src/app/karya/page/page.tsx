import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { artworks, getArtwork } from "@/data/artworks";
import ArtImage from "@/components/ArtImage";
import StatusBadge from "@/components/StatusBadge";
import WaLink from "@/components/WaLink";
import { artworkMessage } from "@/lib/whatsapp";



export function generateStaticParams() {
  return artworks.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const art = getArtwork(slug);
  if (!art) return {};
  return {
    title: art.title,
    description: art.description,
    openGraph: { title: art.title, description: art.description, images: art.image ? [art.image] : undefined },
  };
}

export default async function ArtworkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const art = getArtwork(slug);
  if (!art) notFound();

  const rows = [
    ["Kode", art.code], ["Kategori", art.category], ["Material", art.material],
    ["Dimensi", art.dimensions], ["Teknik", art.technique],
  ];

  return (
    <article className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
      <Link href="/#galeri" className="inline-flex items-center gap-2 text-sm text-stone hover:text-ink">
        <ArrowLeft size={16} /> Kembali ke galeri
      </Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <ArtImage art={art} sizes="(min-width:1024px) 50vw, 100vw" priority />
        </div>
        <div className="flex flex-col">
          <StatusBadge status={art.status} />
          <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl">{art.title}</h1>
          <p className="mt-5 leading-relaxed text-stone">{art.description}</p>
          <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3">
                <dt className="text-stone">{k}</dt><dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <WaLink message={artworkMessage(art)}
            className="mt-8 rounded-full bg-walnut py-3 text-center text-sm font-medium text-alabaster">
            Tanya Karya Ini via WhatsApp
          </WaLink>
        </div>
      </div>
    </article>
  );
}
