import type { AedVideo } from "@/lib/aed/aed-videos";

/** One vertical YouTube Short, lazy-loaded (same embed as /promo/y0). */
export function ShortVideo({ video, className = "", caption = true }: { video: AedVideo; className?: string; caption?: boolean }) {
  return (
    <figure className={`m-0 ${className}`}>
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
          title={video.title}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      {caption && <figcaption className="mt-3 text-sm font-semibold leading-snug text-slate-800">{video.title}</figcaption>}
    </figure>
  );
}

/** Horizontal, snap-scrolling row on phones; a grid from sm up. */
export function ShortVideoRow({ videos, cols = 4 }: { videos: AedVideo[]; cols?: 3 | 4 }) {
  return (
    <div
      className={`-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:gap-6 sm:overflow-visible sm:px-0 ${
        cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"
      }`}
    >
      {videos.map((v) => (
        <ShortVideo key={v.id} video={v} className="w-[68%] max-w-[300px] shrink-0 snap-center sm:w-auto" />
      ))}
    </div>
  );
}
