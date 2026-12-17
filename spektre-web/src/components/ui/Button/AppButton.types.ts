export type ButtonTypes = "primary" | "normal" | "accent" | "submit";

export const BUTTON_TYPES = {
  Primary: "primary",
  Normal: "normal",
  Accent: "accent",
  Submit: "submit",
} as const satisfies Record<string, ButtonTypes>;
