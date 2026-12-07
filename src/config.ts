/**
 * Presentation settings for the game: canvas size, layout, assets, text and
 * animation. The game rules (reel bands, paytable, paylines) live separately in
 * `math/mathModel.ts`.
 */

import type { LineWin } from "./math/WinCalculator";

/** Canvas size and background colour. */
export const STAGE = {
  width: 980,
  height: 625,
  backgroundColor: "#5d120c",
} as const;

/** Width and height of one (square) reel symbol, in pixels. */
const SYMBOL_SIZE = 125;

/** Height of the panel below the reels that holds the win display and spin button. */
const BOTTOM_PANEL_HEIGHT = SYMBOL_SIZE + 25;

/** Sizes and positions used to lay out the machine. */
export const LAYOUT = {
  symbolSize: SYMBOL_SIZE,
  /** Number of symbol rows visible on each reel. */
  visibleRows: 3,
  /** Horizontal distance between two neighbouring reels (symbol width plus gap). */
  reelSpacing: 132,
  /** Y position of the top edge of the reels. */
  reelsTop: 66,
  /** Y position of the top edge of the decorative frame. */
  frameTop: 32,
  bottomPanelHeight: BOTTOM_PANEL_HEIGHT,
  /** Y position of the vertical centre of the bottom panel. */
  bottomPanelCenterY: STAGE.height - BOTTOM_PANEL_HEIGHT / 2,
  /** Horizontal distance from the centre of the screen to the spin button. */
  spinButtonOffsetX: SYMBOL_SIZE * 3,
  /** Scale applied to the frame, display screen and button artwork. */
  assetScale: 0.488,
} as const;

/** Reel animation settings. */
export const SPIN = {
  /**
   * Pixels a reel moves each frame. Keep it a divisor of `LAYOUT.symbolSize`
   * so the reels slide smoothly all the way to their stop position.
   */
  speed: 25,
  /** Each reel travels up to this many extra symbols, picked at random. */
  maxRandomSymbols: 10,
} as const;

/** How long "Loading: 100%" stays on screen before the game is revealed. */
export const LOADING_SCREEN_HOLD_MS = 100;

/** Folder (relative to `public/`) that holds every image the game uses. */
export const ASSET_BASE_PATH = "assets/images";

/** Images to preload. Each name is also the file name, without `.png`. */
export const ASSET_NAMES = [
  "display_screen",
  "floral_seamless_pattern",
  "frame",
  "hv1_symbol",
  "hv2_symbol",
  "hv3_symbol",
  "hv4_symbol",
  "lv1_symbol",
  "lv2_symbol",
  "lv3_symbol",
  "lv4_symbol",
  "slot_reel",
  "spin_button",
  "stop_button",
  "win_selection", // loaded but not used yet
] as const;

export type AssetName = (typeof ASSET_NAMES)[number];

/** Font loaded in `public/style.css`. */
export const FONT_FAMILY = "Polentical Neon Regular";

/** Style shared by every text in the game. */
export const BASE_TEXT_STYLE = {
  fontFamily: FONT_FAMILY,
  fill: 0xffffff,
  padding: 0,
} as const;

/** Messages shown on the win display. */
export const MESSAGES = {
  idle: "PLACE YOUR BETS!",
  spinning: "GOOD LUCK!",
  totalWin: (amount: number) => `TOTAL WINS $${amount}`,
  /** One winning payline: its id, the symbol, how many matched and the payout. */
  lineWin: (win: LineWin) =>
    `PAYLINE ${win.paylineId}, ${win.symbol.toUpperCase()} X${win.count}, $${win.payout}`,
} as const;
