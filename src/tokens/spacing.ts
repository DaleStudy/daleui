import type { Tokens } from "@pandacss/types";

/**
 * margin, padding, gap, top, right, bottom, left, outlineOffset
 */
export const spacing = {
  "0": { value: "0rem" },
  "2": { value: "0.125rem" },
  "4": { value: "0.25rem" },
  "6": { value: "0.375rem" },
  "8": { value: "0.5rem" },
  "12": { value: "0.75rem" },
  "16": { value: "1rem" },
  "20": { value: "1.25rem" },
  "24": { value: "1.5rem" },
  "32": { value: "2rem" },
  "36": { value: "2.25rem" },
  "40": { value: "2.5rem" },
  "48": { value: "3rem" },
} satisfies Tokens["spacing"];

export type Spacing = keyof typeof spacing;
