import Reveal from "./Reveal";
import WaLink from "./WaLink";
import { customMessage } from "@/lib/whatsapp";

const steps = [
  { t: "Sketsa & Konsep", d: "Kita diskusikan ide, ukuran, dan referensi, lalu dibuatkan sketsa awal." },
  { t: "Pemilihan Material", d: "Pilih jenis kayu atau media terbaik sesuai kebutuhan dan anggaran." },
  { t: "Pemahatan / Pelukisan", d: "Karya dikerjakan manual, dengan update progres selama pengerjaan." },
  { t: "Finishing & Pengiriman", d: "Pelapisan akhir, pengemasan aman, dan pengiriman ke alamat Anda." },
];

export default function Order() {
  return (
    <section id="pemesanan" className="bg-sand py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-walnut">Proses Kreatif</p>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl">Cara Memesan</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} className="list-none">
              <Reveal delay={i * 0.08} className="border-t border-ink/20 pt-5">
                <span className="font-serif text-3xl text-walnut">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-xl">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{s.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <WaLink message={customMessage}
            className="rounded-full bg-walnut px-8 py-3 text-sm font-medium text-alabaster transition hover:opacity-90">
            Mulai Pesan Custom
          </WaLink>
        </div>
      </div>
    </section>
  );
}
