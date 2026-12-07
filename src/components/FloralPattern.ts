import { TilingSprite, type Texture } from "pixi.js";

/** A faint, repeating floral pattern blended over the background colour. */
export class FloralPattern extends TilingSprite {
  constructor(texture: Texture, width: number, height: number, y = 0) {
    super({
      texture,
      width,
      height,
      y,
      blendMode: "add",
      alpha: 0.4,
    });
  }
}
