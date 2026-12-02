import { site } from "@/content/site";

export const ADVENT_DAYS = 24;

export type LimaDate = {
  year: number;
  month: number;
  day: number;
};

export type AdventProgress = {
  started: boolean;
  finished: boolean;
  currentDay: number | null;
  daysUntilStart: number;
};

const limaDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: site.timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function getLimaDate(date: Date = new Date()): LimaDate {
  const values: Record<string, string> = {};

  for (const part of limaDateFormatter.formatToParts(date)) {
    if (part.type !== "literal") {
      values[part.type] = part.value;
    }
  }

  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day),
  };
}

export function isDayUnlocked(day: number, now: Date = new Date()): boolean {
  if (!Number.isInteger(day) || day < 1 || day > ADVENT_DAYS) {
    return false;
  }

  const current = getLimaDate(now);

  if (current.year > site.year) {
    return true;
  }

  if (current.year < site.year) {
    return false;
  }

  if (current.month < 12) {
    return false;
  }

  return current.day >= day;
}

export function getAdventProgress(now: Date = new Date()): AdventProgress {
  const current = getLimaDate(now);
  const isThisDecember = current.year === site.year && current.month === 12;
  const started =
    current.year > site.year || (current.year === site.year && current.month === 12);
  const finished =
    current.year > site.year || (isThisDecember && current.day > ADVENT_DAYS);
  const currentDay = isThisDecember ? Math.min(current.day, ADVENT_DAYS) : null;
  const startInLima = Date.UTC(site.year, 11, 1, 5, 0, 0);
  const daysUntilStart = Math.max(
    0,
    Math.ceil((startInLima - now.getTime()) / 86_400_000),
  );

  return { started, finished, currentDay, daysUntilStart };
}
