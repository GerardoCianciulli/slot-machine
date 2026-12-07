import { Game } from "./core/Game";

/**
 * Entry point: finds the element that hosts the canvas and starts the game.
 *
 * Project layout:
 * - config.ts        layout, assets, text and animation settings
 * - math/            game rules (reel bands, paytable, paylines) and win calculation
 * - core/            asset loading, the app bootstrap and the slot machine controller
 * - components/      the visual pieces: reels, buttons, displays, backgrounds
 */
const container = document.getElementById("pixi-container");

if (container) {
  new Game().start(container).catch((error: unknown) => console.error(error));
} else {
  console.error('Missing element with id "pixi-container" to host the game.');
}
