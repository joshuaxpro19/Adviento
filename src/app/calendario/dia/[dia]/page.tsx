import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Atmosphere } from "@/components/atmosphere";
import { DayGate } from "@/components/calendar/day-gate";
import { adventDays, getAdventDay } from "@/content/days";
import { site } from "@/content/site";

export const instant = false;

export function generateStaticParams() {
  return adventDays.map((experience) => ({
    dia: String(experience.day),
  }));
}

export default async function DayPage({
  params,
}: {
  params: Promise<{ dia: string }>;
}) {
  const { dia } = await params;
  const experience = getAdventDay(Number(dia));

  if (!experience) {
    notFound();
  }

  const { Component } = experience;

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <Atmosphere />

      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-4 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-[calc(1.5rem+env(safe-area-inset-top))] sm:px-8 sm:pb-10 sm:pt-8">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/calendario"
            className="inline-flex min-h-10 items-center gap-1.5 text-[0.58rem] uppercase tracking-[0.26em] text-espresso/50 transition hover:text-burgundy"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sm:hidden">Calendario</span>
            <span className="hidden sm:inline">{site.calendar.backToCalendar}</span>
          </Link>
          <span className="text-[0.55rem] uppercase tracking-[0.3em] text-forest/55">
            {site.calendar.dayLabel} {String(experience.day).padStart(2, "0")}
          </span>
        </header>

        <div className="flex flex-1 items-start justify-center py-8 sm:py-10">
          <DayGate day={experience.day}>
            <Component day={experience.day} recipient={site.recipient} />
          </DayGate>
        </div>
      </div>
    </main>
  );
}
