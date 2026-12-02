import type { DayExperience } from "@/components/days/types";
import { Day01 } from "@/components/days/day-01";
import { Day02 } from "@/components/days/day-02";

export const adventDays: DayExperience[] = [
  {
    day: 1,
    title: "El mejor día de mi vida",
    Component: Day01,
  },
  {
    day: 2,
    title: "Nuestra segunda cita",
    Component: Day02,
  },
];

export function getAdventDay(day: number): DayExperience | undefined {
  return adventDays.find((experience) => experience.day === day);
}
