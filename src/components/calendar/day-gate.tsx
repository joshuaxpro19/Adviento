"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, Lock } from "lucide-react";
import { site } from "@/content/site";
import { useLimaClock } from "@/hooks/use-lima-clock";
import { isDayUnlocked } from "@/lib/advent";
import { isLocalPreview } from "@/lib/preview";
import { Ornament } from "@/components/ornament";

export function DayGate({ day, children }: { day: number; children: ReactNode }) {
  const now = useLimaClock();

  if (!now) {
    if (isLocalPreview) {
      return <>{children}</>;
    }

    return (
      <div className="letter-paper w-full max-w-md rounded-[22px] border border-gold/35 px-7 py-12 text-center shadow-soft">
        <Ornament />
        <p className="mt-7 text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          {site.calendar.dayLabel} {String(day).padStart(2, "0")}
        </p>
        <p className="mt-3 font-display text-2xl text-burgundy">
          Abriendo tu sorpresa...
        </p>
        <span className="mx-auto mt-6 block h-px w-16 bg-gold/40" />
      </div>
    );
  }

  if (!isLocalPreview && !isDayUnlocked(day, now)) {
    return (
      <div className="letter-paper w-full max-w-md rounded-[22px] border border-gold/35 px-7 py-10 text-center shadow-soft">
        <Ornament />
        <Lock
          className="mx-auto mt-7 h-5 w-5 text-burgundy/65"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <h1 className="mt-4 font-display text-3xl text-burgundy">
          Todavía no es el día
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-espresso/65">
          {site.calendar.locked(day)}
        </p>
        <Link
          href="/calendario"
          className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-burgundy px-5 py-3 text-[0.6rem] font-bold uppercase tracking-[0.24em] text-cream transition-colors hover:bg-burgundy-deep"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {site.calendar.backToCalendar}
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
