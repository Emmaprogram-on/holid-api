export type HolidayType = "public" | "religious" | "observance";

export interface Holiday {
  id: string;
  name: string;
  date: string;
  type: HolidayType;
  description: string;
  states: "all" | string[];
}
