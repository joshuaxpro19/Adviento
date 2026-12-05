"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

type CarouselPhoto = {
  src: string;
  alt: string;
  caption: string;
};

type PhotoCarouselProps = {
  photos: CarouselPhoto[];
};

export function PhotoCarousel({ photos }: PhotoCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback(
    (next: number) => {
      const track = trackRef.current;
      if (!track) {
        return;
      }

      const clamped = Math.max(0, Math.min(photos.length - 1, next));
      setIndex(clamped);
      track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
    },
    [photos.length],
  );

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const next = Math.round(track.scrollLeft / track.clientWidth);
    setIndex(Math.max(0, Math.min(photos.length - 1, next)));
  }, [photos.length]);

  return (
    <figure className="my-8">
      <div className="overflow-hidden rounded-[18px] border border-gold/40 bg-[#eadfce] shadow-soft">
        <div className="flex items-center justify-between border-b border-gold/25 bg-cream/75 px-4 py-2.5">
          <span className="text-[0.5rem] uppercase tracking-[0.3em] text-forest/55">
            El proceso
          </span>
          <span className="text-[0.5rem] uppercase tracking-[0.2em] text-espresso/40">
            {index + 1} / {photos.length}
          </span>
        </div>

        <div className="relative">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                goTo(index - 1);
              }
              if (event.key === "ArrowRight") {
                event.preventDefault();
                goTo(index + 1);
              }
            }}
            tabIndex={0}
            aria-roledescription="carrusel"
            aria-label="Fotos del proceso de la carta"
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {photos.map((photo, photoIndex) => (
              <div
                key={photo.src}
                role="group"
                aria-roledescription="diapositiva"
                aria-label={`Foto ${photoIndex + 1} de ${photos.length}`}
                className="relative aspect-[4/5] w-full shrink-0 snap-center bg-[#f1e7d8] sm:aspect-[4/3]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  quality={85}
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, 680px"
                  draggable={false}
                  className="object-contain p-2 sm:p-4"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Foto anterior"
            className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-cream/90 text-burgundy shadow-soft backdrop-blur transition hover:bg-cream disabled:pointer-events-none disabled:opacity-35 sm:left-3"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === photos.length - 1}
            aria-label="Foto siguiente"
            className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-cream/90 text-burgundy shadow-soft backdrop-blur transition hover:bg-cream disabled:pointer-events-none disabled:opacity-35 sm:right-3"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="border-t border-gold/25 bg-cream/75 px-4 py-3">
          <p
            aria-live="polite"
            className="min-h-5 text-center font-script text-base italic leading-snug text-espresso/65"
          >
            {photos[index]?.caption}
          </p>
          <div className="mt-2 flex items-center justify-center gap-1.5">
            {photos.map((photo, dotIndex) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => goTo(dotIndex)}
                aria-label={`Ir a la foto ${dotIndex + 1}`}
                aria-current={dotIndex === index}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  dotIndex === index
                    ? "w-5 bg-burgundy/70"
                    : "w-1.5 bg-espresso/20 hover:bg-gold/70",
                )}
              />
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-[0.52rem] uppercase tracking-[0.24em] text-espresso/35">
        Desliza para ver el proceso
      </figcaption>
    </figure>
  );
}
