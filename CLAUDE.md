# Checkers Game — CLAUDE.md

## Project Facts

* **Repository**: https://github.com/ZoliQua/Checkers-Game (package `checkers-game`)
* **Portal**: https://github.com/ZoliQua/Arcade-Game-Center — arcade id **`dama`**; the same `src/` is mirrored into `Arcade-Game-Center/apps/dama/`.
* **Stack**: React 18.3, Vite 5.4, TypeScript 5.6, CSS Modules on the shared arcade tokens. No other runtime dependencies.
* **Package manager**: npm. **Node**: >=20.
* **Scripts**: `dev`, `build` (`tsc -b && vite build`), `typecheck`, `lint`, `test` (Vitest, jsdom), `check` (lint → typecheck → test → build, same as CI), `sim:strength` (AI strength gate via vite-node; not part of `check`).
* **Engine** (`src/logic/`, pure, no React): `types.ts` (`Variant` hu8/intl10, `Side`, `Piece`, `Board`), `board.ts` (`initialBoard`, `toRC`, `fromRC`, `diagonals`). Squares are the dark squares only (32/50), numbered row by row from black's side, 0-based; white starts on the bottom rows and moves first. `moves.ts` (`legalMoves`: mandatory captures, flying kings; hu8 any sequence and mid-capture crowning, intl10 the most pieces and crowning only at the end), `game.ts` (`GameState`, `applyMove`, `boardAfter`, results) and `draw.ts` (repetition and quiet king moves), `evaluate.ts` (static score) and `ai.ts` (`chooseMove` α-β with capture quiescence: easy depth 2 + 30 % random, medium depth 4, hard 8/6 within `budgetMs`; `acceptsDraw`), `scoring.ts` (`damaScore`, `humanOutcome`, cap `MAX_SCORE` 1500), `session.ts` (save shape + validator), `play.ts` (reducer: moves, AI, undo, resign, agree), `select.ts` (selection and multi-jump picking), `focus.ts` (arrow-key cursor), `rng.ts` (`seededRng`).
* **UI**: `DamaGame.tsx`, `components/` (`Board`, `PieceView` with disc and tooth skins, `StaticBoard` for the demo, `Setup`, `DentalToggle`), `hooks/useAITurn.ts`, `rules.tsx` (Rules dialog sections and the capture diagram), `demo/DamaDemo.tsx` (attract mode; no storage), `i18n.ts`.
* **Tests**: engine tests next to the logic; `DamaGame`, `dental`, `finish`, `i18n`, `rules`, `touch` and `demo/DamaDemo` component tests; `src/test/` holds the position helpers.
* **Languages**: en / hu / de through the kit's `useMessages`; dental mode via `useDental()`. Never colour-only meaning.
* **Communication**: respond to the user in **Hungarian** in chat, even though this file and the codebase are in English.

**Priority order**: correctness → truthfulness → verification → small diffs → maintainability → polish.

The vendored kit in `src/arcade/` is never edited here; change it in Arcade-Game-Center and sync.

---

## Git & Commit Rules

- Commit **only** as `Zoltán Dul <zoltan.dul@gmail.com>` (the global git identity).
- **Never** add `Co-Authored-By: Claude …`, "Generated with Claude Code" or any AI attribution
  to commit messages or pull-request descriptions.
- Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`).
