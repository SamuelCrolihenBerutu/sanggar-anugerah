"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import WaLink from "./WaLink";
import { generalMessage } from "@/lib/whatsapp";

const links = [
  { href: "/#beranda", label: "Beranda" },
  { href: "/#galeri", label: "Galeri Karya" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/#pemesanan", label: "Pemesanan" },
  { href: "/#lokasi", label: "Lokasi" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full transform-gpu border-b border-line bg-alabaster">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:h-20 lg:px-8">
          <Link href="/" aria-label="Beranda"><Logo /></Link>

          {/* Menu desktop */}
          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-stone transition hover:text-ink">
                {l.label}
              </Link>
            ))}
            <WaLink
              message={generalMessage}
              className="rounded-full border border-ink/40 px-5 py-2 text-sm text-ink transition hover:bg-ink hover:text-alabaster"
            >
              Konsultasi
            </WaLink>
          </nav>

          {/* Tombol menu HP */}
          <button type="button" aria-label="Buka menu" className="lg:hidden" onClick={() => setOpen(true)}>
            <Menu size={26} />
          </button>
        </div>
      </header>

      {/* Menu HP (slide dari kanan) */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-ink/40"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed right-0 top-0 z-50 flex h-dvh w-[82%] max-w-sm flex-col bg-alabaster px-6 pb-8 pt-6 shadow-xl"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
            >
              <button type="button" aria-label="Tutup menu" className="self-end text-ink" onClick={() => setOpen(false)}>
                <X size={26} />
              </button>

              <nav className="mt-8 flex flex-col gap-6">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-serif text-2xl text-ink"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>

              {/* Tombol Konsultasi: selalu di bagian paling bawah */}
              <WaLink
                message={generalMessage}
                className="mt-auto w-full rounded-full bg-walnut py-3.5 text-center text-sm font-medium text-alabaster transition hover:opacity-90"
              >
                Konsultasi via WhatsApp
              </WaLink>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}