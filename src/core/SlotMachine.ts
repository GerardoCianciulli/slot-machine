import { Container, Sprite, type Renderer, type Texture } from "pixi.js";
import { BottomPanel } from "../components/BottomPanel";
import { FloralPattern } from "../components/FloralPattern";
import { ReelSet } from "../components/ReelSet";
import { SpinButton } from "../components/SpinButton";
import { WinDisplay } from "../components/WinDisplay";
import { LAYOUT, MESSAGES, STAGE, type AssetName } from "../config";
import {
  PAYLINES,
  PAYTABLE,
  REEL_BANDS,
  SYMBOL_IDS,
  type SymbolId,
} from "../math/mathModel";
import { WinCalculator } from "../math/WinCalculator";

/** Every preloaded texture, keyed by asset name. */
export type GameTextures = Readonly<Record<AssetName, Texture>>;

/** Y position of the background pattern, chosen to suit the frame artwork. */
const BACKGROUND_PATTERN_Y = -(LAYOUT.bottomPanelHeight + 50);

/**
 * The slot machine scene and its game logic.
 *
 * It builds every visual element, then runs the spin cycle:
 * idle → spin pressed → reels spin → reels stop → wins shown → idle.
 */
export class SlotMachine extends Container {
  private readonly reelSet: ReelSet;
  private readonly winDisplay: WinDisplay;
  private readonly spinButton: SpinButton;
  private readonly winCalculator = new WinCalculator(PAYTABLE, PAYLINES);

  /** True from the moment spin is pressed until the wins are shown. */
  private spinning = false;

  constructor(textures: GameTextures, renderer: Renderer) {
    super();

    const { width, height, backgroundColor } = STAGE;
    const centerX = width / 2;
    const patternTexture = textures.floral_seamless_pattern;

    // Decorative pattern behind the reels.
    const backgroundPattern = new FloralPattern(
      patternTexture,
      width,
      patternTexture.height * 3,
      BACKGROUND_PATTERN_Y,
    );

    this.reelSet = new ReelSet({
      bands: REEL_BANDS,
      symbolTextures: SlotMachine.getSymbolTextures(textures),
      backgroundTexture: textures.slot_reel,
      renderer,
      stripHeight: height,
    });
    this.reelSet.position.set(centerX, LAYOUT.reelsTop);

    // Covers the bottom of the reels and holds the display and button.
    const bottomPanel = new BottomPanel(
      width,
      LAYOUT.bottomPanelHeight,
      backgroundColor,
      patternTexture,
    );
    bottomPanel.y = height - LAYOUT.bottomPanelHeight;

    // Gold frame around the reels.
    const frame = new Sprite({
      texture: textures.frame,
      anchor: { x: 0.5, y: 0 },
      x: centerX,
      y: LAYOUT.frameTop,
      scale: LAYOUT.assetScale,
    });

    this.winDisplay = new WinDisplay(textures.display_screen, MESSAGES.idle);
    this.winDisplay.position.set(centerX, LAYOUT.bottomPanelCenterY);

    this.spinButton = new SpinButton(
      textures.spin_button,
      textures.stop_button,
      () => this.spin(),
    );
    this.spinButton.position.set(
      centerX + LAYOUT.spinButtonOffsetX,
      LAYOUT.bottomPanelCenterY,
    );

    // Layers are added back to front: the bottom panel and the frame must sit
    // in front of the reels to hide the parts that stick out.
    this.addChild(
      backgroundPattern,
      this.reelSet,
      bottomPanel,
      frame,
      this.winDisplay,
      this.spinButton,
    );
  }

  /** Moves the game forward one frame. Called by the application's ticker. */
  update(): void {
    if (!this.spinning) return;

    this.reelSet.update();

    if (!this.reelSet.isSpinning) {
      this.finishSpin();
    }
  }

  /** Starts a spin. Does nothing if the reels are already spinning. */
  private spin(): void {
    if (this.spinning) return;
    this.spinning = true;

    this.reelSet.spin();
    // To test win conditions, stop the reels on known positions instead, e.g.
    // the README example below pays 6 (payline 2 hv2 x3, payline 5 lv3 x3):
    // this.reelSet.spin([0, 11, 1, 10, 14]);

    this.spinButton.setSpinning(true);
    this.winDisplay.showMessage(MESSAGES.spinning);
  }

  /** Runs once all the reels have stopped: pays out and lets the player spin again. */
  private finishSpin(): void {
    this.spinning = false;

    const result = this.winCalculator.evaluate(
      this.reelSet.getVisibleSymbols(),
    );

    // The total comes first, then one line for each winning payline.
    const lines = [
      MESSAGES.totalWin(result.totalWin),
      ...result.lineWins.map(MESSAGES.lineWin),
    ];
    this.winDisplay.showMessage(lines.join("\n"));

    this.spinButton.setSpinning(false);
  }

  /** Gets each symbol's texture (e.g. "hv1" → the "hv1_symbol" texture). */
  private static getSymbolTextures(
    textures: GameTextures,
  ): Record<SymbolId, Texture> {
    const entries = SYMBOL_IDS.map(
      (id) => [id, textures[`${id}_symbol` as const]] as const,
    );
    return Object.fromEntries(entries) as Record<SymbolId, Texture>;
  }
}
