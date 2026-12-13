import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { LetterSelector } from "@/components/days/letter-selector";
import { letters } from "@/content/day-13-letters";
import { site } from "@/content/site";

export function Day13() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">13</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Cartas
          </span>
        </div>
        <p className="mt-5 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.1rem,8vw,3.9rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          Tres cartas
          <span className="mt-2 block font-script text-[clamp(1.9rem,7.6vw,3.4rem)] font-normal italic leading-[0.95] text-burgundy">
            para cuando las necesites
          </span>
        </h1>
        <div className="mt-5">
          <Ornament />
        </div>
      </header>

      <div className="mt-8">
        <LetterSelector letters={letters} />
      </div>

      <footer className="mt-9 flex flex-col items-center gap-4 text-center">
        <Ornament />
        <p className="text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          Tres cartas · Día 13
        </p>
        <Link
          href="/calendario"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-burgundy/15 bg-cream/70 px-5 py-3 text-[0.58rem] font-bold uppercase tracking-[0.24em] text-burgundy transition hover:border-burgundy/30 hover:bg-cream"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {site.calendar.backToCalendar}
        </Link>
      </footer>
    </article>
  );
}
