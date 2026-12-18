"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { artworks, categories, type Artwork, type Category } from "@/data/artworks";
import ArtImage from "./ArtImage";
import StatusBadge from "./StatusBadge";
import WaLink from "./WaLink";
import { artworkMessage } from "@/lib/whatsapp";

const ratios = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]"];

export default function Gallery() {
  const [filter, setFilter] = useState<"Semua" | Category>("Semua");
  const [active, setActive] = useState<Artwork | null>(null);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  const list = filter === "Semua" ? artworks : artworks.filter((a) => a.category === filter);

  const close = useCallback(() => { setActive(null); setZoom(false); }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close]);

  const pos = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  };

  return (
    <section id="galeri" className="bg-sand py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-walnut">Katalog</p>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl">Galeri Karya</h2>

        <div className="mt-8 flex flex-wrap gap-2">
          {(["Semua", ...categories] as const).map((c) => (
            <button key={c} type="button" onClick={() => setFilter(c)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                filter === c ? "border-ink bg-ink text-alabaster" : "border-ink/20 text-stone hover:border-ink"
              }`}>
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-flow-dense grid-cols-2 items-start gap-4 lg:grid-cols-3 lg:gap-8">
                    {list.map((a, i) => (
            <motion.button key={a.slug} type="button" onClick={() => setActive(a)}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`group text-left ${a.fit === "contain" ? "col-span-2" : ""}`}>
              <div className={`relative w-full overflow-hidden ${a.fit === "contain" ? "aspect-[16/10] bg-alabaster" : `bg-line ${ratios[i % 3]}`}`}>
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                  <ArtImage art={a} sizes="(min-width:1024px) 33vw, 50vw" />
                </div>
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-serif text-base leading-snug sm:text-lg">{a.title}</h3>
                  <p className="mt-1 text-xs text-stone">{a.category}</p>
                </div>
                <span className="hidden sm:block"><StatusBadge status={a.status} /></span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/70 p-3 sm:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close} role="dialog" aria-modal="true" aria-label={active.title}
          >
            <motion.div
              className="relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-alabaster md:grid-cols-2"
              initial={{ scale: 0.96, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" aria-label="Tutup" onClick={close}
                className="absolute right-3 top-3 z-10 rounded-full bg-alabaster p-2 shadow">
                <X size={20} />
              </button>

              <div
                className={`relative h-[45vh] overflow-hidden bg-sand md:h-auto md:min-h-[70vh] ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
                onClick={(e) => { setOrigin(pos(e)); setZoom((z) => !z); }}
                onMouseMove={(e) => { if (zoom) setOrigin(pos(e)); }}
              >
                <div className="absolute inset-0 transition-transform duration-300"
                  style={{ transform: zoom ? "scale(2.2)" : "scale(1)", transformOrigin: origin }}>
                  <ArtImage art={active} sizes="(min-width:768px) 50vw, 100vw" />
                </div>
                {!zoom && (
                  <span className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-alabaster/90 px-3 py-1 text-xs">
                    <ZoomIn size={14} /> Klik untuk zoom
                  </span>
                )}
              </div>

              <div className="flex flex-col p-6 sm:p-8">
                <StatusBadge status={active.status} />
                <h3 className="mt-4 font-serif text-2xl sm:text-3xl">{active.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{active.description}</p>
                <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
                  {[
                    ["Kode", active.code],
                    ["Kategori", active.category],
                    ["Material", active.material],
                    ["Dimensi", active.dimensions],
                    ["Teknik", active.technique],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-3">
                      <dt className="text-stone">{k}</dt>
                      <dd className="text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto flex flex-col gap-3 pt-8">
                  <WaLink message={artworkMessage(active)}
                    className="rounded-full bg-walnut py-3 text-center text-sm font-medium text-alabaster">
                    Tanya Karya Ini via WhatsApp
                  </WaLink>
                  <Link href={`/karya/${active.slug}`}
                    className="rounded-full border border-ink/30 py-3 text-center text-sm transition hover:bg-ink hover:text-alabaster">
                    Buka Halaman Detail
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
