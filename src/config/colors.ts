/**
 * Every colour the shop names. Aqua Splash is the colour of the newest collection; the hex for it (PANTONE 14-4812)
 * is an approximation of the cotton (TCX) swatch: check it against the official colour finder before printing anything.
 * The others are BREAK's own names for the cloths of each collection.
 */
export const colors = {
  aqua: { name: "Aqua Splash", code: "14-4812", hex: "#85CED1" },
  deep: { name: "Deep Water", code: "BRK-D1", hex: "#0E3B40" },
  sand: { name: "Wet Sand", code: "BRK-S1", hex: "#E6DCC8" },
  paper: { name: "Paper", code: "BRK-P1", hex: "#F1F3F2" },
  foam: { name: "Foam", code: "BRK-F1", hex: "#D8EEEE" },
  cloud: { name: "Cloud", code: "BRK-C1", hex: "#ECE9E2" },
  stone: { name: "Stone", code: "BRK-C2", hex: "#B9B3A6" },
  sage: { name: "Sage", code: "BRK-C3", hex: "#A7B39B" },
  cocoa: { name: "Cocoa", code: "BRK-K1", hex: "#5E4033" },
  oat: { name: "Oat", code: "BRK-K2", hex: "#D8C8AE" },
  charcoal: { name: "Charcoal", code: "BRK-K3", hex: "#3A3B3D" },
} as const;

export type ColorId = keyof typeof colors;
