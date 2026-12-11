"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Poem } from "@/content/day-10-poems";
import { cn } from "@/lib/cn";

type PoemBookProps = {
  poems: Poem[];
};

const pageVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 46,
    rotateY: direction * -6,
    scale: 0.99,
  }),
  center: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -46,
    rotateY: direction * 6,
    scale: 0.99,
  }),
};

export function PoemBook({ poems }: PoemBookProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hasInteracted, setHasInteracted] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const goTo = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(poems.length - 1, nextIndex));

      if (clamped === index) {
        return;
      }

      setHasInteracted(true);
      setDirection(clamped > index ? 1 : -1);
      setIndex(clamped);

      requestAnimationFrame(() => {
        bookRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    },
    [index, poems.length],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
        return;
      }

      const target = event.target;

      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      event.preventDefault();

      if (event.key === "ArrowLeft") {
        goTo(index - 1);
      } else {
        goTo(index + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goTo, index]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];

    if (!touch) {
      return;
    }

    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];

    touchStart.current = null;

    if (!start || !touch) {
      return;
    }

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (
      Math.abs(deltaX) < 40 ||
      Math.abs(deltaX) < Math.abs(deltaY) * 1.2
    ) {
      return;
    }

    if (deltaX < 0) {
      goTo(index + 1);
    } else {
      goTo(index - 1);
    }
  };

  const handleTouchCancel = () => {
    touchStart.current = null;
  };

  const poem = poems[index];

  if (!poem) {
    return null;
  }

  const isFinal = index === poems.length - 1;
  const showDiscoveryHint = index === 0 && !hasInteracted;

  return (
    <div ref={bookRef} data-poem-book className="scroll-mt-6">
      {showDiscoveryHint ? (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mx-auto mb-2 flex w-full max-w-2xl items-center justify-center gap-2 px-2"
        >
          <motion.span
            aria-hidden="true"
            animate={{ x: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ChevronLeft className="h-3.5 w-3.5 text-gold" />
          </motion.span>
          <span className="text-center text-[0.55rem] font-bold uppercase leading-relaxed tracking-[0.18em] text-burgundy/75">
            Desliza para descubrir los poemas
          </span>
          <motion.span
            aria-hidden="true"
            animate={{ x: [0, 4, 0], opacity: [0.45, 1, 0.45] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ChevronRight className="h-3.5 w-3.5 text-gold" />
          </motion.span>
        </motion.div>
      ) : null}

      <div
        data-poem-viewport
        className="relative mx-auto w-full max-w-2xl"
        style={{ perspective: 1100 }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
      >
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.article
            key={index}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: "easeInOut" }}
            style={{ transformStyle: "preserve-3d", touchAction: "pan-y" }}
            className={cn(
              "relative flex min-h-[22rem] flex-col overflow-hidden rounded-[20px] border px-4 pb-4 pt-5 shadow-paper sm:min-h-[28rem] sm:px-9 sm:pb-6 sm:pt-7",
              isFinal
                ? "border-gold/55 bg-burgundy text-cream"
                : "border-gold/40 bg-[#fbf6ee]",
            )}
            aria-label={`Página ${index + 1} de ${poems.length}: ${poem.title}`}
          >
            <div
              aria-hidden="true"
              className="paper-grain pointer-events-none absolute inset-0"
            />
            {isFinal ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(120% 90% at 50% 0%, rgba(213, 174, 114, 0.22), transparent 55%)",
                }}
              />
            ) : null}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l to-transparent",
                isFinal ? "from-black/10" : "from-espresso/5",
              )}
            />

            <div
              className={cn(
                "flex items-center justify-between gap-4 text-[0.5rem] uppercase tracking-[0.22em] sm:text-[0.52rem] sm:tracking-[0.26em]",
                isFinal ? "text-cream/55" : "text-forest/45",
              )}
            >
              <span>Poema {String(index + 1).padStart(2, "0")}</span>
              <span className={isFinal ? "text-cream/65" : "text-forest/55"}>
                Página {index + 1} de {poems.length}
              </span>
            </div>

            <h2
              className={cn(
                "mt-5 text-balance text-center font-display text-[clamp(1.4rem,5vw,1.95rem)] font-medium leading-tight",
                isFinal ? "text-cream" : "text-burgundy",
              )}
            >
              {poem.title}
            </h2>

            <div className="mx-auto mt-3 flex items-center gap-2">
              <span
                className={cn("h-px w-7", isFinal ? "bg-gold/60" : "bg-gold/45")}
              />
              <span
                className={cn(
                  "h-1 w-1 rotate-45",
                  isFinal ? "bg-gold/80" : "bg-gold/65",
                )}
              />
              <span
                className={cn("h-px w-7", isFinal ? "bg-gold/60" : "bg-gold/45")}
              />
            </div>

            <div className="flex flex-1 flex-col pb-6 pt-5 sm:pb-7 sm:pt-6">
              <p
                className={cn(
                  "mx-auto w-full max-w-[27rem] whitespace-pre-wrap break-words text-left font-script text-[1.15rem] font-medium leading-[1.8] sm:text-[1.3rem]",
                  isFinal ? "text-cream/90" : "text-espresso/85",
                )}
              >
                {poem.verses}
              </p>
            </div>

            <div
              className={cn(
                "mt-auto flex items-center justify-between gap-4 border-t pt-3 text-[0.46rem] uppercase tracking-[0.2em] sm:text-[0.5rem]",
                isFinal
                  ? "border-cream/15 text-cream/50"
                  : "border-gold/20 text-forest/45",
              )}
            >
              <span>Entre versos, tú</span>
              <span aria-hidden="true" className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "h-1 w-1 rounded-full",
                    isFinal ? "bg-gold/80" : "bg-gold/60",
                  )}
                />
                <span
                  className={cn(
                    "h-1 w-1 rounded-full",
                    isFinal ? "bg-gold/45" : "bg-gold/35",
                  )}
                />
                <span
                  className={cn(
                    "h-1 w-1 rounded-full",
                    isFinal ? "bg-gold/25" : "bg-gold/20",
                  )}
                />
              </span>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <p className="sr-only" aria-live="polite">
        Página {index + 1} de {poems.length}: {poem.title}
      </p>

      <div
        aria-hidden="true"
        className="mx-auto mt-3 flex w-full max-w-2xl gap-1.5"
      >
        {poems.map((_, poemIndex) => (
          <span
            key={`page-${poemIndex + 1}`}
            className={cn(
              "h-1 flex-1 rounded-full transition-colors duration-300",
              poemIndex === index
                ? "bg-gold"
                : poemIndex < index
                  ? "bg-gold/55"
                  : "bg-gold/15",
            )}
          />
        ))}
      </div>

      <div className="mx-auto mt-2.5 flex w-full max-w-2xl items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Poema anterior"
          className={cn(
            "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border px-3 py-2 text-[0.5rem] font-semibold uppercase tracking-[0.16em] transition sm:px-4",
            index === 0
              ? "cursor-default border-espresso/10 text-espresso/25"
              : "border-espresso/15 bg-cream/35 text-espresso/60 hover:border-burgundy/30 hover:text-burgundy",
          )}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Anterior</span>
        </button>

        <span
          aria-hidden="true"
          className="text-center text-[0.5rem] uppercase leading-relaxed tracking-[0.16em] text-forest/40"
        >
          {isFinal ? (
            "Fin del libro"
          ) : (
            <>
              <span className="sm:hidden">Desliza para continuar</span>
              <span className="hidden sm:inline">Usa las flechas</span>
            </>
          )}
        </span>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={isFinal}
          aria-label="Poema siguiente"
          className={cn(
            "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border px-3 py-2 text-[0.5rem] font-semibold uppercase tracking-[0.16em] transition sm:px-4",
            isFinal
              ? "cursor-default border-espresso/10 text-espresso/25"
              : "border-espresso/15 bg-cream/35 text-espresso/60 hover:border-burgundy/30 hover:text-burgundy",
          )}
        >
          <span className="hidden sm:inline">Siguiente</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
