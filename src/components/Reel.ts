import {
  Container,
  Sprite,
  TilingSprite,
  type Renderer,
  type Texture,
} from "pixi.js";
import { LAYOUT, SPIN } from "../config";
import type { SymbolId } from "../math/mathModel";

export interface ReelOptions {
  /** Symbols on this reel, from top to bottom. */
  band: readonly SymbolId[];
  /** Texture for each symbol id. */
  symbolTextures: Readonly<Record<SymbolId, Texture>>;
  /** Gold background drawn behind the visible rows. */
  backgroundTexture: Texture;
  /** Used to draw the band into a single texture. */
  renderer: Renderer;
  /** Horizontal position inside the parent reel set. */
  x: number;
  /**
   * Height of the scrolling strip. It can be taller than the visible rows,
   * because the frame and bottom panel hide whatever sticks out.
   */
  stripHeight: number;
}

/**
 * One reel of the slot machine.
 *
 * All the symbols of the reel's band are drawn once into a single texture and
 * shown through a TilingSprite. To spin, the reel scrolls the tiling position
 * down, so the band wraps around endlessly and no sprites need to move.
 */
export class Reel extends Container {
  private readonly band: readonly SymbolId[];
  private readonly strip: TilingSprite;

  /**
   * Band index of the symbol on the top row: the reel's "position" (named so
   * it does not clash with Pixi's own `position` property).
   */
  private bandPosition = 0;
  /** Tile offset (in pixels) at which the current spin stops. */
  private targetOffset = 0;

  constructor(options: ReelOptions) {
    super({ x: options.x });
    this.band = options.band;

    const background = new Sprite({
      texture: options.backgroundTexture,
      width: LAYOUT.symbolSize,
      height: LAYOUT.symbolSize * LAYOUT.visibleRows,
    });

    this.strip = new TilingSprite({
      texture: this.createBandTexture(options.symbolTextures, options.renderer),
      width: LAYOUT.symbolSize,
      height: options.stripHeight,
    });

    this.addChild(background, this.strip);
  }

  /** Number of symbols on the band. */
  get bandLength(): number {
    return this.band.length;
  }

  /** True while the reel is still moving towards its stop position. */
  get isSpinning(): boolean {
    return this.strip.tilePosition.y < this.targetOffset;
  }

  /**
   * Starts a spin that scrolls the reel down by `symbolCount` symbols.
   * The new position is known straight away; `update()` animates the movement.
   */
  spin(symbolCount: number): void {
    this.targetOffset += symbolCount * LAYOUT.symbolSize;

    // Scrolling down brings in the symbols that come *before* the current one
    // on the band, so the position moves back by `symbolCount` and wraps around.
    this.bandPosition = wrapIndex(
      this.bandPosition - symbolCount,
      this.bandLength,
    );
  }

  /** Number of symbols to scroll so that band index `position` ends up on the top row. */
  distanceTo(position: number): number {
    return wrapIndex(this.bandPosition - position, this.bandLength);
  }

  /** Moves the reel one animation step towards its stop position. Call once per frame. */
  update(): void {
    if (!this.isSpinning) return;

    // Never move past the target, so the reel always stops lined up on a symbol.
    this.strip.tilePosition.y = Math.min(
      this.strip.tilePosition.y + SPIN.speed,
      this.targetOffset,
    );
  }

  /** Visible symbols from the top row to the bottom row, as they will be once the spin stops. */
  getVisibleSymbols(): SymbolId[] {
    return Array.from(
      { length: LAYOUT.visibleRows },
      (_, row) => this.band[(this.bandPosition + row) % this.bandLength],
    );
  }

  /** Draws every symbol of the band, stacked vertically, into one texture. */
  private createBandTexture(
    symbolTextures: Readonly<Record<SymbolId, Texture>>,
    renderer: Renderer,
  ): Texture {
    const column = new Container();

    this.band.forEach((symbolId, index) => {
      column.addChild(
        new Sprite({
          texture: symbolTextures[symbolId],
          y: index * LAYOUT.symbolSize,
          width: LAYOUT.symbolSize,
          height: LAYOUT.symbolSize,
        }),
      );
    });

    const texture = renderer.generateTexture(column);

    // The column was only needed to draw the texture.
    column.destroy({ children: true });
    return texture;
  }
}

/** Wraps any whole number (negative too) into the range `0` to `length - 1`. */
function wrapIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}
