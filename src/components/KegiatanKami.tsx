"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { KEGIATAN } from "../data/kegiatan";

const total = KEGIATAN.length;

/** Ukuran bingkai terbesar yang muat di panggung, dengan rasio asli foto. */
function frame(lebar: number, tinggi: number): CSSProperties {
  const r = lebar / tinggi;
  return {
    width: `min(var(--maks-lebar), calc(var(--tinggi) * ${r}), ${lebar}px)`,
    aspectRatio: `${lebar} / ${tinggi}`,
  };
}

export default function KegiatanKami() {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const active = KEGIATAN[index];

  const go = (i: number) => setIndex((i + total) % total);

  // Mode layar penuh: tombol Esc & panah, halaman tidak ikut bergulir.
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + total) % total);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % total);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoom]);

  const swipe = {
    onPointerDown: (e: PointerEvent) => {
      startX.current = e.clientX;
      swiped.current = false;
    },
    onPointerUp: (e: PointerEvent) => {
      if (startX.current === null) return;
      const dx = e.clientX - startX.current;
      startX.current = null;
      if (Math.abs(dx) > 40) {
        swiped.current = true;
        go(index + (dx < 0 ? 1 : -1));
      }
    },
    onPointerCancel: () => (startX.current = null),
  };

  const arrow =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-stone-900/15 bg-white text-xl leading-none text-stone-700 transition-colors hover:border-[#7a3410] hover:bg-[#7a3410] hover:text-white";

  return (
    <section id="kegiatan" aria-labelledby="judul-kegiatan" className="overflow-hidden bg-[#f2f0ec] py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="mx-auto max-w-xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#7a3410]">Dokumentasi</p>
          <h2 id="judul-kegiatan" className="mt-3 font-serif text-4xl text-stone-900 sm:text-5xl">
            Kegiatan Kami
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
            Keseharian di Sanggar Anugerah, dari sketsa hingga karya jadi.
          </p>
        </header>

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Foto kegiatan"
          tabIndex={0}
          className="relative mt-8 h-[var(--tinggi)] select-none outline-none [--maks-lebar:min(86vw,100%)] [--tinggi:min(112vw,460px)] focus-visible:ring-2 focus-visible:ring-[#7a3410] sm:mt-12 sm:[--maks-lebar:68%] sm:[--tinggi:clamp(360px,66vh,560px)]"
          style={{ touchAction: "pan-y" }}
          {...swipe}
          onDragStart={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(index - 1);
            if (e.key === "ArrowRight") go(index + 1);
          }}
        >
          {KEGIATAN.map((k, i) => {
            // Posisi relatif terhadap foto aktif: -3 ... 3
            let pos = (i - index + total) % total;
            if (pos > total / 2) pos -= total;
            const center = pos === 0;
            const near = Math.abs(pos) === 1;
            return (
              <button
                key={k.url}
                type="button"
                tabIndex={center ? 0 : -1}
                aria-hidden={!center && !near}
                aria-label={center ? `Perbesar ${k.judul}` : `Lihat ${k.judul}`}
                onClick={() => {
                  if (swiped.current) return;
                  if (center) setZoom(true);
                  else go(i);
                }}
                className={`absolute top-1/2 overflow-hidden rounded-xl bg-stone-300 transition-all duration-500 ease-out sm:rounded-2xl ${
                  center
                    ? "z-20 cursor-zoom-in shadow-[0_24px_45px_-18px_rgba(58,32,14,0.55)]"
                    : near
                      ? "z-10 opacity-0 shadow-lg sm:opacity-60 sm:hover:opacity-90"
                      : "pointer-events-none opacity-0"
                }`}
                style={{
                  ...frame(k.lebar, k.tinggi),
                  left: `${50 + Math.sign(pos) * 36}%`,
                  transform: `translate(-50%, -50%) scale(${center ? 1 : 0.62})`,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={k.url} alt={k.judul} draggable={false} className="h-full w-full object-cover" />
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-6 flex max-w-2xl items-center gap-3 sm:gap-6">
          <button type="button" aria-label="Foto sebelumnya" className={arrow} onClick={() => go(index - 1)}>
            ‹
          </button>
          <div aria-live="polite" className="min-h-[7.5rem] flex-1 text-center">
            <p className="text-[11px] tracking-[0.25em] text-stone-500">
              {index + 1} / {total}
            </p>
            <h3 className="mt-1 font-serif text-xl text-stone-900 sm:text-2xl">{active.judul}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{active.keterangan}</p>
          </div>
          <button type="button" aria-label="Foto berikutnya" className={arrow} onClick={() => go(index + 1)}>
            ›
          </button>
        </div>

        <div className="mx-auto mt-4 grid max-w-2xl grid-cols-7 gap-1.5 sm:gap-3">
          {KEGIATAN.map((k, i) => (
            <button
              key={k.url}
              type="button"
              aria-label={`Pilih ${k.judul}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className={`aspect-square overflow-hidden rounded-lg ring-offset-2 ring-offset-[#f2f0ec] transition ${
                i === index ? "ring-2 ring-[#7a3410]" : "opacity-55 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={k.url} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.judul}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-stone-950/95 p-4"
          style={{ touchAction: "none" }}
          onClick={() => !swiped.current && setZoom(false)}
          {...swipe}
        >
          <button
            ref={closeRef}
            type="button"
            aria-label="Tutup"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
            onClick={() => setZoom(false)}
          >
            ×
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={active.url}
            alt={active.judul}
            draggable={false}
            className="max-h-[80vh] max-w-full rounded-lg object-contain"
          />
          <p className="mt-4 text-center text-sm text-stone-200">{active.judul}</p>
        </div>
      )}
    </section>
  );
}