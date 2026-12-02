import type { ComponentType } from "react";

export type DayExperienceProps = {
  day: number;
  recipient: string;
};

export type DayExperience = {
  day: number;
  title: string;
  Component: ComponentType<DayExperienceProps>;
};
