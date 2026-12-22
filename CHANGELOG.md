# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.2] - 2026-12-22

### Fixed
- Keyboard-only play: with keyboard focus on a board square, the card's shortcut (Space to resume or start, Enter on the restart confirm) works while a card is shown (the
  locked board ignored the key, so e.g. Space after P did not resume). Setup buttons reached with the keyboard keep their key.
- A button that already had keyboard focus and is then clicked counts as clicked: the card takes Space / Enter.

## [1.0.1] - 2026-12-21

### Fixed
- Landing-page demo: the board follows the height of the portal's 16 : 10 card, so all eight rows show (it was cut off at
  the bottom).
- Keyboard focus: Up and Down keep to the same pair of columns, so Up then Down returns to the starting square (it
  drifted two columns to the right).
- The overlay shortcuts (Start and Play again with Space, the confirm card with Enter) work after a mouse click on a
  setup button or a board square: the card takes the key instead of the clicked control. A control reached with the
  keyboard, or one inside the card, still answers the key itself.

## [1.0.0] - 2026-12-17

First release.

### Added
- Engine: 8×8 Hungarian and 10×10 International draughts on dark-square boards (32 / 50 squares), mandatory captures played to the
  end, flying kings, backward captures by men. Hungarian: any capture sequence may be chosen and a man that reaches the last row
  mid-capture goes on as a king. International: only the sequences taking the most pieces; a man is crowned only when its turn
  ends on the last row. A piece is never jumped twice and captured pieces stay on the board as blockers until the turn ends.
- Game state with promotion, wins by no moves left, draws by threefold repetition, by 30 (8×8) / 50 (10×10) quiet king moves and
  by agreement.
- AI: α-β search with capture quiescence. Easy: depth 2 with 30 % random moves; Medium: depth 4; Hard: depth 8 (8×8) / 6 (10×10),
  within a time budget. The AI answers exactly once per turn, also after a resume. `npm run sim:strength` is the strength gate.
- Board UI: click, tap or drag; targets as dots, a forced capture as a dashed outline with a **!** badge, multi-jump landing rings,
  corner brackets for the last move, arrow-key cursor, a label on every square. Pieces differ by shape (plain disc, ringed disc,
  crown) and not only by colour.
- Setup: rule set (8×8 / 10×10) and opponent (Two players, Easy, Medium, Hard), remembered in `dama.setup`. Undo on Easy, draw offers.
- Scoring: a win against the AI pays base × (1 + pieces left ÷ start pieces), a draw a quarter of the base, 10×10 pays 1.5×;
  capped at 1 500. Losses, early finishes and two-player games score 0 and two-player games are not ranked.
- Autosave and resume (`arcade.session.dama`) with a strict validator; a finished game is never restored.
- **Rules** dialog (kit `RulesButton`): goal with a diagram of a backward capture and a flying king (follows dental mode), how to
  play (keys or touch), both rule sets, draws, scoring with every number computed from the scoring helpers, dental mode and, on
  touch screens, an *On mobile* section. Opening it pauses a live game. **R** stays *New game*.
- **Finish early** (kit `FinishButton`), touch controls, full screen (kit `FullscreenButton` / `useImmersive`).
- Dental mode (shared `arcade.dental`, toggle in the settings): white men are healthy teeth, black men chipped decayed teeth, kings
  wear a gold crown, the board turns clinic-blue; presentation only, the pieces still differ by shape.
- Languages: English, Hungarian (Dáma) and German (Dame); numbers follow the locale; switching mid-game keeps the position.
- `<DamaDemo />` for the portal landing page: the AI plays itself, alternating the two rule sets; no input, no stats, no saves,
  frozen while inactive.
- `README.md`, `README.hu.md`, `README.de.md`, community files and CI.
