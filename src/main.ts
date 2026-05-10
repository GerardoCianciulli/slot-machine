import {
  Application,
  Assets,
  Container,
  Graphics,
  Sprite,
  Text,
  TilingSprite,
} from "pixi.js";

(async () => {
  // Create a new application
  let app = new Application();

  const REEL_WIDTH = 132;
  const SYMBOL_SIZE = 125;
  const SCALE_ASSETS = 0.488;
  const BOTTOM_PADDING = SYMBOL_SIZE + 25;
  const BASE_PATH = "assets/images";

  // Setup progress and main screens
  let progressContainer = new Container();
  let mainContainer = new Container();

  // Reelset BAND descriptions
  const BAND1 = [
      "hv2",
      "lv3",
      "lv3",
      "hv1",
      "hv1",
      "lv1",
      "hv1",
      "hv4",
      "lv1",
      "hv3",
      "hv2",
      "hv3",
      "lv4",
      "hv4",
      "lv1",
      "hv2",
      "lv4",
      "lv1",
      "lv3",
      "hv2",
    ],
    BAND2 = [
      "hv1",
      "lv2",
      "lv3",
      "lv2",
      "lv1",
      "lv1",
      "lv4",
      "lv1",
      "lv1",
      "hv4",
      "lv3",
      "hv2",
      "lv1",
      "lv3",
      "hv1",
      "lv1",
      "lv2",
      "lv4",
      "lv3",
      "lv2",
    ],
    BAND3 = [
      "lv1",
      "hv2",
      "lv3",
      "lv4",
      "hv3",
      "hv2",
      "lv2",
      "hv2",
      "hv2",
      "lv1",
      "hv3",
      "lv1",
      "hv1",
      "lv2",
      "hv3",
      "hv2",
      "hv4",
      "hv1",
      "lv2",
      "lv4",
    ],
    BAND4 = [
      "hv2",
      "lv2",
      "hv3",
      "lv2",
      "lv4",
      "lv4",
      "hv3",
      "lv2",
      "lv4",
      "hv1",
      "lv1",
      "hv1",
      "lv2",
      "hv3",
      "lv2",
      "lv3",
      "hv2",
      "lv1",
      "hv3",
      "lv2",
    ],
    BAND5 = [
      "lv3",
      "lv4",
      "hv2",
      "hv3",
      "hv4",
      "hv1",
      "hv3",
      "hv2",
      "hv2",
      "hv4",
      "hv4",
      "hv2",
      "lv2",
      "hv4",
      "hv1",
      "lv2",
      "hv1",
      "lv2",
      "hv4",
      "lv4",
    ],
    BANDS = [BAND1, BAND2, BAND3, BAND4, BAND5];

  // Store slot reel TilingSprites
  let reels: TilingSprite[] = [];

  let reelsPositions = [0, 0, 0, 0, 0];

  let reelsIndexes = [
    [0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
    [2, 2, 2, 2, 2],
  ];

  let pushButton = true;

  let rollingReels = false;

  let updatingReelPosition = false;

  // Object containing slot textures
  let slotTextures: { [key: string]: object } = {};

  // List of asset names
  const ASSETS = [
    "hv1_symbol",
    "hv2_symbol",
    "hv3_symbol",
    "hv4_symbol",
    "lv1_symbol",
    "lv2_symbol",
    "lv3_symbol",
    "lv4_symbol",
    "spin_button",
    "stop_button",
    "frame",
    "display_screen",
    "slot_reel",
    "win_selection",
  ];

  // Initialize the application
  await app.init({
    background: "#220523",
    width: 980,
    height: 625,
    antialias: true,
  });

  // Append the application canvas to the DOM
  document.getElementById("pixi-container")?.appendChild(app.canvas);

  // Set the base URL
  Assets.init({ basePath: BASE_PATH });

  ASSETS.map((value) => {
    Assets.add({
      alias: value,
      src: value + ".png",
    });
  });

  app.stage.addChild(progressContainer);
  app.stage.addChild(mainContainer);

  // Hide main screen untill progress reaches 100%
  mainContainer.visible = false;

  let spinButton: Sprite;
  let stopButton: Sprite;

  let progressText = new Text({
    text: "Loading: 0%",
    style: {
      fontFamily: "Polentical Neon Regular",
      fontSize: 70,
      fill: 0xffffff,
      padding: 0,
    },
    x: app.screen.width / 2,
    y: app.screen.height / 2,
    anchor: 0.5,
  });

  progressContainer.addChild(progressText);

  // Display progress bar on assets preload
  const showProgress = (progress: number) => {
    progressText.text = `Loading: ${Math.floor(progress * 100)}%`;

    if (progress >= 1)
      setTimeout(() => {
        app.stage.removeChild(progressContainer);
        mainContainer.visible = true;
      }, 100);
  };

  const createReel = (
    bandIndex: number,
    x: number,
    y: number,
    parent: Container,
  ) => {
    // Create a temporary container to hold the symbols that make up the band
    let tempReel = new Container();

    // Build the symbols into a reel
    for (let j = 0; j < BANDS[bandIndex].length; j++) {
      const symbol = new Sprite(slotTextures[BANDS[bandIndex][j]]);

      // Set the vertical position, offset by the size of the symbol and position of the previous symbols
      symbol.y = j * SYMBOL_SIZE;

      // No need to scale the symbol sice it is square set the size using constant
      symbol.width = symbol.height = SYMBOL_SIZE;

      tempReel.addChild(symbol);
    }

    // Create reel by flattening the container and setting it as a TilingSprite
    const generatedTexture = app.renderer.generateTexture(tempReel);

    // Create TilingSprite
    const tilingSprite = new TilingSprite({
      texture: generatedTexture,
      width: SYMBOL_SIZE,
      height: app.screen.height,
    });
    tilingSprite.x = x;
    tilingSprite.y = y;

    parent.addChild(tilingSprite);

    return tilingSprite;
  };

  // Display assets once preload is complete
  const initGame = (textures: Record<string, object> = {}) => {
    // Store symbol name and textures as key value pairs
    ASSETS.map((asset) => {
      if (!asset.includes(BASE_PATH)) {
        slotTextures[asset.replace("_symbol", "")] = textures[asset];
      }
    });

    const reelContainer = new Container();

    for (let i = 0; i < BANDS.length; i++) {
      const slot_reel = new Sprite(slotTextures.slot_reel);
      reelContainer.addChild(slot_reel);
      slot_reel.width = SYMBOL_SIZE;
      slot_reel.height = SYMBOL_SIZE * 3;
      slot_reel.x = app.screen.width / 2;
      slot_reel.x = i * REEL_WIDTH;

      const reel = createReel(i, i * REEL_WIDTH, 0, reelContainer);
      reels.push(reel);
    }

    // Set the anchor to the center of the Container
    reelContainer.pivot.x = reelContainer.width / 2;

    // Move the container to the center
    reelContainer.x = app.screen.width / 2;
    reelContainer.y = 66;

    mainContainer.addChild(reelContainer);

    // Create rect graphics to hide reel overflow
    const bottomRect = new Graphics()
      .rect(0, 0, app.screen.width, BOTTOM_PADDING)
      .fill("#220523");

    bottomRect.y = app.screen.height - SYMBOL_SIZE - 25;

    mainContainer.addChild(bottomRect);

    // Create a frame sprite to decorate the slot machine
    const frame = new Sprite(slotTextures.frame);
    mainContainer.addChild(frame);

    frame.pivot.x = frame.width / 2;
    frame.scale = SCALE_ASSETS;
    frame.x = app.screen.width / 2;
    frame.y = 32;

    // Create a monitor to display the wins
    const displayScreen = new Sprite(slotTextures.display_screen);
    mainContainer.addChild(displayScreen);
    displayScreen.pivot.x = displayScreen.width / 2;
    displayScreen.scale = SCALE_ASSETS;
    displayScreen.x = app.screen.width / 2;
    displayScreen.y =
      app.screen.height -
      displayScreen.height -
      (BOTTOM_PADDING - displayScreen.height) / 2;

    // Add spin wheel button
    spinButton = createButton(
      slotTextures.spin_button,
      "pointer",
      onButtonDown,
    );

    // Add stop interaction button
    stopButton = createButton(
      slotTextures.stop_button,
      "not-allowed",
      onButtonDown,
    );
    stopButton.visible = false;

    // Begin animation loop
    app.ticker.add(gameLoop);
  };

  const createButton = (
    texture: object,
    pointer: string,
    callback: () => void,
  ) => {
    const newSprite = Sprite.from(texture);
    ((newSprite.x = app.screen.width / 2 + SYMBOL_SIZE * 3),
      (newSprite.y = app.screen.height - BOTTOM_PADDING / 2),
      (newSprite.eventMode = "static"));
    newSprite.cursor = pointer;
    newSprite.on("pointerdown", callback);
    newSprite.anchor.set(0.5);
    newSprite.scale.set(SCALE_ASSETS);

    mainContainer.addChild(newSprite);
    return newSprite;
  };

  // Catch any loading errors
  const reportError = (error: object) => console.error(error);

  Assets.load(ASSETS, showProgress).then(initGame).catch(reportError);

  const rollReel = (reel: TilingSprite, offset: number) => {
    const REEL_SPEED = 25;

    if (updatingReelPosition) {
      const delta =
        (offset + 1) * BANDS[offset].length + Math.round(Math.random() * 10);
      reelsPositions[offset] = reelsPositions[offset] + delta * SYMBOL_SIZE;

      // Store individual reel index to retrieve symbol name
      let index =
        (BANDS[offset].length -
          (delta % BANDS[offset].length) +
          reelsIndexes[0][offset]) %
        BANDS[offset].length;

      reelsIndexes[0][offset] = index;
      reelsIndexes[1][offset] = (index + 1) % BANDS[offset].length;
      reelsIndexes[2][offset] = (index + 2) % BANDS[offset].length;
    }
    if (reel.tilePosition.y < reelsPositions[offset] && !pushButton) {
      const posY = reel.tilePosition.y + REEL_SPEED;
      reel.tilePosition.y = posY;
    } else if (offset === reels.length - 1 && !pushButton) {
      pushButton = true;
      rollingReels = false;
      // Run a function to calculate the winnings
      calculateWins();
    }
    if (offset === reels.length - 1 && updatingReelPosition) {
      updatingReelPosition = false;
    }
  };

  const rollAllReels = () => {
    reels.map((reel, index) => {
      rollReel(reel, index);
    });
  };

  const calculateWins = () => {
    const WIN_CALCULATIONS = {
      hv1: [10, 20, 50],
      hv2: [5, 10, 20],
      hv3: [5, 10, 15],
      hv4: [5, 10, 15],
      lv1: [2, 5, 10],
      lv2: [1, 2, 5],
      lv3: [1, 2, 3],
      lv4: [1, 2, 3],
    };

    let payline = {
      1: ["", 0, 0],
      2: ["", 0, 0],
      3: ["", 0, 0],
      4: ["", 0, 0],
      5: ["", 0, 0],
      6: ["", 0, 0],
      7: ["", 0, 0],
    };

    // For testing win conditions
    reelsIndexes = [
      [0, 11, 1, 0, 2],
      [1, 1, 1, 1, 1],
      [2, 2, 2, 2, 2],
    ];

    for (let i = 0; i < reelsIndexes.length; i++) {
      let symbol = BANDS[0][reelsIndexes[i][0]];

      if (
        BANDS[1][reelsIndexes[i][1]] === symbol &&
        BANDS[2][reelsIndexes[i][2]] === symbol
      ) {
        // 3 wins
        switch (i) {
          case 0:
            payline[2] = [
              symbol,
              3,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][0],
            ];
            break;
          case 1:
            payline[1] = [
              symbol,
              3,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][0],
            ];
            break;
          case 2:
            payline[3] = [
              symbol,
              3,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][0],
            ];
            break;
        }
      }
      if (
        BANDS[1][reelsIndexes[i][1]] === symbol &&
        BANDS[2][reelsIndexes[i][2]] === symbol &&
        BANDS[3][reelsIndexes[i][3]] === symbol
      ) {
        // 4 wins
        switch (i) {
          case 0:
            payline[2] = [
              symbol,
              4,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][1],
            ];
            break;
          case 1:
            payline[1] = [
              symbol,
              4,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][1],
            ];
            break;
          case 2:
            payline[3] = [
              symbol,
              4,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][1],
            ];
            break;
        }
      }

      if (
        BANDS[1][reelsIndexes[i][1]] === symbol &&
        BANDS[2][reelsIndexes[i][2]] === symbol &&
        BANDS[3][reelsIndexes[i][3]] === symbol &&
        BANDS[4][reelsIndexes[i][4]] === symbol
      ) {
        // 5 wins
        switch (i) {
          case 0:
            payline[2] = [
              symbol,
              5,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][2],
            ];
            break;
          case 1:
            payline[1] = [
              symbol,
              5,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][2],
            ];
            break;
          case 2:
            payline[3] = [
              symbol,
              5,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][2],
            ];
            break;
        }
      }

      switch (i) {
        case 0:
          if (
            BANDS[1][reelsIndexes[0][1]] === symbol &&
            BANDS[2][reelsIndexes[1][2]] === symbol
          ) {
            // 3 wins
            payline[4] = [
              symbol,
              3,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][0],
            ];
          }
          if (
            BANDS[1][reelsIndexes[0][1]] === symbol &&
            BANDS[2][reelsIndexes[1][2]] === symbol &&
            BANDS[3][reelsIndexes[2][3]] === symbol
          ) {
            // 4 wins
            payline[4] = [
              symbol,
              4,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][1],
            ];
          }
          if (
            BANDS[1][reelsIndexes[0][1]] === symbol &&
            BANDS[2][reelsIndexes[1][2]] === symbol &&
            BANDS[3][reelsIndexes[2][3]] === symbol &&
            BANDS[4][reelsIndexes[2][4]] === symbol
          ) {
            // 5 wins
            payline[4] = [
              symbol,
              5,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][2],
            ];
          }
          if (
            BANDS[1][reelsIndexes[1][1]] === symbol &&
            BANDS[2][reelsIndexes[2][2]] === symbol
          ) {
            // 3 wins
            payline[6] = [
              symbol,
              3,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][0],
            ];
          }
          if (
            BANDS[1][reelsIndexes[1][1]] === symbol &&
            BANDS[2][reelsIndexes[2][2]] === symbol &&
            BANDS[3][reelsIndexes[1][3]] === symbol
          ) {
            // 4 wins
            payline[6] = [
              symbol,
              4,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][1],
            ];
          }
          if (
            BANDS[1][reelsIndexes[1][1]] === symbol &&
            BANDS[2][reelsIndexes[2][2]] === symbol &&
            BANDS[3][reelsIndexes[1][3]] === symbol &&
            BANDS[4][reelsIndexes[0][4]] === symbol
          ) {
            // 5 wins
            payline[6] = [
              symbol,
              5,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][2],
            ];
          }
          break;
        case 1:
          break;
        case 2:
          if (
            BANDS[1][reelsIndexes[2][1]] === symbol &&
            BANDS[2][reelsIndexes[1][2]] === symbol
          ) {
            // 3 wins
            payline[5] = [
              symbol,
              3,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][0],
            ];
          }
          if (
            BANDS[1][reelsIndexes[2][1]] === symbol &&
            BANDS[2][reelsIndexes[1][2]] === symbol &&
            BANDS[3][reelsIndexes[0][3]] === symbol
          ) {
            // 4 wins
            payline[5] = [
              symbol,
              4,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][1],
            ];
          }
          if (
            BANDS[1][reelsIndexes[2][1]] === symbol &&
            BANDS[2][reelsIndexes[1][2]] === symbol &&
            BANDS[3][reelsIndexes[0][3]] === symbol &&
            BANDS[4][reelsIndexes[0][4]] === symbol
          ) {
            // 5 wins
            payline[5] = [
              symbol,
              5,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][2],
            ];
          }
          if (
            BANDS[1][reelsIndexes[1][1]] === symbol &&
            BANDS[2][reelsIndexes[0][2]] === symbol
          ) {
            // 3 wins
            payline[7] = [
              symbol,
              3,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][0],
            ];
          }
          if (
            BANDS[1][reelsIndexes[1][1]] === symbol &&
            BANDS[2][reelsIndexes[0][2]] === symbol &&
            BANDS[3][reelsIndexes[1][3]] === symbol
          ) {
            // 4 wins
            payline[7] = [
              symbol,
              4,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][1],
            ];
          }
          if (
            BANDS[1][reelsIndexes[1][1]] === symbol &&
            BANDS[2][reelsIndexes[0][2]] === symbol &&
            BANDS[3][reelsIndexes[1][3]] === symbol &&
            BANDS[4][reelsIndexes[2][4]] === symbol
          ) {
            // 5 wins
            payline[7] = [
              symbol,
              5,
              WIN_CALCULATIONS[symbol as keyof typeof WIN_CALCULATIONS][2],
            ];
          }
          break;
        default:
          break;
      }
    }
    // Display win conditions
    displayWinConditions(payline);
    spinButton.visible = true;
    stopButton.visible = false;
  };

  // Create a text element to display win conditions to the player
  const displayWinConditions = (payline: object) => {
    let totalWins = 0;

    Object.values(payline).map((array) => {
      totalWins = totalWins + array[2];
    });

    let winText = new Text({
      text: "Total wins: " + totalWins,
      style: {
        fontFamily: "Polentical Neon Regular",
        fontSize: 32,
        lineHeight: 40,
        fill: 0xffffff,
        padding: 0,
      },
      x: app.screen.width / 2,
      y: app.screen.height - BOTTOM_PADDING / 2,
      anchor: 0.5,
    });
    mainContainer.addChild(winText);
  };

  function onButtonDown() {
    // Verify that the rollAllReels() animation is complete before allowing user to push the button again
    if (pushButton) {
      pushButton = false;
      rollingReels = true;
      updatingReelPosition = true;
      spinButton.visible = false;
      stopButton.visible = true;
    }
  }

  const gameLoop = () => {
    // Performance verification to only run rollAllReels() when rollingReels is true
    if (rollingReels) rollAllReels();
  };
})();
