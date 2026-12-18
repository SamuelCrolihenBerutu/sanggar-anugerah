import Link from "next/link";
import Logo from "./Logo";

const links = [
  { href: "/#galeri", label: "Galeri" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/#pemesanan", label: "Pemesanan" },
  { href: "/#lokasi", label: "Lokasi" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-alabaster/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Logo invert />
        <nav className="flex flex-wrap gap-6 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-alabaster">{l.label}</Link>
          ))}
        </nav>
      </div>
      <p className="border-t border-alabaster/10 pb-24 pt-5 text-center text-xs text-alabaster/50 sm:pb-5">
        © {new Date().getFullYear()} Sanggar Anugerah. Seluruh hak cipta dilindungi.
      </p>
    </footer>
  );
}
