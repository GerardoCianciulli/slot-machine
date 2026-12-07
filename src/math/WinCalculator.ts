import type { Payline, Payouts, SymbolId } from "./mathModel";

/** A single winning payline. */
export interface LineWin {
  paylineId: number;
  symbol: SymbolId;
  /** How many matching symbols in a row, counted from the left-most reel. */
  count: number;
  payout: number;
}

/** Outcome of one spin. */
export interface WinResult {
  totalWin: number;
  /** Winning paylines, in payline order. Empty when nothing was won. */
  lineWins: LineWin[];
}

/**
 * Works out what a spin pays. It only works with data and does no rendering,
 * so it can be tested on its own.
 */
export class WinCalculator {
  private readonly paytable: Readonly<Record<SymbolId, Payouts>>;
  private readonly paylines: readonly Payline[];

  constructor(
    paytable: Readonly<Record<SymbolId, Payouts>>,
    paylines: readonly Payline[],
  ) {
    this.paytable = paytable;
    this.paylines = paylines;
  }

  /**
   * Checks every payline against the visible symbols.
   *
   * @param grid Visible symbols indexed as `grid[reel][row]`.
   */
  evaluate(grid: readonly (readonly SymbolId[])[]): WinResult {
    const lineWins: LineWin[] = [];

    for (const payline of this.paylines) {
      const win = this.evaluatePayline(payline, grid);
      if (win) lineWins.push(win);
    }

    const totalWin = lineWins.reduce((sum, win) => sum + win.payout, 0);
    return { totalWin, lineWins };
  }

  /**
   * Counts how many symbols in a row match the first reel's symbol along the
   * payline. Returns the win, or `null` if the count pays nothing.
   */
  private evaluatePayline(
    payline: Payline,
    grid: readonly (readonly SymbolId[])[],
  ): LineWin | null {
    const symbolOnReel = (reel: number) => grid[reel][payline.rows[reel]];

    const symbol = symbolOnReel(0);
    let count = 1;
    while (count < payline.rows.length && symbolOnReel(count) === symbol) {
      count++;
    }

    const payout = this.paytable[symbol][count] ?? 0;
    return payout > 0 ? { paylineId: payline.id, symbol, count, payout } : null;
  }
}
