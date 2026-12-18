"use client";
import { useState } from "react";
import { Play } from "lucide-react";

export default function VideoPlayer({ videoId, title }: { videoId: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(0);

  const thumbs = [
    `https://i.ytimg.com/vi/${videoId}/hq720.jpg`,
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
  ];

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden bg-ink shadow-[0_24px_60px_-24px_rgba(60,35,15,0.55)] ring-1 ring-ink/10">
        {playing ? (
            <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            width="100%"
            height="100%"
            className="absolute left-0 top-0 block h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Putar video: ${title}`}
            className="group absolute inset-0 h-full w-full cursor-pointer text-left"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbs[thumb]}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              onLoad={(e) => {
                if (e.currentTarget.naturalWidth <= 120 && thumb < thumbs.length - 1) setThumb(thumb + 1);
              }}
              onError={() => {
                if (thumb < thumbs.length - 1) setThumb(thumb + 1);
              }}
            />
            <span className="absolute inset-0 bg-linear-to-t from-ink/70 via-ink/10 to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-walnut text-alabaster shadow-xl ring-8 ring-alabaster/25 transition duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
              <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
            </span>
            <span className="absolute inset-x-4 bottom-3 line-clamp-2 text-xs font-medium uppercase tracking-[0.18em] text-alabaster sm:bottom-4 sm:text-sm">
              {title}
            </span>
          </button>
        )}
      </div>

      <a
        href={`https://www.youtube.com/watch?v=${videoId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-xs text-stone underline underline-offset-4 transition hover:text-ink"
      >
        Video tidak tampil? Buka di YouTube
      </a>
    </div>
  );
}