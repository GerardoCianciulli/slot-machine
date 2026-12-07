# slot-machine

# PearFiction - Simple slot machine game solution

![Design preview for the Simple slot machine coding challenge](./public/assets/images/desktop-preview.png)

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
  - [Part 1](#write-a-basic-slot-machine-game-in-javascript-using-pixijs)
  - [Part 2](#next-implement-the-winnings-calculation-for-the-following-paytable)
  - [Assignment evaluation](#assignment-evaluation)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

My challenge was to build a 5-reel, 3-row slot machine game for the browser with Pixi.js and TypeScript. The game preloads every image behind a loading screen, spins the reels to random positions and pays out wins on 7 paylines, following the assignment brief below.

Users should be able to:

- See the loading progress as a percentage while the assets preload
- Press the spin button to spin the reels to random positions
- Watch the reels stop one after another, from left to right
- See their total winnings, followed by each winning payline (payline id, symbol, number of matching symbols and payout), on the display below the reels

#### Write a basic slot machine game in javascript using pixi.js

Write a game in ECMAScript 6th edition (https://en.wikipedia.org/wiki/ECMAScript#ES2015) using pixi.js (https://pixijs.com/) that simulates a basic slot machine. The screen should display a 5 columns by 3 rows reels, a spin button below the reels and a text area below to display the wins. Elements should be centered in the screen and the game area containing the elements should rescale with window resizes. 

All images that will be used in the game should priorly be loaded in a preloader screen. The preloader screen should display the percentage of the assets that are loaded in a PIXI.Text, text should be centered in the screen. 

To display the symbols on the reels, use PIXI.Sprite with the symbol images provided.

For the spin button, use the circle button image provided. When pressing the spin button, the reels positions should be picked randomly and the symbols be updated on the screen. No spinning animation is required.

To determine the visible symbols, use this reelset bands description:

Reelset:
- Band 1: "hv2", "lv3", "lv3", "hv1", "hv1", "lv1", "hv1", "hv4", "lv1", "hv3", "hv2", "hv3", "lv4", "hv4", "lv1", "hv2", "lv4", "lv1", "lv3", "hv2"
- Band 2: "hv1", "lv2", "lv3", "lv2", "lv1", "lv1", "lv4", "lv1", "lv1", "hv4", "lv3", "hv2", "lv1", "lv3", "hv1", "lv1", "lv2", "lv4", "lv3", "lv2"
- Band 3: "lv1", "hv2", "lv3", "lv4", "hv3", "hv2", "lv2", "hv2", "hv2", "lv1", "hv3", "lv1", "hv1", "lv2", "hv3", "hv2", "hv4", "hv1", "lv2", "lv4"
- Band 4: "hv2", "lv2", "hv3", "lv2", "lv4", "lv4", "hv3", "lv2", "lv4", "hv1", "lv1", "hv1", "lv2", "hv3", "lv2", "lv3", "hv2", "lv1", "hv3", "lv2"
- Band 5: "lv3", "lv4", "hv2", "hv3", "hv4", "hv1", "hv3", "hv2", "hv2", "hv4", "hv4", "hv2", "lv2", "hv4", "hv1", "lv2", "hv1", "lv2", "hv4", "lv4"

The initial position of the reels should be:

    Positions: 0, 0, 0, 0, 0
    Screen:
      hv2 hv1 lv1 hv2 lv3
      lv3 lv2 hv2 lv2 lv4
      lv3 lv3 lv3 hv3 hv2

Here is an example of some positions and the symbols that should be displayed on the screen:

    Positions: 18, 9, 2, 0, 12
    Screen:
      lv3 hv4 lv3 hv2 lv2
      hv2 lv3 lv4 lv2 hv4
      hv2 hv2 hv3 hv3 hv1

#### Next implement the winnings calculation for the following paytable

     Symbol id | 3 of a kind | 4 of a kind | 5 of a kind 
    -----------|-------------|-------------|-------------
         hv1   |      10     |      20     |      50
    -----------|-------------|-------------|-------------
         hv2   |      5      |      10     |      20
    -----------|-------------|-------------|-------------
         hv3   |      5      |      10     |      15
    -----------|-------------|-------------|-------------
         hv4   |      5      |      10     |      15 
    -----------|-------------|-------------|-------------
         lv1   |      2      |      5      |      10 
    -----------|-------------|-------------|-------------
         lv2   |      1      |      2      |      5 
    -----------|-------------|-------------|-------------
         lv3   |      1      |      2      |      3 
    -----------|-------------|-------------|-------------
         lv4   |      1      |      2      |      3 
    -----------|-------------|-------------|-------------

The pay lines always pay from left to right, starting on the first, left-most column. You should check for winning combinations on the following lines (x represents a symbol match position on the pay line):

     Pay line id | visual description
    -------------|--------------------
                 |      - - - - -
          1      |      x x x x x
                 |      - - - - -
    -------------|--------------------
                 |      x x x x x
          2      |      - - - - -
                 |      - - - - -
    -------------|--------------------
                 |      - - - - -
          3      |      - - - - -
                 |      x x x x x
    -------------|--------------------
                 |      x x - - -
          4      |      - - x - -
                 |      - - - x x
    -------------|--------------------
                 |      - - - x x
          5      |      - - x - -
                 |      x x - - -
    -------------|-------------------- 
                 |      x - - - x
          6      |      - x - x -
                 |      - - x - -
    -------------|-------------------- 
                 |      - - x - -
          7      |      - x - x -
                 |      x - - - x

The winnings should be displayed in a multiline PIXI.Text. Winnings should first display the total wins then win details should be listed sequentially. Each entry should display the payline id, the symbol id, the number of symbols matching and the payout. The winnings text should be scaled to fit in the available viewport space below the spin button, it shouldn't overflow outside of the viewport.

Here is an example of a complete result with wins:

    Positions: 0, 11, 1, 10, 14
    Screen:
      hv2 hv2 hv2 lv1 hv1
      lv3 lv1 lv3 hv1 lv2
      lv3 lv3 lv4 lv2 hv1
    Total wins: 6 
    - payline 2, hv2 x3, 5
    - payline 5, lv3 x3, 1

And here's some other examples:

    Positions: 0, 0, 0, 0, 0
    Screen:
      hv2 hv1 lv1 hv2 lv3
      lv3 lv2 hv2 lv2 lv4
      lv3 lv3 lv3 hv3 hv2
    Total wins: 1 
    - payline 3, lv3 x3, 1

    Positions: 5, 14, 9, 9, 16
    Screen:
      lv1 hv1 lv1 hv1 hv1
      hv1 lv1 hv3 lv1 lv2
      lv1 lv2 lv1 hv1 hv4
    Total wins: 10
    - payline 6, lv1 x4, 5
    - payline 7, lv1 x4, 5

    Positions: 1, 16, 2, 15, 0
    Screen:
      lv3 lv2 lv3 lv3 lv3
      lv3 lv4 lv4 hv2 lv4
      hv1 lv3 hv3 lv1 hv2
    Total wins: 0

    Positions: 18, 9, 2, 0, 12
    Screen:
      lv3 hv4 lv3 hv2 lv2
      hv2 lv3 lv4 lv2 hv4
      hv2 hv2 hv3 hv3 hv1
    Total wins: 0

#### Assignment evaluation

Your submission will be evaluated around 4 criterions. Each will be assigned a score over 5, for a maxium score of 20:

- Correctness gives a score based on correctness of the results and absence of errors, if the submission does what the assignment asked for.

- Readability & Style gives a score based on if the code is readable and well organized, follows best-practices and conventions.

- Robustness & Efficiency gives a score based on if the code includes tests, is robust and cater for edge cases or simple updates of the math model.

- General gives a score based on general presentation of the submission, whether a readme file is provided, commits have descriptive comments, and other more general topics.

### Links

- Live Site URL: [github pages](https://GerardoCianciulli.github.io/slot-machine/)

## My process

### Built with

- Semantic HTML5 markup
- CSS (Flexbox, `@font-face`)
- [Pixi.js](https://pixijs.com/) v8
- TypeScript
- Object-oriented programming (classes and composition)
- [Vite](https://vite.dev/) for the dev server and build
- ESLint and Prettier for linting and formatting
- [gh-pages](https://www.npmjs.com/package/gh-pages) for deploying to GitHub Pages

### What I learned

This was my first time using Pixi.js and learnt how to use many modules such as Application for creating the game canvas, Assets to preload the assets and render them into the canvas once completed, Container for grouping elements together, Graphics for creating simple 2D graphics such as a rectangle, Sprite for displaying image assets that can be interacted with, Text for creating text within the canvas, Texture to apply an image to the sprite, TilingSprite for creating repeating patterns with a single image.

#### Spinning reels with a TilingSprite

Instead of moving 20 sprites per reel, each reel draws its whole band into one texture with `renderer.generateTexture()` and shows it through a `TilingSprite`. Spinning is then just scrolling `tilePosition.y`, and the band wraps around endlessly on its own:

```ts
// Reel.ts: one animation step, called every frame
update(): void {
  if (!this.isSpinning) return;

  // Never move past the target, so the reel always stops lined up on a symbol.
  this.strip.tilePosition.y = Math.min(
    this.strip.tilePosition.y + SPIN.speed,
    this.targetOffset,
  );
}
```

#### Organising the game with classes

The first version of the game lived in one large function in `main.ts`. I split it into small classes that each have one job. The visual pieces extend Pixi's `Container`, so they can be positioned and added to the stage like any other display object:

```
src/
├── main.ts              entry point
├── config.ts            layout, assets, text and animation settings
├── math/                game rules and win calculation (no rendering)
│   ├── mathModel.ts     reel bands, paytable, paylines
│   └── WinCalculator.ts
├── core/                asset loading, app bootstrap, game controller
│   ├── AssetLoader.ts
│   ├── Game.ts
│   └── SlotMachine.ts
└── components/          reels, spin button, win display, backgrounds
```

One catch: a class that extends `Container` cannot have its own field called `position` or `label`, because Pixi already uses those names.

#### Describing paylines as data

The first version checked every payline with nested `if` and `switch` blocks. Now each payline lists the row it crosses on each reel, so one short loop handles all of them, and a payline or paytable change needs no code changes:

```ts
// mathModel.ts: rows[reel] is 0 = top, 1 = middle, 2 = bottom
{ id: 6, rows: [0, 1, 2, 1, 0] }, // "V" shape

// WinCalculator.ts: count matching symbols from the left-most reel
const symbol = symbolOnReel(0);
let count = 1;
while (count < payline.rows.length && symbolOnReel(count) === symbol) {
  count++;
}
const payout = this.paytable[symbol][count] ?? 0;
```

#### Typing assets with `as const`

Declaring the asset list `as const` lets TypeScript build a type from it, so a misspelled texture name is caught at compile time:

```ts
export const ASSET_NAMES = ["display_screen", "frame", "spin_button" /* ... */] as const;
export type AssetName = (typeof ASSET_NAMES)[number];

textures.frame; // OK
textures.fram; // compile error
```

## Author

- Portfolio - [Gerardo Cianciulli](https://www.behance.net/gerardo-cianciulli)
- Frontend Mentor - [Gerardo Cianciulli](https://www.frontendmentor.io/profile/GerardoCianciulli)
- Linkedin - [Gerardo Cianciulli](https://www.linkedin.com/in/gerardo-cianciulli/)