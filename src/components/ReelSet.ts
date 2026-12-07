import { Container, type Renderer, type Texture } from "pixi.js";
import { LAYOUT, SPIN } from "../config";
import type { SymbolId } from "../math/mathModel";
import { Reel } from "./Reel";

export interface ReelSetOptions {
  /** One band per reel. */
  bands: readonly (readonly SymbolId[])[];
  symbolTextures: Readonly<Record<SymbolId, Texture>>;
  backgroundTexture: Texture;
  renderer: Renderer;
  /** Height of each reel's scrolling strip (see `ReelOptions.stripHeight`). */
  stripHeight: number;
}

/**
 * The row of reels. It starts, animates and reads all the reels together.
 * The container's x position is its horizontal centre.
 */
export class ReelSet extends Container {
  private readonly reels: Reel[];

  constructor(options: ReelSetOptions) {
    super();

    this.reels = options.bands.map(
      (band, index) =>
        new Reel({
          band,
          symbolTextures: options.symbolTextures,
          backgroundTexture: options.backgroundTexture,
          renderer: options.renderer,
          x: index * LAYOUT.reelSpacing,
          stripHeight: options.stripHeight,
        }),
    );
    this.addChild(...this.reels);

    // Centre the set on its x position, now that all the reels are in and its width is known.
    this.pivot.x = this.width / 2;
  }

  /** True while any reel is still moving. */
  get isSpinning(): boolean {
    return this.reels.some((reel) => reel.isSpinning);
  }

  /**
   * Spins every reel. By default each reel lands a random distance from where
   * it was.
   *
   * @param stopPositions Optional band index for each reel to stop on, for
   *   testing specific results (e.g. the examples in the README).
   */
  spin(stopPositions?: readonly number[]): void {
    this.reels.forEach((reel, index) => {
      // Each reel turns one more full revolution than the reel on its left,
      // so the reels stop one after another from left to right.
      const fullTurns = index + 1;

      const extraSymbols = stopPositions
        ? reel.distanceTo(stopPositions[index])
        : Math.round(Math.random() * SPIN.maxRandomSymbols);

      reel.spin(fullTurns * reel.bandLength + extraSymbols);
    });
  }

  /** Moves every reel one animation step. Call once per frame. */
  update(): void {
    for (const reel of this.reels) reel.update();
  }

  /** Visible symbols indexed as `[reel][row]`. */
  getVisibleSymbols(): SymbolId[][] {
    return this.reels.map((reel) => reel.getVisibleSymbols());
  }
}
