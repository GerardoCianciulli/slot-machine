import { Container, Graphics, type Texture } from "pixi.js";
import { FloralPattern } from "./FloralPattern";

/**
 * The strip along the bottom of the screen. It covers the part of the reels
 * that runs below the frame, and sits behind the win display and spin button.
 */
export class BottomPanel extends Container {
  constructor(
    width: number,
    height: number,
    color: string,
    patternTexture: Texture,
  ) {
    super();

    // Solid fill so no reel symbols show through.
    const cover = new Graphics().rect(0, 0, width, height).fill(color);

    // Same pattern as the top of the screen, so the panel blends in.
    const pattern = new FloralPattern(patternTexture, width, height);

    this.addChild(cover, pattern);
  }
}
