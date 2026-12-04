"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { AnimatePresence, motion } from "motion/react";
import { Lock, Sparkles } from "lucide-react";
import { site } from "@/content/site";
import { useLimaClock } from "@/hooks/use-lima-clock";
import { ADVENT_DAYS, getAdventProgress, isDayUnlocked } from "@/lib/advent";
import { isLocalPreview } from "@/lib/preview";
import { cn } from "@/lib/cn";

export type CalendarDayMeta = {
  day: number;
  title: string;
};

export function AdventCalendar({ days }: { days: CalendarDayMeta[] }) {
  const router = useRouter();
  const now = useLimaClock();
  const [message, setMessage] = useState<string | null>(null);
  const [pressedDay, setPressedDay] = useState<number | null>(null);
  const toastTimer = useRef<number | null>(null);

  const contentDays = useMemo(
    () => new Set(days.map((experience) => experience.day)),
    [days],
  );

  const progress = now ? getAdventProgress(now) : null;

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const showMessage = (text: string, day: number) => {
    setMessage(text);
    setPressedDay(day);

    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }

    toastTimer.current = window.setTimeout(() => {
      setMessage(null);
      setPressedDay(null);
      toastTimer.current = null;
    }, 3200);
  };

  const handleDay = (day: number) => {
    const current = new Date();

    if (!isLocalPreview && !isDayUnlocked(day, current)) {
      showMessage(site.calendar.locked(day), day);
      return;
    }

    if (!contentDays.has(day)) {
      showMessage(site.calendar.pending, day);
      return;
    }

    router.push(`/calendario/dia/${day}` as Route);
  };

  let statusText = "Las sorpresas se abrirán una a una.";
  if (progress) {
    if (!progress.started) {
      statusText =
        progress.daysUntilStart === 1
          ? "Falta 1 día para el 1 de diciembre"
          : `Faltan ${progress.daysUntilStart} días para el 1 de diciembre`;
    } else if (progress.finished) {
      statusText = "Feliz Navidad · El calendario está completo";
    } else if (progress.currentDay) {
      statusText = `Hoy es ${progress.currentDay} de diciembre`;
    }
  }

  return (
    <div className="mt-8 flex w-full flex-col items-center">
      <p className="flex min-h-5 max-w-[20rem] items-center justify-center gap-2 text-center text-[0.52rem] uppercase leading-relaxed tracking-[0.2em] text-forest/60 sm:max-w-none sm:text-[0.6rem] sm:tracking-[0.28em]">
        <span className="h-1 w-1 shrink-0 rounded-full bg-gold" />
        {progress ? statusText : "\u00A0"}
      </p>

      <div className="mt-4 grid w-full max-w-4xl grid-cols-4 gap-2 sm:mt-5 sm:grid-cols-6 sm:gap-3.5 lg:grid-cols-8">
        {Array.from({ length: ADVENT_DAYS }, (_, index) => {
          const day = index + 1;
          const unlocked = now
            ? (isLocalPreview || isDayUnlocked(day, now)) && contentDays.has(day)
            : false;
          const isToday = progress?.started && progress.currentDay === day;

          return (
            <motion.button
              key={day}
              type="button"
              onClick={() => handleDay(day)}
              aria-label={
                unlocked
                  ? `Abrir el día ${day}`
                  : `Día ${day}, todavía bloqueado`
              }
              className={cn(
                "group relative flex aspect-square touch-manipulation flex-col items-center justify-center overflow-hidden rounded-[14px] border p-1 transition-colors",
                unlocked
                  ? "border-gold/60 bg-gradient-to-br from-[#fbf6ee] to-beige/80 shadow-soft hover:border-gold"
                  : "border-espresso/10 bg-beige/40 hover:border-gold/45 hover:bg-beige/60",
                isToday && "ring-2 ring-burgundy/25 ring-offset-2 ring-offset-cream",
              )}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              animate={pressedDay === day ? { x: [0, -4, 4, -3, 3, 0] } : { x: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <span
                className={cn(
                  "text-[0.42rem] uppercase tracking-[0.2em] sm:text-[0.45rem] sm:tracking-[0.24em]",
                  isToday
                    ? "font-bold text-burgundy"
                    : unlocked
                      ? "text-burgundy/55"
                      : "text-espresso/35",
                )}
              >
                {isToday ? site.calendar.todayLabel : site.calendar.dayLabel}
              </span>
              <span
                className={cn(
                  "mt-0.5 font-display text-[clamp(1.5rem,4.5vw,2rem)] leading-none",
                  unlocked ? "text-burgundy" : "text-espresso/40",
                )}
              >
                {String(day).padStart(2, "0")}
              </span>

              {unlocked ? (
                <span className="mt-1.5 flex items-center gap-1 text-[0.45rem] uppercase tracking-[0.16em] text-forest/70">
                  <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                  {site.calendar.openLabel}
                </span>
              ) : (
                <Lock
                  className="mt-1.5 h-3 w-3 text-espresso/25"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              )}
            </motion.button>
          );
        })}
      </div>

      <p className="mt-6 max-w-md px-2 text-center font-script text-lg italic leading-snug text-espresso/55 sm:mt-7 sm:text-xl">
        {site.calendar.note}
      </p>

      <AnimatePresence>
        {message ? (
          <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <motion.div
              key="calendar-toast"
              role="status"
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex max-w-[22rem] items-center gap-2.5 rounded-2xl border border-gold/45 bg-cream/95 px-4 py-3 text-center text-[0.58rem] uppercase leading-relaxed tracking-[0.16em] text-espresso/70 shadow-soft backdrop-blur sm:rounded-full sm:px-5 sm:text-[0.62rem] sm:tracking-[0.18em]"
            >
              <Lock className="h-3.5 w-3.5 shrink-0 text-burgundy/60" aria-hidden="true" />
              {message}
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
