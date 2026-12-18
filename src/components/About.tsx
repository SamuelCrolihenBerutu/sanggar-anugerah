import Reveal from "./Reveal";
import VideoPlayer from "./VideoPlayer";
import { site } from "@/data/site";
import { getYouTubeId } from "@/lib/youtube";

export default function About() {
  const videoId = getYouTubeId(site.video.url);

  return (
    <section id="tentang" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className={videoId ? "lg:col-span-5" : "lg:col-span-12"}>
          <p className="text-xs uppercase tracking-[0.3em] text-walnut">Tentang</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl">Sanggar Anugerah</h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-stone">
            <p>
              Sanggar Anugerah lahir dari kecintaan pada warisan budaya Nusantara. Setiap karya dikerjakan
              dengan tangan, kesabaran, dan penghormatan pada karakter kayu serta cerita di balik setiap motif.
            </p>
            <p>
              Kami melayani kolektor, arsitek, desainer interior, hingga tempat ibadah yang membutuhkan ukiran
              dan lukisan dengan makna dan kualitas yang bertahan lintas generasi.
            </p>
          </div>
        </Reveal>

        {videoId && (
          <div className="lg:col-span-7">
            <VideoPlayer videoId={videoId} title={site.video.title} />
            <p className="mt-4 text-sm leading-relaxed text-stone">{site.video.caption}</p>
          </div>
        )}
      </div>
    </section>
  );
}