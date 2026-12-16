import { initialBoard } from './logic/board';

/** Placeholder: renders the opening position as text until the real UI lands. */
export function DamaGame() {
  const board = initialBoard('hu8');
  const men = board.squares.filter((p) => p !== null).length;
  return (
    <main>
      <h1>Checkers</h1>
      <p>
        {board.size}×{board.size} · {men}
      </p>
    </main>
  );
}

export default DamaGame;
