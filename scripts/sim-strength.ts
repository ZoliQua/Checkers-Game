/**
 * Strength acceptance: AI-only games on the real engine. For each pair (A vs B) and
 * variant, A plays white in even games and black in odd ones; draws (engine draw rules
 * or the ply cap) count as non-wins. Gate: hard vs easy ≥ 80 %, medium vs easy ≥ 60 %;
 * hard vs medium is printed for information.
 *
 *   npm run sim:strength            # 40 games per pair and variant
 *   npm run sim:strength -- 10      # fewer
 *   SIM_BUDGET=400 npm run sim:strength   # per-move budget in ms (default 400, as in the game)
 *
 * Not part of `npm run check`.
 */
import type { DuelDifficulty } from '../src/arcade';
import { chooseMove } from '../src/logic/ai';
import { applyMove, newGame } from '../src/logic/game';
import { seededRng } from '../src/logic/rng';
import type { Side, Variant } from '../src/logic/types';

const GAMES = Math.max(2, Number(process.argv[2] ?? 40));
const BUDGET = Number(process.env.SIM_BUDGET ?? 400);
/** Plies after which an unfinished game counts as a draw. */
const PLY_CAP = 200;
/** [A, B, gate]; a null gate is printed for information only. */
const PAIRS: [DuelDifficulty, DuelDifficulty, number | null][] = [
  ['hard', 'easy', 0.8],
  ['medium', 'easy', 0.6],
  ['hard', 'medium', null],
];
const VARIANTS: Variant[] = ['hu8', 'intl10'];

type Outcome = 'win' | 'loss' | 'draw';

function play(variant: Variant, a: DuelDifficulty, b: DuelDifficulty, aSide: Side, seed: number): Outcome {
  const rng = seededRng(seed);
  let state = newGame(variant);
  for (let ply = 0; ply < PLY_CAP && !state.result; ply++) {
    const level = state.toMove === aSide ? a : b;
    state = applyMove(state, chooseMove(state, level, rng, BUDGET));
  }
  const winner = state.result?.winner ?? null;
  return winner === null ? 'draw' : winner === aSide ? 'win' : 'loss';
}

let failed = false;
for (const [a, b, gate] of PAIRS) {
  for (const variant of VARIANTS) {
    const t0 = performance.now();
    const tally = { win: 0, loss: 0, draw: 0 };
    for (let g = 0; g < GAMES; g++) {
      tally[play(variant, a, b, g % 2 === 0 ? 'white' : 'black', 1000 + g)]++;
    }
    const rate = tally.win / GAMES;
    const ok = gate === null || rate >= gate;
    if (!ok) failed = true;
    const verdict = gate === null ? '(info)' : `(gate ${gate * 100} %) ${ok ? 'PASS' : 'FAIL'}`;
    console.log(
      `${a} vs ${b} ${variant.padEnd(6)} ${tally.win}W ${tally.draw}D ${tally.loss}L of ${GAMES}` +
        ` = ${(rate * 100).toFixed(1)} % ${verdict}` +
        ` [${((performance.now() - t0) / 1000).toFixed(1)} s]`,
    );
  }
}
if (failed) process.exitCode = 1;
