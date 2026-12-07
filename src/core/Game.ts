import { Application } from "pixi.js";
import { LoadingScreen } from "../components/LoadingScreen";
import {
  ASSET_BASE_PATH,
  ASSET_NAMES,
  LOADING_SCREEN_HOLD_MS,
  STAGE,
} from "../config";
import { AssetLoader } from "./AssetLoader";
import { SlotMachine } from "./SlotMachine";

/**
 * Top-level application. It sets up the Pixi canvas, shows the loading screen
 * while the assets download, then swaps it for the slot machine.
 */
export class Game {
  private readonly app = new Application();

  /** Creates the canvas inside `parent`, preloads the assets and starts the game. */
  async start(parent: HTMLElement): Promise<void> {
    await this.app.init({
      background: STAGE.backgroundColor,
      width: STAGE.width,
      height: STAGE.height,
      antialias: true,
    });
    parent.appendChild(this.app.canvas);

    // 1. Show loading progress while the images download.
    const loadingScreen = new LoadingScreen(STAGE.width, STAGE.height);
    this.app.stage.addChild(loadingScreen);

    const loader = new AssetLoader(ASSET_BASE_PATH, ASSET_NAMES);
    const textures = await loader.load((progress) =>
      loadingScreen.setProgress(progress),
    );

    // 2. Build the slot machine (hidden for now) and run it every frame.
    const slotMachine = new SlotMachine(textures, this.app.renderer);
    slotMachine.visible = false;
    this.app.stage.addChild(slotMachine);
    this.app.ticker.add(() => slotMachine.update());

    // 3. Leave "Loading: 100%" up for a moment, then reveal the game.
    await delay(LOADING_SCREEN_HOLD_MS);
    loadingScreen.destroy({ children: true });
    slotMachine.visible = true;
  }
}

/** Resolves after `ms` milliseconds. */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
