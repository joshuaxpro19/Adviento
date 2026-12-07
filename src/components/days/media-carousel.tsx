"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";

export type MediaCarouselItem =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string; alt: string };

type MediaCarouselProps = {
  items: MediaCarouselItem[];
  title?: string;
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 52 : -52,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -52 : 52,
    opacity: 0,
  }),
};

function VideoMedia({ item }: { item: Extract<MediaCarouselItem, { kind: "video" }> }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    return () => {
      video?.pause();
    };
  }, []);

  const togglePlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  }, []);

  return (
    <div className="relative h-full w-full">
      <video
        ref={videoRef}
        src={item.src}
        aria-label={item.alt}
        playsInline
        preload="metadata"
        draggable={false}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        className="h-full w-full object-contain p-2 sm:p-4"
      />

      {!playing ? (
        <span className="absolute left-3 top-3 rounded-full bg-espresso/55 px-2 py-1 text-[0.45rem] uppercase tracking-[0.24em] text-cream">
          Video
        </span>
      ) : null}

      <button
        type="button"
        onClick={togglePlayback}
        aria-label={playing ? "Pausar video" : "Reproducir video"}
        className={cn(
          "absolute z-10 flex items-center justify-center rounded-full border border-gold/50 bg-cream/90 text-burgundy shadow-paper backdrop-blur transition hover:bg-cream",
          playing
            ? "bottom-3 right-3 h-10 w-10"
            : "left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2",
        )}
      >
        {playing ? (
          <Pause className="h-4 w-4" fill="currentColor" aria-hidden="true" />
        ) : (
          <Play
            className="ml-0.5 h-6 w-6"
            fill="currentColor"
            aria-hidden="true"
          />
        )}
      </button>
    </div>
  );
}

export function MediaCarousel({
  items,
  title = "Nuestros recuerdos",
}: MediaCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const current = items[index];

  useEffect(() => {
    if (!current) {
      return;
    }

    const adjacent = [items[index + 1], items[index - 1]];
    for (const item of adjacent) {
      if (item && item.kind === "image") {
        const image = new window.Image();
        image.src = item.src;
      }
    }
  }, [index, items, current]);

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(items.length - 1, next));
      if (clamped === index) {
        return;
      }

      setDirection(clamped > index ? 1 : -1);
      setIndex(clamped);
    },
    [index, items.length],
  );

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.x < -60) {
        goTo(index + 1);
      } else if (info.offset.x > 60) {
        goTo(index - 1);
      }
    },
    [goTo, index],
  );

  if (!current) {
    return null;
  }

  return (
    <figure className="my-8">
      <div
        tabIndex={0}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Fotos y videos de nuestros recuerdos"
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
        className="overflow-hidden rounded-[18px] border border-gold/40 bg-[#eadfce] shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <div className="flex items-center justify-between border-b border-gold/25 bg-cream/75 px-4 py-2.5">
          <span className="text-[0.5rem] uppercase tracking-[0.3em] text-forest/55">
            {title}
          </span>
          <span
            aria-live="polite"
            className="text-[0.55rem] uppercase tracking-[0.2em] text-espresso/50"
          >
            {index + 1} / {items.length}
          </span>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[4/3]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeOut" }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={handleDragEnd}
                role="group"
                aria-roledescription="diapositiva"
                aria-label={`${current.kind === "video" ? "Video" : "Foto"} ${index + 1} de ${items.length}`}
                className="absolute inset-0 cursor-grab active:cursor-grabbing"
              >
                {current.kind === "image" ? (
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    unoptimized
                    loading="eager"
                    draggable={false}
                    sizes="(max-width: 640px) 92vw, 680px"
                    className="object-contain p-2 sm:p-4"
                  />
                ) : (
                  <VideoMedia item={current} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Anterior"
            className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-cream/90 text-burgundy shadow-soft backdrop-blur transition hover:bg-cream disabled:pointer-events-none disabled:opacity-35 sm:left-3"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === items.length - 1}
            aria-label="Siguiente"
            className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-cream/90 text-burgundy shadow-soft backdrop-blur transition hover:bg-cream disabled:pointer-events-none disabled:opacity-35 sm:right-3"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="border-t border-gold/25 bg-cream/75 px-4 py-3">
          <div className="flex items-center justify-between text-[0.5rem] uppercase tracking-[0.24em] text-espresso/40">
            <span>{current.kind === "video" ? "Video" : "Foto"}</span>
            <span>{items.length} recuerdos</span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-espresso/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-burgundy/70 via-burgundy to-gold/80 transition-[width] duration-500"
              style={{ width: `${((index + 1) / items.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-[0.52rem] uppercase tracking-[0.24em] text-espresso/35">
        Desliza para verlas todas
      </figcaption>
    </figure>
  );
}
