/**
 * The game rules: which symbols sit on each reel, what each combination pays
 * and which lines are checked for wins. You can change the math model here
 * without touching any rendering code.
 */

/** Ids of the symbols on the reels: four high value (hv) and four low value (lv). */
export const SYMBOL_IDS = [
  "hv1",
  "hv2",
  "hv3",
  "hv4",
  "lv1",
  "lv2",
  "lv3",
  "lv4",
] as const;

export type SymbolId = (typeof SYMBOL_IDS)[number];

/**
 * Reel bands: the order of the symbols on each of the five reels, read from
 * top to bottom. A reel "position" is the index of the band symbol shown on
 * the top row.
 */
// prettier-ignore
export const REEL_BANDS: readonly (readonly SymbolId[])[] = [
  ["hv2", "lv3", "lv3", "hv1", "hv1", "lv1", "hv1", "hv4", "lv1", "hv3", "hv2", "hv3", "lv4", "hv4", "lv1", "hv2", "lv4", "lv1", "lv3", "hv2"],
  ["hv1", "lv2", "lv3", "lv2", "lv1", "lv1", "lv4", "lv1", "lv1", "hv4", "lv3", "hv2", "lv1", "lv3", "hv1", "lv1", "lv2", "lv4", "lv3", "lv2"],
  ["lv1", "hv2", "lv3", "lv4", "hv3", "hv2", "lv2", "hv2", "hv2", "lv1", "hv3", "lv1", "hv1", "lv2", "hv3", "hv2", "hv4", "hv1", "lv2", "lv4"],
  ["hv2", "lv2", "hv3", "lv2", "lv4", "lv4", "hv3", "lv2", "lv4", "hv1", "lv1", "hv1", "lv2", "hv3", "lv2", "lv3", "hv2", "lv1", "hv3", "lv2"],
  ["lv3", "lv4", "hv2", "hv3", "hv4", "hv1", "hv3", "hv2", "hv2", "hv4", "hv4", "hv2", "lv2", "hv4", "hv1", "lv2", "hv1", "lv2", "hv4", "lv4"],
];

/** Payout per number of matching symbols, e.g. `{ 3: 10, 4: 20, 5: 50 }`. */
export type Payouts = Readonly<Record<number, number>>;

/** What each symbol pays for 3, 4 or 5 of a kind on a payline. */
// prettier-ignore
export const PAYTABLE: Readonly<Record<SymbolId, Payouts>> = {
  hv1: { 3: 10, 4: 20, 5: 50 },
  hv2: { 3: 5,  4: 10, 5: 20 },
  hv3: { 3: 5,  4: 10, 5: 15 },
  hv4: { 3: 5,  4: 10, 5: 15 },
  lv1: { 3: 2,  4: 5,  5: 10 },
  lv2: { 3: 1,  4: 2,  5: 5  },
  lv3: { 3: 1,  4: 2,  5: 3  },
  lv4: { 3: 1,  4: 2,  5: 3  },
};

/**
 * A payline is a path through the visible symbols, one per reel.
 * `rows[reel]` is the row the line crosses on that reel: 0 = top, 1 = middle, 2 = bottom.
 */
export interface Payline {
  id: number;
  rows: readonly number[];
}

/** Lines checked for wins, always paying from the left-most reel. */
// prettier-ignore
export const PAYLINES: readonly Payline[] = [
  { id: 1, rows: [1, 1, 1, 1, 1] }, // middle row
  { id: 2, rows: [0, 0, 0, 0, 0] }, // top row
  { id: 3, rows: [2, 2, 2, 2, 2] }, // bottom row
  { id: 4, rows: [0, 0, 1, 2, 2] }, // top-left to bottom-right
  { id: 5, rows: [2, 2, 1, 0, 0] }, // bottom-left to top-right
  { id: 6, rows: [0, 1, 2, 1, 0] }, // "V" shape
  { id: 7, rows: [2, 1, 0, 1, 2] }, // upside-down "V" shape
];
