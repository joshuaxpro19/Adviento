"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronUp,
  CloudRain,
  Heart,
  Mail,
  MailOpen,
  Moon,
} from "lucide-react";
import type { Letter } from "@/content/day-13-letters";
import { cn } from "@/lib/cn";

const themeIcons = {
  moon: Moon,
  cloud: CloudRain,
  heart: Heart,
} as const;

export function LetterSelector({ letters }: { letters: Letter[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectorRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const selectedLetter =
    letters.find((letter) => letter.id === selectedId) ?? null;

  useEffect(() => {
    if (!selectedId) {
      return;
    }

    const frame = requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    return () => cancelAnimationFrame(frame);
  }, [selectedId]);

  const handleSelect = (id: string) => {
    if (selectedId === id) {
      setSelectedId(null);
      requestAnimationFrame(() => {
        selectorRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
      return;
    }

    setSelectedId(id);
  };

  const handleClose = () => {
    setSelectedId(null);
    requestAnimationFrame(() => {
      selectorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const SelectedIcon = selectedLetter
    ? themeIcons[selectedLetter.icon]
    : MailOpen;

  return (
    <div>
      <div ref={selectorRef} className="scroll-mt-6">
        <div className="grid gap-3 sm:grid-cols-3">
          {letters.map((letter) => {
            const Icon = themeIcons[letter.icon];
            const isSelected = selectedId === letter.id;

            return (
              <button
                key={letter.id}
                type="button"
                onClick={() => handleSelect(letter.id)}
                aria-expanded={isSelected}
                aria-controls="carta-panel"
                className={cn(
                  "group flex h-full flex-col rounded-[18px] border p-4 text-left shadow-soft transition-colors",
                  isSelected
                    ? "border-burgundy/45 bg-cream"
                    : "border-gold/30 bg-cream/50 hover:border-gold/60 hover:bg-cream/75",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-2xl leading-none text-gold/80">
                    {letter.number}
                  </span>
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
                      isSelected
                        ? "border-burgundy/25 bg-burgundy/10"
                        : "border-gold/40 bg-cream/70",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4",
                        isSelected ? "text-burgundy" : "text-burgundy/60",
                      )}
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <p className="mt-4 font-display text-[1.02rem] leading-tight text-burgundy">
                  {letter.title}
                </p>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-espresso/60">
                  {letter.theme}
                </p>

                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.45rem] font-bold uppercase tracking-[0.2em] text-forest/50">
                  {isSelected ? (
                    <>
                      <MailOpen className="h-3 w-3" aria-hidden="true" />
                      Abierta
                    </>
                  ) : (
                    <>
                      <Mail className="h-3 w-3" aria-hidden="true" />
                      Abrir carta
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {selectedLetter
          ? `Carta abierta: ${selectedLetter.title}`
          : "Ninguna carta abierta."}
      </p>

      <div
        ref={panelRef}
        id="carta-panel"
        className="scroll-mt-6"
      >
        <div className="mt-5">
          <AnimatePresence mode="wait" initial={false}>
            {selectedLetter ? (
              <motion.article
                key={selectedLetter.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="letter-paper rounded-[24px] border border-gold/35 px-5 py-8 shadow-paper sm:px-10 sm:py-10"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
                    Carta {selectedLetter.number}
                  </p>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-cream/70">
                    <SelectedIcon
                      className="h-3.5 w-3.5 text-burgundy/65"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <h2 className="mt-5 text-balance font-display text-[clamp(1.5rem,5.5vw,2.2rem)] leading-tight text-burgundy">
                  {selectedLetter.title}
                </h2>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-espresso/55">
                  {selectedLetter.theme}
                </p>

                <div className="mx-auto mt-5 h-px w-16 bg-gold/50" />

                <div className="mt-6 space-y-4 text-pretty text-[0.96rem] leading-[1.85] text-espresso/80 sm:text-[1.02rem]">
                  {selectedLetter.blocks.map((block, index) =>
                    block.kind === "emphasis" ? (
                      <p
                        key={block.text}
                        className="my-5 rounded-[16px] border border-gold/35 bg-cream/65 px-4 py-4 text-center font-script text-[1.35rem] italic leading-snug text-burgundy sm:text-2xl"
                      >
                        {block.text}
                      </p>
                    ) : (
                      <p
                        key={block.text}
                        className={
                          index === 0
                            ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-[3.2rem] first-letter:leading-[0.72] first-letter:text-burgundy"
                            : undefined
                        }
                      >
                        {block.text}
                      </p>
                    ),
                  )}
                </div>

                <p className="mt-7 font-script text-[1.25rem] italic leading-snug text-burgundy sm:text-[1.45rem]">
                  {selectedLetter.signoff}
                </p>

                <div className="mt-7 flex justify-center">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-burgundy/15 bg-cream/60 px-5 py-3 text-[0.55rem] font-bold uppercase tracking-[0.22em] text-burgundy transition hover:border-burgundy/35 hover:bg-cream"
                  >
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    Elegir otra carta
                  </button>
                </div>
              </motion.article>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="letter-paper rounded-[22px] border border-gold/30 px-6 py-8 text-center shadow-soft"
              >
                <MailOpen
                  className="mx-auto h-5 w-5 text-gold"
                  aria-hidden="true"
                />
                <p className="mt-3 font-display text-lg text-burgundy">
                  Elige una carta
                </p>
                <p className="mx-auto mt-2 max-w-sm text-[0.9rem] leading-relaxed text-espresso/60">
                  Toca la que necesites leer hoy. Puedes abrir las tres, las
                  veces que quieras.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
