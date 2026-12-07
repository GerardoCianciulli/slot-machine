import { Container, Sprite, Text, type Texture } from "pixi.js";
import { BASE_TEXT_STYLE, LAYOUT } from "../config";

/**
 * Size of the dark glass inside the display artwork, measured in the
 * artwork's own pixels (before `LAYOUT.assetScale`). Text must fit inside it.
 */
const GLASS_SIZE = { width: 1085, height: 134 };

/** Space kept clear between the text and the edge of the glass, in pixels. */
const TEXT_MARGIN = { x: 8, y: 3 };

/**
 * Small upward nudge (at full text size) so the neon font looks centred on
 * the glass. It shrinks with the text.
 */
const TEXT_OFFSET_Y = -5;

/**
 * The display screen under the reels that shows messages to the player.
 * Messages can span several lines; any that don't fit are shrunk so they
 * never spill outside the screen.
 * The container's position is the centre of the screen.
 */
export class WinDisplay extends Container {
  private readonly message: Text;

  /** Largest size the message can take up at its final scale. */
  private readonly maxTextWidth: number;
  private readonly maxTextHeight: number;

  constructor(screenTexture: Texture, initialMessage: string) {
    super();

    const screen = new Sprite({
      texture: screenTexture,
      anchor: 0.5,
      scale: LAYOUT.assetScale,
    });

    this.message = new Text({
      text: "",
      style: {
        ...BASE_TEXT_STYLE,
        fontSize: 32,
        lineHeight: 40,
        align: "center",
      },
      anchor: 0.5,
    });

    this.maxTextWidth =
      GLASS_SIZE.width * LAYOUT.assetScale - TEXT_MARGIN.x * 2;
    this.maxTextHeight =
      GLASS_SIZE.height * LAYOUT.assetScale - TEXT_MARGIN.y * 2;

    this.addChild(screen, this.message);
    this.showMessage(initialMessage);
  }

  /** Replaces the text on the display. Use "\n" to start a new line. */
  showMessage(text: string): void {
    this.message.text = text;
    this.fitMessage();
  }

  /** Shrinks the message (it is never enlarged) until it fits on the glass. */
  private fitMessage(): void {
    // Measure at full size first.
    this.message.scale.set(1);

    const scale = Math.min(
      1,
      this.maxTextWidth / this.message.width,
      this.maxTextHeight / this.message.height,
    );

    this.message.scale.set(scale);
    this.message.y = TEXT_OFFSET_Y * scale;
  }
}
