import { Music } from "lucide-react";
import { cn } from "@/lib/cn";

type SongCardProps = {
  number: string;
  title: string;
  artist: string;
  description: string;
  src: string;
  orientation: "portrait" | "landscape";
};

export function SongCard({
  number,
  title,
  artist,
  description,
  src,
  orientation,
}: SongCardProps) {
  const isPortrait = orientation === "portrait";

  return (
    <section className="mt-8 overflow-hidden rounded-[22px] border border-gold/35 bg-cream/60 shadow-soft">
      <div className="flex items-start gap-4 border-b border-gold/25 bg-cream/75 px-5 py-4 sm:px-6">
        <span className="font-display text-3xl leading-none text-gold/80">
          {number}
        </span>
        <div className="min-w-0">
          <h2 className="font-display text-xl leading-tight text-burgundy sm:text-2xl">
            {title}
          </h2>
          <p className="mt-1 text-[0.52rem] uppercase tracking-[0.28em] text-forest/55">
            {artist}
          </p>
        </div>
        <Music
          className="ml-auto mt-1 h-4 w-4 shrink-0 text-gold/70"
          aria-hidden="true"
        />
      </div>

      <div className="px-4 pt-4 sm:px-6">
        <div
          className={cn(
            "mx-auto w-full",
            isPortrait ? "max-w-[18rem] sm:max-w-[22rem]" : "max-w-none",
          )}
        >
          <div
            className={cn(
              "overflow-hidden rounded-[14px] border border-gold/30 bg-espresso/90",
              isPortrait ? "aspect-[9/16]" : "aspect-video",
            )}
          >
            <video
              src={src}
              controls
              playsInline
              preload="metadata"
              aria-label={`Canción ${title} de ${artist}`}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>

      <p className="px-5 py-5 text-pretty text-[0.95rem] leading-[1.8] text-espresso/80 sm:px-6 sm:text-base">
        {description}
      </p>
    </section>
  );
}
