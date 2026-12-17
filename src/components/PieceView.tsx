import type { Piece } from '../logic/types';

/**
 * One draughts piece. White is solid light, black is dark with a ring pattern, so the sides differ
 * in shape and not only in colour; a king carries a crown glyph.
 */
export function PieceView({ piece }: { piece: Piece }) {
  const white = piece.side === 'white';
  return (
    <svg className="dama-piece" viewBox="0 0 100 100" aria-hidden="true" data-side={piece.side} data-king={piece.king || undefined}>
      <circle cx="50" cy="50" r="40" fill={white ? '#fbf5e6' : '#2b211b'} stroke={white ? '#3b2a1a' : '#f1dfb8'} strokeWidth="4" />
      {white ? (
        <circle cx="50" cy="50" r="30" fill="none" stroke="#c9b48c" strokeWidth="2" />
      ) : (
        <>
          <circle cx="50" cy="50" r="31" fill="none" stroke="#f1dfb8" strokeWidth="3" />
          <circle cx="50" cy="50" r="22" fill="none" stroke="#f1dfb8" strokeWidth="2" strokeDasharray="5 4" />
        </>
      )}
      {piece.king && (
        <path
          d="M30 62 L26 38 L40 49 L50 32 L60 49 L74 38 L70 62 Z M31 67 H69 V72 H31 Z"
          fill={white ? '#b8860b' : '#ffd23f'}
          stroke={white ? '#3b2a1a' : '#2b211b'}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
