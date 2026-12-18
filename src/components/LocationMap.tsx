import { Clock, MapPin, Navigation } from "lucide-react";
import { site } from "@/data/site";

export default function LocationMap() {
  const address = "74PJ+86F, Sikoran, Kec. Danau Paris, Kabupaten Aceh Singkil, Aceh 24472";
  const q = encodeURIComponent(address);

  return (
    <section id="lokasi" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <p className="text-xs uppercase tracking-[0.3em] text-walnut">Kunjungi Kami</p>
      <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl">Lokasi &amp; Kontak</h2>
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <p className="flex gap-3 text-stone">
            <MapPin className="mt-0.5 shrink-0" size={20} />
            {address}
          </p>
          <div className="flex gap-3 text-stone">
            <Clock className="mt-0.5 shrink-0" size={20} />
            <ul className="space-y-1">
              {site.hours.map((h) => (
                <li key={h.day}>
                  <span className="text-ink">{h.day}</span>: {h.time}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-5 text-sm">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Instagram
            </a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Facebook
            </a>
          </div>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ink/40 px-6 py-3 text-sm transition hover:bg-ink hover:text-alabaster"
          >
            <Navigation size={16} /> Petunjuk Arah
          </a>
        </div>
        <div className="lg:col-span-7">
          <iframe
            title="Peta lokasi Sanggar Anugerah"
            loading="lazy"
            src={`https://www.google.com/maps?q=${q}&z=16&output=embed`}
            className="h-80 w-full border-0 lg:h-[420px]"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
