import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Atmosphere } from "@/components/atmosphere";
import { Ornament } from "@/components/ornament";
import { AdventCalendar } from "@/components/calendar/advent-calendar";
import { site } from "@/content/site";
import { adventDays } from "@/content/days";

export const metadata: Metadata = {
  title: "El calendario",
};

export default function CalendarPage() {
  const days = adventDays.map((experience) => ({
    day: experience.day,
    title: experience.title,
  }));

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <Atmosphere />

      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-[calc(1.5rem+env(safe-area-inset-top))] sm:px-8 sm:pb-12 sm:pt-8">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.58rem] uppercase tracking-[0.26em] text-espresso/50 transition hover:text-burgundy"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sm:hidden">Carta</span>
            <span className="hidden sm:inline">{site.calendar.backToLetter}</span>
          </Link>
          <span className="text-[0.5rem] uppercase tracking-[0.26em] text-forest/55 sm:text-[0.55rem] sm:tracking-[0.3em]">
            {site.calendar.eyebrow}
          </span>
        </header>

        <section className="mt-8 flex flex-col items-center text-center sm:mt-14">
          <Ornament label={`Para ${site.recipient}`} />
          <h1 className="mt-5 font-display text-[clamp(2.4rem,9vw,4.6rem)] font-medium leading-none tracking-[-0.03em] text-espresso sm:mt-6">
            {site.calendar.title}
          </h1>
          <p className="mt-3 font-script text-xl italic text-burgundy/80 sm:text-3xl">
            {site.calendar.quote}
          </p>
        </section>

        <AdventCalendar days={days} />

        <footer className="mt-auto pt-10 text-center sm:pt-12">
          <div className="mx-auto flex max-w-xs items-center gap-3 text-gold/70">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/50" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold/60" aria-hidden="true" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/50" />
          </div>
          <p className="mt-5 text-[0.55rem] uppercase tracking-[0.32em] text-espresso/35">
            {site.title} · Diciembre {site.year}
          </p>
        </footer>
      </div>
    </main>
  );
}
