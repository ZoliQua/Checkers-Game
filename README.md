# ♟️ Checkers (Dáma)

**English** · [Deutsch](README.de.md) · [Magyar](README.hu.md)

A type-safe Checkers built with **React 18**, **Vite** and **TypeScript**: two rule sets, **8×8 Hungarian** draughts (dáma) and
**10×10 International** draughts, against three AI levels or a friend. Captures are compulsory, kings fly, and the engine is a pure,
fully tested rule module (including the tricky cases: a man crowned in the middle of a capture, a king that may not jump the same piece twice).
Pieces differ by shape as well as colour. Runs on its own **and** as one of the eighteen games of
**[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Checkers-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Checkers-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Table of contents

- [The Zoltan's Arcade family](#%EF%B8%8F-the-zoltans-arcade-family)
- [Features](#-features)
- [Quick start](#-quick-start)
- [Rule sets](#-rule-sets)
- [Controls](#%EF%B8%8F-controls)
- [Scoring & stats](#-scoring--stats)
- [Autosave & resume](#-autosave--resume)
- [Embedding in Arcade-Game-Center](#-embedding-in-arcade-game-center)
- [Scripts](#-scripts)
- [Architecture](#%EF%B8%8F-architecture)
- [Contributing](#-contributing)
- [License](#%EF%B8%8F-license)

## 🕹️ The Zoltan's Arcade family

Every game is a standalone repo that also plugs into the portal. They share one design system, one scoring model and one save format through the vendored [`src/arcade/`](./src/arcade) kit.

| Game | Repo | Genre |
| --- | --- | --- |
| 🏠 **Arcade portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | All games in one place, live demos, stats, leaderboard |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Maze |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategy |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duel |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Paddle |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duel |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sorting |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Cards |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logic |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Cards |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Cards |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Cards |
| ♟️ **Checkers** (this repo) | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategy |
| 🔳 Sudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logic |
| 🖼️ Nonogram | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logic |

## ✨ Features

- ♟️ **Two rule sets**: 8×8 Hungarian (men move forward and capture forward or backward, kings fly, any capture sequence may be chosen) and 10×10 International (you must take the sequence with the most pieces)
- ⚖️ **Honest capture rules**: a capture is compulsory and must be played to the end; a piece is never jumped twice; captured pieces stay on the board until the turn ends; on 8×8 a man that reaches the last row mid-capture goes on as a king
- 🤖 **Three AI levels** (α-β search with capture quiescence) or **two players** on one screen; the AI answers once per turn, also after a resume
- 🤝 **Draws**: threefold repetition, too many quiet king moves, or by agreement (the AI accepts when it is clearly worse)
- ↩️ **Undo** on Easy
- 👁️ **Colour-blind friendly**: white pieces are plain discs, black ones carry rings, kings a crown; targets are dots, a forced capture is a dashed outline with a **!** badge, the last move has corner brackets
- 🖱️ **Click, tap or drag**: select a piece and one of its dots, or drag it onto a dot; a multi-jump is picked landing by landing
- 📱 **Phone-friendly**: the board frame pans inside itself on a narrow screen, never the page; every square is a real button
- 📖 **Rules** button: goal (with a diagram of a backward capture and a flying king), how to play, both rule sets, scoring with every number, dental mode and, on phones, the touch controls
- 🏁 **Finish early**: ends the game after a confirm; it ranks the score shown (0 in practice)
- ⛶ **Full screen**: the game fills the screen (on iPhone a full-screen layout; Share → Add to Home Screen hides the browser bars)
- 🏆 **Unified arcade scoring**: a finished game against the AI is recorded once; Best, plays and wins are shared with the portal; two-player games are not ranked
- ⏸️ **Pause** (P / Esc, or automatically when the tab is hidden) freezes the game and the clock
- 💾 **Autosave & resume**: the position survives reloads and tab closes
- 🌗 **Dark / light theme** shared with every arcade game (press **T**)
- 🌍 **Three languages**: English, Hungarian (Dáma) and German (Dame); switch in the top bar or in the settings (also `?lang=en|hu|de` for link hand-off)
- 🦷 **Dental mode**: a „Fogas mód” / "Dental mode" / „Zahnmodus” toggle in the settings, off by default (or `?dental=1`), shared across the whole arcade: your men are healthy teeth, the opponent's decayed chipped teeth, kings wear a gold crown, the board turns clinic-blue; presentation only
- 🤖 **Attract-mode demo** (`<DamaDemo />`): the AI plays itself on the real engine, alternating the two rule sets
- ⌨️ **Keyboard-first and accessible**: arrow keys move a cursor over the dark squares, every square has a label (`Row 6, column 1, white man`)
- 🧪 **Tested**: engine for both rule sets, AI, scoring, the save validator, focus movement, the demo and component behaviour; `npm run sim:strength` checks that harder levels really win more

## 🚀 Quick start

Requires **Node ≥ 20** and npm.

```bash
git clone https://github.com/ZoliQua/Checkers-Game.git
cd Checkers-Game
npm install
npm run dev          # http://localhost:5173
```

Production build: `npm run build && npm run preview`. The build uses relative asset paths, so `dist/` can be served from any sub-folder.

## ♟️ Rule sets

| | 8×8 Hungarian | 10×10 International |
| --- | --- | --- |
| Men per side | 12 | 20 |
| Men move | one square diagonally forward | one square diagonally forward |
| Men capture | forward and backward | forward and backward |
| Kings | fly any distance along a diagonal | fly any distance along a diagonal |
| Capture choice | any sequence, played to the end | the sequence taking the most pieces |
| Crowning | also in the middle of a capture (the man goes on as a king) | only when the turn ends on the last row |
| Quiet king moves for a draw | 30 | 50 |
| Points | ×1 | ×1.5 |

White (you) always moves first, towards the top of the board. Opponents: Easy (depth 2, 30 % random moves, undo allowed),
Medium (depth 4) and Hard (depth 8 on 8×8, 6 on 10×10), each within a time budget; or Two players.

## ⌨️ Controls

| Input | Action |
| --- | --- |
| 🖱️ Click a piece, then a dot | Move (a multi-jump: click the landing squares one by one) |
| 🖱️ Drag a piece onto a dot | Move |
| **← → ↑ ↓** | Move the cursor over the dark squares |
| **Space** / **Enter** | Select / move · start · resume · play again |
| **Esc** | Cancel the selection, otherwise pause |
| **P** | Pause / resume |
| **U** | Undo (Easy only) |
| **D** | Offer a draw (against the AI) |
| **R** | New game (asks first during a game) |
| **T** | Toggle dark / light theme (standalone page) |

Hotkeys are ignored while you type in a form field or hold Cmd/Ctrl/Alt. **R** stays *New game*, so the **Rules** dialog opens
with its button only.

### 📱 On a phone

Tap a piece, then a dot, or drag the piece onto a dot. A piece marked **!** must capture; the others cannot move. On a narrow
screen a square stays at least 34 px wide and the board pans inside its frame while the page stays still. **Full screen** in the Game
panel hides everything but the game, and **Rules** has an *On mobile* section with all of this.

## 🎯 Scoring & stats

Only games against the AI are ranked.

```
win   = round(base × (1 + your pieces left ÷ start pieces) × variant)
draw  = round(base ÷ 4 × variant)
```

| Level | Base | 8×8 win | 10×10 win (×1.5) | Draw (8×8 / 10×10) |
| --- | --- | --- | --- | --- |
| Easy | 100 | 108 – 200 | 158 – 300 | 25 / 38 |
| Medium | 250 | 271 – 500 | 394 – 750 | 63 / 94 |
| Hard | 500 | 542 – 1 000 | 788 – 1 500 | 125 / 188 |

A loss, finishing early and two-player games score 0. The arcade-wide score cap for Dáma is 1 500 (a perfect hard 10×10 win).
**Finish** ends the game after an in-page confirm (outcome `finished`); the result card says *Finished early* and the save is dropped.

The stat strip shows **Score**, **Best**, **Pieces** (yours–theirs), **Moves** and **Time**. Every finished game is recorded by the
kit under `arcade.stats.dama` (`best`, `plays`, `wins`, `totalScore`, `totalSeconds`, …).

## 💾 Autosave & resume

The session is the rule set, the opponent, the whole position history and the play time (key `arcade.session.dama`, schema-versioned).
A strict validator rejects anything inconsistent. It is saved about once a second, whenever the page is hidden and when the game
unmounts, but only once a move has been played. Reloading shows **Welcome back** with the game paused; if the AI is to move it
answers exactly once after you resume. A finished game is never restored, so it can never be recorded twice; **Discard** next to
the *Autosaved* badge drops the save. Your last rule set and opponent are remembered (`dama.setup`).

## 🧩 Embedding in Arcade-Game-Center

```tsx
import { DamaGame, DamaDemo } from '@arcade/dama';

<DamaGame
  embedded                                   // hide the page title; the portal shows it
  onGameOver={(score, info) => submitScore('dama', score, info)}  // runs with points > 0, and every Finish ({ finished: true }, even at 0)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // every finished game
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<DamaDemo active={cardIsVisible} />  // landing-page attract mode
```

Both components follow the shared `ArcadeGameProps` / `ArcadeDemoProps` contract from `src/arcade/types.ts`.
Status mapping: `idle` before the first game of a visit (Start card), `running` while a game is played, `paused` while suspended
(or restored, or while the in-page confirmation or the Rules dialog is open), `gameOver` once the game has a result.

## 🧪 Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and production build |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logic + component tests) |
| `npm run check` | lint → typecheck → test → build (what CI runs) |
| `npm run sim:strength` | AI strength gate: hard beats easy ≥ 80 %, medium beats easy ≥ 60 % (not part of `check`) |

## 🏗️ Architecture

```
src/
  arcade/                 vendored Zoltan's Arcade kit — do not edit here (see its README)
  logic/                  pure game rules, no React
    types.ts board.ts     Variant, Side, Piece, Board; dark-square numbering, initialBoard, toRC / fromRC, diagonals
    moves.ts              legalMoves: mandatory captures, king flight, both rule sets
    game.ts draw.ts       GameState, applyMove, promotion, results; repetition and quiet-king-move draws
    evaluate.ts ai.ts     static score; α-β search with capture quiescence (easy / medium / hard), acceptsDraw
    scoring.ts            damaScore, humanOutcome, MAX_SCORE
    session.ts            save shape and its strict validator
    play.ts select.ts     the game reducer (moves, AI, undo, resign); selection and multi-jump picking
    focus.ts rng.ts       arrow-key movement on dark squares; seeded random numbers
  components/             Board, PieceView (disc and tooth skins), StaticBoard (demo), Setup, DentalToggle
  hooks/useAITurn.ts      the AI's move, once per turn, cancelled by pause or dialogs
  rules.tsx               Rules dialog sections and the capture diagram (numbers from the scoring helpers)
  demo/DamaDemo.tsx       landing-page attract mode
  DamaGame.tsx            the embeddable game (ArcadeGameProps)
  i18n.ts                 en / hu / de strings
  App.tsx                 standalone page: <ArcadeShell><DamaGame/></ArcadeShell>
  main.tsx                entry; loads the shared arcade.css once
  index.ts                package entry used by Arcade-Game-Center
```

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md), the [Code of Conduct](./CODE_OF_CONDUCT.md) and [SECURITY.md](./SECURITY.md).
Contributors are listed in [CONTRIBUTORS.md](./CONTRIBUTORS.md); changes in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ License

[MIT](./LICENSE) © 2026 Zoltán Dul

---

<p align="center">Made with ❤️ by Zoltán Dul · part of <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>
