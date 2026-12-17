export type FilterValueTypes =
  | "all"
  | "post"
  | "guide"
  | "event"
  | "discussion"
  | "photo";

export const FILTER_VALUES = {
  All: "all",
  Post: "post",
  Guide: "guide",
  Event: "event",
  Discussion: "discussion",
  Photo: "photo",
} as const satisfies Record<string, FilterValueTypes>;
