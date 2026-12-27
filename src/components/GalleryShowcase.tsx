"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import FlexCarousel from "./FlexCarousel";
import Reveal from "./Reveal";
import { galleryItems } from "@/data/gallery";

export default function GalleryShowcase() {
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    let ok = false;
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2");
      ok = Boolean(gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      ok = false;
    }
    setWebgl(ok);
  }, []);

  if (galleryItems.length < 3) return null;

  return (
    <section id="jelajah" className="overflow-hidden bg-ink py-16 text-alabaster lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A27E]">Galeri Pilihan</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl">Jelajahi Karya Kami</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-alabaster/70 sm:text-base">
            Geser atau seret untuk menjelajah, lalu ketuk sebuah karya untuk melihatnya lebih dekat.
          </p>
        </Reveal>
      </div>

      <div className="mt-10 lg:mt-14">
        {webgl === false ? (
          <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 lg:px-8">
            {galleryItems.map((item) => (
              <li key={item.src} className="w-[78%] shrink-0 snap-center sm:w-[46%] lg:w-[30%]">
                <div className="relative aspect-[4/3] overflow-hidden bg-alabaster/5">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 78vw"
                    className="object-contain p-3"
                  />
                </div>
                <p className="mt-3 font-serif text-base">{item.title}</p>
                {item.subtitle && <p className="text-xs text-alabaster/60">{item.subtitle}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <div className="relative h-[440px] w-full sm:h-[520px] lg:h-[620px]">
            {webgl && (
              <FlexCarousel
                items={galleryItems}
                preset="liquid"
                intro="rise"
                cardHeight={0.5}
                gap={12}
                squeeze={0.2}
                focusOnClick
                captions
                fit="natural"
                radius={0}
                lensWidth={0.74}
                lensHeight={1.18}
                tilt={62}
                roundness={1}
                bend={0.34}
                reach={0.38}
                curl="twist"
                dispersion={0.45}
                liquid={0}
                followCursor={false}
                autoplay
                interval={5}
                captureWheel={false}
                backdrop={[0.11, 0.098, 0.09]}
              />
            )}
          </div>
        )}
      </div>

      <div className="mx-auto mt-6 max-w-7xl px-5 lg:px-8">
        <Link
          href="/#galeri"
          className="inline-flex rounded-full border border-alabaster/30 px-6 py-3 text-sm text-alabaster transition hover:bg-alabaster hover:text-ink"
        >
          Lihat semua karya
        </Link>
      </div>
    </section>
  );
}