import type { DayExperience } from "@/components/days/types";
import { Day01 } from "@/components/days/day-01";
import { Day02 } from "@/components/days/day-02";
import { Day03 } from "@/components/days/day-03";
import { Day04 } from "@/components/days/day-04";
import { Day05 } from "@/components/days/day-05";
import { Day06 } from "@/components/days/day-06";
import { Day07 } from "@/components/days/day-07";
import { Day08 } from "@/components/days/day-08";
import { Day09 } from "@/components/days/day-09";
import { Day10 } from "@/components/days/day-10";
import { Day11 } from "@/components/days/day-11";
import { Day12 } from "@/components/days/day-12";
import { Day13 } from "@/components/days/day-13";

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
  {
    day: 3,
    title: "El día en que te convertiste en mi enamorada",
    Component: Day03,
  },
  {
    day: 4,
    title: "Mis días favoritos eran los que podía verte",
    Component: Day04,
  },
  {
    day: 5,
    title: "La carta que preparé con tanto cariño",
    Component: Day05,
  },
  {
    day: 6,
    title: "Mis fotografías favoritas son las que nadie más ve",
    Component: Day06,
  },
  {
    day: 7,
    title: "Tres canciones que me recuerdan a ti",
    Component: Day07,
  },
  {
    day: 8,
    title: "Unas flores hechas con mucho cariño",
    Component: Day08,
  },
  {
    day: 9,
    title: "Lo que siento por ti, hoy",
    Component: Day09,
  },
  {
    day: 10,
    title: "Entre versos, tú",
    Component: Day10,
  },
  {
    day: 11,
    title: "Las pequeñas cosas que amo de ti",
    Component: Day11,
  },
  {
    day: 12,
    title: "Cápsula del tiempo",
    Component: Day12,
  },
  {
    day: 13,
    title: "Tres cartas para cuando las necesites",
    Component: Day13,
  },
];

export function getAdventDay(day: number): DayExperience | undefined {
  return adventDays.find((experience) => experience.day === day);
}
