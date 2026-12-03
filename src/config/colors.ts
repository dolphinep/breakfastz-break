/**
 * Colour of the season. The hex for Aqua Splash (PANTONE 14-4812) is an approximation of the
 * cotton (TCX) swatch; check it against the official colour finder before printing anything.
 */
export const colors = {
  aqua: { name: "Aqua Splash", code: "14-4812", hex: "#85CED1" },
  deep: { name: "Deep Water", code: "BRK-D1", hex: "#0E3B40" },
  sand: { name: "Wet Sand", code: "BRK-S1", hex: "#E6DCC8" },
  paper: { name: "Paper", code: "BRK-P1", hex: "#F1F3F2" },
  foam: { name: "Foam", code: "BRK-F1", hex: "#D8EEEE" },
} as const;

export type ColorId = keyof typeof colors;
