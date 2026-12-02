"use client";

import { useCallback, useState } from "react";
import { site } from "@/content/site";
import { Atmosphere } from "@/components/atmosphere";
import { Ornament } from "@/components/ornament";
import { Envelope } from "@/components/opening/envelope";
import { LetterDialog } from "@/components/opening/letter-dialog";

export function OpeningExperience() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  const handleOpen = useCallback(() => {
    setEnvelopeOpened(true);
    setLetterOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setLetterOpen(false);
    setEnvelopeOpened(false);
  }, []);

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      <Atmosphere />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-[calc(2.5rem+env(safe-area-inset-top))] sm:px-8 sm:pb-12 sm:pt-20">
        <section className="relative flex w-full max-w-3xl flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[52%] -z-10 hidden h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15 sm:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[52%] -z-10 hidden h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold/15 sm:block"
          />

          <div className="reveal">
            <Ornament label={`Para ${site.recipient}`} />
          </div>

          <p className="reveal reveal-1 mt-5 max-w-[20rem] text-[0.55rem] font-medium uppercase leading-relaxed tracking-[0.3em] text-forest/65 sm:mt-7 sm:max-w-none sm:text-[0.65rem] sm:tracking-[0.42em]">
            {site.intro.eyebrow}
          </p>

          <h1 className="reveal reveal-2 mt-3 font-display text-espresso sm:mt-4">
            <span className="block text-[clamp(2.9rem,12vw,7.5rem)] font-medium leading-[0.86] tracking-[-0.035em]">
              24 días
            </span>
            <span className="mt-1 block font-script text-[clamp(2.5rem,9.5vw,5.6rem)] font-normal italic leading-[0.9] text-burgundy">
              para ti
            </span>
          </h1>

          <p className="reveal reveal-3 mt-6 max-w-xl text-balance font-script text-[clamp(1.25rem,3.6vw,1.9rem)] italic leading-snug text-espresso/80 sm:mt-8">
            {site.intro.quote}
          </p>

          <p className="reveal reveal-4 mt-4 max-w-lg text-pretty text-[0.88rem] leading-relaxed text-espresso/65 sm:mt-5 sm:text-[0.95rem]">
            {site.intro.description}
          </p>

          <div className="reveal reveal-5 w-full">
            <Envelope opened={envelopeOpened} onOpen={handleOpen} />
          </div>

          <div className="reveal reveal-6 mt-7 flex items-center gap-2.5 text-[0.5rem] uppercase tracking-[0.26em] text-espresso/35 sm:mt-9 sm:gap-3 sm:text-[0.55rem] sm:tracking-[0.32em]">
            <span className="h-1 w-1 rounded-full bg-gold" />
            {site.title} · Diciembre {site.year}
            <span className="h-1 w-1 rounded-full bg-gold" />
          </div>
        </section>
      </div>

      <LetterDialog open={letterOpen} onClose={handleClose} />
    </main>
  );
}
