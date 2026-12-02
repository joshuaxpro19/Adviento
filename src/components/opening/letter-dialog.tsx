"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { site } from "@/content/site";
import { Ornament } from "@/components/ornament";

type LetterDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function LetterDialog({ open, onClose }: LetterDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="letter-dialog"
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-espresso/45 backdrop-blur-[3px] sm:backdrop-blur-[7px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="letter-title"
            className="letter-paper relative z-10 flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[24px] border border-gold/40 shadow-paper sm:max-h-[92dvh] sm:rounded-[24px]"
            initial={{ opacity: 0, y: 36, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.99 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[18px] border border-gold/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-2.5 h-1 w-10 -translate-x-1/2 rounded-full bg-espresso/15 sm:hidden"
            />

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar la carta"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-espresso/10 bg-cream/80 text-espresso/55 transition hover:border-burgundy/20 hover:bg-cream hover:text-burgundy sm:right-4 sm:top-4 sm:h-9 sm:w-9"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative min-h-0 overflow-y-auto overscroll-contain px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-9 sm:px-11 sm:pb-11 sm:pt-12">
              <div className="flex flex-col items-center text-center">
                <Ornament />
                <p className="mt-5 text-[0.5rem] uppercase tracking-[0.3em] text-forest/60 sm:text-[0.55rem] sm:tracking-[0.35em]">
                  {site.letter.eyebrow}
                </p>
              </div>

              <h2
                id="letter-title"
                className="mt-5 text-balance font-display text-[1.65rem] leading-tight text-burgundy sm:mt-6 sm:text-4xl"
              >
                {site.letter.greeting}
              </h2>

              <div className="mt-4 space-y-4 text-[0.95rem] leading-[1.8] text-espresso/80 sm:mt-5 sm:text-base sm:leading-[1.85]">
                {site.letter.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={
                      index === 0
                        ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-[3.4rem] first-letter:leading-[0.72] first-letter:text-burgundy"
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-7 sm:mt-8">
                <div className="space-y-0.5 font-script text-xl italic leading-snug text-espresso/65">
                  {site.letter.closingLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <p className="mt-2 text-balance font-script text-xl italic leading-snug text-burgundy sm:text-2xl">
                  {site.letter.signature}
                </p>
              </div>

              <p className="mt-6 border-t border-gold/25 pt-5 font-script text-lg italic leading-relaxed text-burgundy/75">
                {site.letter.ps}
              </p>

              <div className="mt-7 flex items-center gap-3 sm:mt-8">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
                <span className="h-1.5 w-1.5 rotate-45 bg-gold/70" aria-hidden="true" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
              </div>

              <Link
                href="/calendario"
                className="group mt-6 flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-burgundy px-6 py-4 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-cream shadow-[0_16px_30px_-16px_rgba(114,47,62,0.8)] transition-colors hover:bg-burgundy-deep sm:mt-7 sm:text-[0.68rem] sm:tracking-[0.26em]"
              >
                {site.cta.start}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={onClose}
                className="mt-3 min-h-11 w-full rounded-full px-6 py-2.5 text-[0.62rem] uppercase tracking-[0.28em] text-espresso/45 transition hover:text-burgundy"
              >
                Cerrar
              </button>

              <p className="mt-7 text-center text-[0.55rem] uppercase tracking-[0.35em] text-espresso/35">
                {site.title} · Diciembre {site.year}
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
