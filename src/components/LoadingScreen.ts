import { Container, Text } from "pixi.js";
import { BASE_TEXT_STYLE } from "../config";

/** Full-screen "Loading: N%" text shown while the assets are preloading. */
export class LoadingScreen extends Container {
  private readonly progressText: Text;

  constructor(width: number, height: number) {
    super();

    this.progressText = new Text({
      text: LoadingScreen.format(0),
      style: { ...BASE_TEXT_STYLE, fontSize: 70 },
      x: width / 2,
      y: height / 2,
      anchor: 0.5,
    });
    this.addChild(this.progressText);
  }

  /** Updates the percentage. `progress` goes from 0 to 1. */
  setProgress(progress: number): void {
    this.progressText.text = LoadingScreen.format(progress);
  }

  private static format(progress: number): string {
    return `Loading: ${Math.floor(progress * 100)}%`;
  }
}
