import { Container, Sprite, type Texture } from "pixi.js";
import { LAYOUT } from "../config";

/**
 * The round button that starts a spin. While the reels are spinning it
 * switches to the stop artwork, which cannot be clicked.
 * The container's position is the centre of the button.
 */
export class SpinButton extends Container {
  private readonly spinSprite: Sprite;
  private readonly stopSprite: Sprite;

  constructor(spinTexture: Texture, stopTexture: Texture, onSpin: () => void) {
    super();

    this.spinSprite = SpinButton.createSprite(spinTexture, "pointer");
    this.spinSprite.on("pointerdown", onSpin);

    this.stopSprite = SpinButton.createSprite(stopTexture, "not-allowed");

    this.addChild(this.spinSprite, this.stopSprite);
    this.setSpinning(false);
  }

  /** Shows the stop artwork while `spinning` is true, and the spin artwork otherwise. */
  setSpinning(spinning: boolean): void {
    this.spinSprite.visible = !spinning;
    this.stopSprite.visible = spinning;
  }

  private static createSprite(texture: Texture, cursor: string): Sprite {
    return new Sprite({
      texture,
      anchor: 0.5,
      scale: LAYOUT.assetScale,
      eventMode: "static",
      cursor,
    });
  }
}
