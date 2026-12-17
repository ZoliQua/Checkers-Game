import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { applyDental, applyLang, DUEL_BASE_POINTS, formatNumber } from './arcade';
import { DamaGame } from './DamaGame';
import { KING_MOVE_LIMIT } from './logic/draw';
import { damaScore, MAX_SCORE, startPieces } from './logic/scoring';
import { cell, key } from './test/dama';
import { setCoarsePointer } from './test/touchEnv';

beforeEach(() => {
  localStorage.clear();
  applyDental(false, { silent: true });
  applyLang('hu', { silent: true });
  vi.useFakeTimers();
  setCoarsePointer(false);
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  applyLang('en', { silent: true });
});

const hu = (n: number) => formatNumber(n, 'hu');
const openRules = () => fireEvent.click(screen.getByRole('button', { name: /Szabályok/ }));
const dialog = () => screen.getByRole('dialog', { name: /szabályok/ });
const headings = () =>
  within(dialog())
    .getAllByRole('heading', { level: 3 })
    .map((h) => h.textContent);
const LEVEL_HU = { easy: 'Könnyű', medium: 'Közepes', hard: 'Nehéz' } as const;

describe('Dáma rules dialog', () => {
  it('shows a Rules button; opening mid-game pauses and closing leaves it paused', () => {
    const onStatusChange = vi.fn();
    const { container } = render(<DamaGame onStatusChange={onStatusChange} />);
    expect(screen.getByRole('button', { name: /Szabályok/ })).toBeTruthy();
    act(() => void fireEvent.click(screen.getByRole('button', { name: 'Két játékos' })));
    act(() => key(' '));
    act(() => void fireEvent.click(cell(container, 5, 0)));
    act(() => void fireEvent.click(cell(container, 4, 1)));
    expect(onStatusChange).toHaveBeenLastCalledWith(expect.objectContaining({ status: 'running' }));
    openRules();
    expect(screen.getByRole('dialog', { name: 'Dáma — szabályok' })).toBeTruthy();
    expect(onStatusChange).toHaveBeenLastCalledWith(expect.objectContaining({ status: 'paused' }));
    fireEvent.click(screen.getByRole('button', { name: 'Bezárás' }));
    expect(screen.getByRole('dialog', { name: 'Szünet' })).toBeTruthy();
    expect(cell(container, 4, 1).dataset.piece).toBe('white');
  });

  it('keeps R for a new game: the Rules dialog has no R hotkey', () => {
    render(<DamaGame />);
    expect(screen.getByRole('button', { name: /Szabályok/ }).getAttribute('aria-keyshortcuts')).toBeNull();
    act(() => key('r'));
    expect(screen.queryByRole('dialog', { name: /szabályok/ })).toBeNull();
  });

  it('lists goal, play, rules, scoring, dental in order; mobile only on touch', () => {
    const { unmount } = render(<DamaGame />);
    openRules();
    expect(headings()).toEqual(['Cél', 'Így játssz', 'Szabályok', 'Pontozás', 'Fogas mód']);
    expect(dialog().textContent).toContain('Kattints egy bábura, majd az egyik pontjára');
    unmount();
    setCoarsePointer(true);
    render(<DamaGame />);
    openRules();
    expect(headings()).toEqual(['Cél', 'Így játssz', 'Szabályok', 'Pontozás', 'Fogas mód', 'Mobilon']);
    const text = dialog().textContent ?? '';
    expect(text).toContain('Koppints egy bábura, majd egy pontra, vagy húzd a bábut egy pontra.');
    expect(text).toContain('Húzz egy bábut egy pontra a lépéshez.');
    expect(text).toContain('A !-lel jelölt bábunak ütnie kell; a többi nem léphet.');
  });

  it('lists both rule sets with their differences', () => {
    render(<DamaGame />);
    openRules();
    const text = dialog().textContent ?? '';
    expect(text).toContain('8×8 magyar: a gyalog egy mezőt lép átlósan előre');
    expect(text).toContain('Ha egy gyalog az ütés közben éri el az utolsó sort, dámaként folytatja.');
    expect(text).toContain('10×10 nemzetközi: a gyalog előre lép');
    expect(text).toContain('A legtöbb bábut leütő sorozatot kell választanod.');
    expect(text).toContain('Mindkét szabályrendszerben kötelező az ütés.');
    expect(text).toContain(`a 8×8-as táblán ${hu(KING_MOVE_LIMIT.hu8)}, a 10×10-esen ${hu(KING_MOVE_LIMIT.intl10)}`);
  });

  it('prints every scoring number from the real scoring helpers', () => {
    render(<DamaGame />);
    openRules();
    const text = dialog().textContent ?? '';
    for (const level of ['easy', 'medium', 'hard'] as const) {
      const pts = (variant: 'hu8' | 'intl10', outcome: 'win' | 'draw', left: number) =>
        hu(damaScore({ outcome, difficulty: level, variant, piecesLeft: left, startPieces: startPieces(variant) }));
      expect(DUEL_BASE_POINTS[level]).toBeGreaterThan(0);
      expect(text).toContain(
        `${LEVEL_HU[level]}: a győzelem 8×8-on ${pts('hu8', 'win', 1)} és ${pts('hu8', 'win', 12)}, ` +
          `10×10-en ${pts('intl10', 'win', 1)} és ${pts('intl10', 'win', 20)} pont között ér; ` +
          `a döntetlen ${pts('hu8', 'draw', 0)}, illetve ${pts('intl10', 'draw', 0)} pont.`,
      );
    }
    expect(text).toContain(`Egy játszma legfeljebb ${hu(MAX_SCORE)} pontot hozhat.`);
    expect(text).toContain('A vereség, az idő előtti befejezés és a kétjátékos játszma 0 pontot ér.');
  });

  it('has a described diagram: a man capturing backward and a flying king, following dental mode', () => {
    const { unmount } = render(<DamaGame />);
    openRules();
    const img = within(dialog()).getByRole('img', { name: /Ábra/ });
    expect(img.getAttribute('aria-label')).toContain('hátrafelé átugorja');
    expect(img.getAttribute('aria-label')).toContain('végigrepül');
    expect(img.querySelectorAll('[data-testid="dama-piece-disc"]').length).toBeGreaterThanOrEqual(4);
    expect(img.querySelectorAll('[data-diagram="capture"]')).toHaveLength(2);
    expect(img.querySelectorAll('[data-diagram="king"]')).toHaveLength(1);
    expect(dialog().textContent).toContain('A gyalog hátrafelé is üthet; a dáma tetszőleges távolságra repül');
    unmount();
    applyDental(true, { silent: true });
    render(<DamaGame />);
    openRules();
    const tooth = within(dialog()).getByRole('img', { name: /Ábra/ });
    expect(tooth.getAttribute('aria-label')).toContain('szuvas fog');
    expect(tooth.querySelectorAll('[data-testid="dama-piece-decayed"]').length).toBeGreaterThanOrEqual(2);
    expect(tooth.querySelectorAll('[data-testid="dama-piece-crown"]')).toHaveLength(1);
  });

  it('keeps the game when the language changes inside the rules', () => {
    const { container } = render(<DamaGame />);
    act(() => void fireEvent.click(screen.getByRole('button', { name: 'Két játékos' })));
    act(() => key(' '));
    act(() => void fireEvent.click(cell(container, 5, 0)));
    act(() => void fireEvent.click(cell(container, 4, 1)));
    openRules();
    act(() => applyLang('de'));
    expect(screen.getByRole('heading', { level: 2, name: 'Dame — Regeln' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Ziel' })).toBeTruthy();
    expect(screen.getByRole('dialog', { name: /Regeln/ }).textContent).toContain('Schlagzwang');
    fireEvent.click(screen.getByRole('button', { name: 'Schließen' }));
    expect(screen.getByRole('dialog', { name: 'Pausiert' })).toBeTruthy();
    expect(cell(container, 4, 1).dataset.piece).toBe('white');
  });
});
