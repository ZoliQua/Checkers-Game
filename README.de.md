# ♟️ Dame (Checkers)

[English](README.md) · **Deutsch** · [Magyar](README.hu.md)

Eine typsichere Dame mit **React 18**, **Vite** und **TypeScript**: zwei Regelwerke, die **ungarische 8×8-Dame** und die **internationale
10×10-Dame**, gegen drei KI-Stufen oder einen Freund. Schlagen ist Pflicht, Damen fliegen, und die Spiellogik ist ein reines, vollständig
getestetes Regelmodul (auch die kniffligen Fälle: ein Stein, der mitten im Schlagen gekrönt wird, eine Dame, die denselben Stein nicht
zweimal überspringen darf). Die Steine unterscheiden sich in der Form, nicht nur in der Farbe. Läuft eigenständig **und** als eines der
achtzehn Spiele von **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Checkers-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Checkers-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Inhalt

- [Die Zoltan's-Arcade-Familie](#%EF%B8%8F-die-zoltans-arcade-familie)
- [Funktionen](#-funktionen)
- [Schnellstart](#-schnellstart)
- [Regelwerke](#-regelwerke)
- [Steuerung](#%EF%B8%8F-steuerung)
- [Wertung und Statistik](#-wertung-und-statistik)
- [Automatisches Speichern und Fortsetzen](#-automatisches-speichern-und-fortsetzen)
- [Einbindung in Arcade-Game-Center](#-einbindung-in-arcade-game-center)
- [Skripte](#-skripte)
- [Aufbau](#%EF%B8%8F-aufbau)
- [Mitmachen](#-mitmachen)
- [Lizenz](#%EF%B8%8F-lizenz)

## 🕹️ Die Zoltan's-Arcade-Familie

Jedes Spiel ist ein eigenständiges Repository, das sich auch in das Portal einfügt. Alle teilen über das mitgelieferte Kit [`src/arcade/`](./src/arcade) ein Designsystem, ein Wertungsmodell und ein Speicherformat.

| Spiel | Repository | Genre |
| --- | --- | --- |
| 🏠 **Arcade-Portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Alle Spiele an einem Ort, Live-Demos, Statistik, Bestenliste |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reaktion |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labyrinth |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategie |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duell |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Schläger |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duell |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sortieren |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Karten |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logik |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Karten |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Karten |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Karten |
| ♟️ **Dame** (dieses Repository) | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategie |
| 🔳 Sudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logik |
| 🖼️ Nonogramm | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logik |

## ✨ Funktionen

- ♟️ **Zwei Regelwerke**: ungarisch 8×8 (Steine ziehen vorwärts und schlagen vorwärts und rückwärts, Damen fliegen, jede Schlagfolge ist wählbar) und international 10×10 (die Folge mit den meisten Steinen ist Pflicht)
- ⚖️ **Saubere Schlagregeln**: Schlagen ist Pflicht und wird zu Ende gespielt; ein Stein wird nie zweimal übersprungen; geschlagene Steine bleiben bis zum Zugende auf dem Brett; auf 8×8 macht ein Stein, der mitten im Schlagen die letzte Reihe erreicht, als Dame weiter
- 🤖 **Drei KI-Stufen** (α-β-Suche mit Schlag-Ruhesuche) oder **zwei Spieler** an einem Bildschirm; die KI antwortet einmal pro Zug, auch nach dem Fortsetzen
- 🤝 **Remis**: dreimalige Stellungswiederholung, zu viele ruhige Damenzüge oder Vereinbarung (die KI stimmt zu, wenn sie klar schlechter steht)
- ↩️ **Zurücknehmen** auf Leicht
- 👁️ **Farbenblind-freundlich**: weiße Steine sind schlichte Scheiben, schwarze tragen Ringe, Damen eine Krone; Ziele sind Punkte, ein Schlagzwang ist ein gestrichelter Rand mit **!**-Marke, der letzte Zug trägt Eckmarken
- 🖱️ **Klicken, Tippen oder Ziehen**: wähle einen Stein und einen seiner Punkte oder zieh ihn auf einen Punkt; einen Mehrfachsprung wählst du Landefeld für Landefeld
- 📱 **Handyfreundlich**: auf schmalem Bildschirm verschiebt sich das Brett in seinem Rahmen, nie die Seite; jedes Feld ist eine echte Schaltfläche
- 📖 **Regeln**-Taste: Ziel (mit einer Abbildung von Rückwärtsschlag und fliegender Dame), Spielweise, beide Regelwerke, Wertung mit allen Zahlen, Zahnmodus und auf dem Handy die Touch-Bedienung
- 🏁 **Vorzeitig beenden**: beendet das Spiel nach einer Bestätigung; gewertet wird der angezeigte Punktestand (praktisch 0)
- ⛶ **Vollbild**: das Spiel füllt den Bildschirm (auf dem iPhone ein Vollbild-Layout; Teilen → Zum Home-Bildschirm blendet die Browserleisten aus)
- 🏆 **Einheitliche Arcade-Wertung**: ein beendetes Spiel gegen die KI wird einmal erfasst; Bestwert, Spiele und Siege teilt es mit dem Portal; Spiele zu zweit werden nicht gewertet
- ⏸️ **Pause** (P / Esc oder automatisch, wenn der Tab verborgen wird) hält Spiel und Uhr an
- 💾 **Automatisches Speichern und Fortsetzen**: die Stellung übersteht Neuladen und Schließen des Tabs
- 🌗 **Dunkles / helles Design**, für alle Arcade-Spiele gemeinsam (Taste **T**)
- 🌍 **Drei Sprachen**: Englisch, Ungarisch (Dáma) und Deutsch (Dame); umschalten in der oberen Leiste oder in den Einstellungen (auch `?lang=en|hu|de` für Links)
- 🦷 **Zahnmodus**: ein Schalter „Fogas mód“ / "Dental mode" / „Zahnmodus“ in den Einstellungen, standardmäßig aus (oder `?dental=1`), in der ganzen Arcade gemeinsam: deine Steine sind gesunde Zähne, die des Gegners kariöse, angeschlagene Zähne, Damen tragen eine Goldkrone, das Brett wird praxisblau; nur Darstellung
- 🤖 **Demo-Modus** (`<DamaDemo />`): die KI spielt auf der echten Spiellogik gegen sich selbst und wechselt zwischen den beiden Regelwerken
- ⌨️ **Tastatur zuerst und zugänglich**: die Pfeiltasten bewegen einen Cursor über die dunklen Felder, jedes Feld hat eine Beschriftung (`Reihe 6, Spalte 1, weißer Stein`)
- 🧪 **Getestet**: Spiellogik für beide Regelwerke, KI, Wertung, der Validator fürs Speichern, die Fokusbewegung, die Demo und das Komponentenverhalten; `npm run sim:strength` prüft, dass stärkere Stufen wirklich öfter gewinnen

## 🚀 Schnellstart

Benötigt **Node ≥ 20** und npm.

```bash
git clone https://github.com/ZoliQua/Checkers-Game.git
cd Checkers-Game
npm install
npm run dev          # http://localhost:5173
```

Produktions-Build: `npm run build && npm run preview`. Der Build nutzt relative Asset-Pfade, daher kann `dist/` aus jedem Unterordner ausgeliefert werden.

## ♟️ Regelwerke

| | 8×8 ungarisch | 10×10 international |
| --- | --- | --- |
| Steine pro Seite | 12 | 20 |
| Steine ziehen | ein Feld diagonal vorwärts | ein Feld diagonal vorwärts |
| Steine schlagen | vorwärts und rückwärts | vorwärts und rückwärts |
| Damen | fliegen beliebig weit über eine Diagonale | fliegen beliebig weit über eine Diagonale |
| Schlagwahl | jede Folge, zu Ende gespielt | die Folge mit den meisten Steinen |
| Krönung | auch mitten im Schlagen (der Stein macht als Dame weiter) | nur wenn der Zug auf der letzten Reihe endet |
| Ruhige Damenzüge bis zum Remis | 30 | 50 |
| Punkte | ×1 | ×1,5 |

Weiß (du) beginnt immer und zieht Richtung Brettoberkante. Gegner: Leicht (Tiefe 2, 30 % Zufallszüge, Zurücknehmen erlaubt),
Mittel (Tiefe 4) und Schwer (Tiefe 8 auf 8×8, 6 auf 10×10), jeweils mit Zeitbudget; oder Zwei Spieler.

## ⌨️ Steuerung

| Eingabe | Aktion |
| --- | --- |
| 🖱️ Stein anklicken, dann einen Punkt | Ziehen (Mehrfachsprung: die Landefelder nacheinander anklicken) |
| 🖱️ Stein auf einen Punkt ziehen | Ziehen |
| **← → ↑ ↓** | Cursor über die dunklen Felder bewegen |
| **Leertaste** / **Enter** | Auswählen / ziehen · starten · fortsetzen · nochmal spielen |
| **Esc** | Auswahl aufheben, sonst Pause |
| **P** | Pause / Fortsetzen |
| **U** | Zurücknehmen (nur Leicht) |
| **D** | Remis anbieten (gegen die KI) |
| **R** | Neues Spiel (fragt während eines Spiels vorher nach) |
| **T** | Dunkles / helles Design umschalten (eigenständige Seite) |

Tastenkürzel werden ignoriert, solange du in ein Formularfeld tippst oder Cmd/Strg/Alt hältst. **R** bleibt *Neues Spiel*, daher
öffnet sich der **Regeln**-Dialog nur über seine Taste.

### 📱 Auf dem Handy

Tippe einen Stein und dann einen Punkt an oder zieh den Stein auf einen Punkt. Ein mit **!** markierter Stein muss schlagen, die
anderen dürfen nicht ziehen. Auf schmalem Bildschirm ist ein Feld mindestens 34 px breit, und das Brett verschiebt sich in seinem
Rahmen, während die Seite stehen bleibt. **Vollbild** im Spiel-Bereich blendet alles außer dem Spiel aus, und **Regeln** hat einen
Abschnitt *Auf dem Handy* mit alldem.

## 🎯 Wertung und Statistik

Nur Spiele gegen die KI werden gewertet.

```
Sieg  = round(Grundpunkte × (1 + deine übrigen Steine ÷ Startsteine) × Regelwerk)
Remis = round(Grundpunkte ÷ 4 × Regelwerk)
```

| Stufe | Grundpunkte | Sieg 8×8 | Sieg 10×10 (×1,5) | Remis (8×8 / 10×10) |
| --- | --- | --- | --- | --- |
| Leicht | 100 | 108 – 200 | 158 – 300 | 25 / 38 |
| Mittel | 250 | 271 – 500 | 394 – 750 | 63 / 94 |
| Schwer | 500 | 542 – 1 000 | 788 – 1 500 | 125 / 188 |

Eine Niederlage, vorzeitiges Beenden und Spiele zu zweit zählen 0 Punkte. Die arcadeweite Punktgrenze für Dame ist 1 500 (ein
makelloser Sieg auf Schwer, 10×10). **Beenden** schließt das Spiel nach einer Bestätigung auf der Seite ab (Ergebnis `finished`);
die Ergebniskarte sagt *Vorzeitig beendet*, und der Spielstand wird verworfen.

Die Statistikleiste zeigt **Punkte**, **Bestwert**, **Steine** (deine–seine), **Züge** und **Zeit**. Jedes beendete Spiel erfasst das
Kit unter `arcade.stats.dama` (`best`, `plays`, `wins`, `totalScore`, `totalSeconds`, …).

## 💾 Automatisches Speichern und Fortsetzen

Die Sitzung besteht aus Regelwerk, Gegner, dem gesamten Stellungsverlauf und der Spielzeit (Schlüssel `arcade.session.dama`,
schema-versioniert). Ein strenger Validator weist alles Widersprüchliche ab. Gespeichert wird etwa einmal pro Sekunde, wenn die Seite
verborgen wird und wenn das Spiel entladen wird, aber erst nach dem ersten Zug. Nach dem Neuladen erscheint **Willkommen zurück**
mit pausiertem Spiel; ist die KI am Zug, zieht sie nach dem Fortsetzen genau einmal. Ein beendetes Spiel wird nie wiederhergestellt,
kann also nie doppelt erfasst werden; **Verwerfen** neben dem Hinweis *Automatisch gespeichert* löscht den Spielstand. Dein letztes
Regelwerk und dein Gegner werden gemerkt (`dama.setup`).

## 🧩 Einbindung in Arcade-Game-Center

```tsx
import { DamaGame, DamaDemo } from '@arcade/dama';

<DamaGame
  embedded                                   // Seitentitel ausblenden; das Portal zeigt ihn
  onGameOver={(score, info) => submitScore('dama', score, info)}  // läuft bei Punkten > 0 und bei jedem Beenden ({ finished: true }, auch bei 0)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // jedes beendete Spiel
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<DamaDemo active={cardIsVisible} />  // Demo-Modus für die Startseite
```

Beide Komponenten folgen dem gemeinsamen Vertrag `ArcadeGameProps` / `ArcadeDemoProps` aus `src/arcade/types.ts`.
Statusabbildung: `idle` vor dem ersten Spiel eines Besuchs (Startkarte), `running` während gespielt wird, `paused` bei Unterbrechung
(oder nach dem Wiederherstellen, oder solange die Bestätigung auf der Seite oder der Regeln-Dialog offen ist), `gameOver`, sobald das
Spiel ein Ergebnis hat.

## 🧪 Skripte

| Skript | Zweck |
| --- | --- |
| `npm run dev` | Vite-Entwicklungsserver |
| `npm run build` | Typprüfung (`tsc -b`) und Produktions-Build |
| `npm run preview` | Den Produktions-Build ausliefern |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (Logik- und Komponententests) |
| `npm run check` | lint → typecheck → test → build (das führt die CI aus) |
| `npm run sim:strength` | Stärketest der KI: Schwer schlägt Leicht zu ≥ 80 %, Mittel schlägt Leicht zu ≥ 60 % (nicht Teil von `check`) |

## 🏗️ Aufbau

```
src/
  arcade/                 mitgeliefertes Zoltan's-Arcade-Kit — hier nicht ändern (siehe dessen README)
  logic/                  reine Spielregeln, ohne React
    types.ts board.ts     Variant, Side, Piece, Board; Nummerierung der dunklen Felder, initialBoard, toRC / fromRC, diagonals
    moves.ts              legalMoves: Schlagzwang, fliegende Dame, beide Regelwerke
    game.ts draw.ts       GameState, applyMove, Krönung, Ergebnisse; Remis durch Wiederholung und ruhige Damenzüge
    evaluate.ts ai.ts     statische Bewertung; α-β-Suche mit Schlag-Ruhesuche (leicht / mittel / schwer), acceptsDraw
    scoring.ts            damaScore, humanOutcome, MAX_SCORE
    session.ts            Form des Spielstands und sein strenger Validator
    play.ts select.ts     der Spiel-Reducer (Züge, KI, Zurücknehmen, Aufgeben); Auswahl und Mehrfachsprung
    focus.ts rng.ts       Pfeiltasten-Bewegung auf dunklen Feldern; Zufallszahlen aus einem Seed
  components/             Board, PieceView (Scheiben- und Zahn-Darstellung), StaticBoard (Demo), Setup, DentalToggle
  hooks/useAITurn.ts      der Zug der KI, einmal pro Zug; Pause oder Dialoge brechen ihn ab
  rules.tsx               Abschnitte des Regeln-Dialogs und die Schlag-Abbildung (Zahlen aus den Wertungsfunktionen)
  demo/DamaDemo.tsx       Demo-Modus für die Startseite
  DamaGame.tsx            das einbettbare Spiel (ArcadeGameProps)
  i18n.ts                 Texte en / hu / de
  App.tsx                 eigenständige Seite: <ArcadeShell><DamaGame/></ArcadeShell>
  main.tsx                Einstieg; lädt die gemeinsame arcade.css einmal
  index.ts                Paket-Einstieg für Arcade-Game-Center
```

## 🤝 Mitmachen

Siehe [CONTRIBUTING.md](./CONTRIBUTING.md), den [Verhaltenskodex](./CODE_OF_CONDUCT.md) und [SECURITY.md](./SECURITY.md).
Mitwirkende stehen in [CONTRIBUTORS.md](./CONTRIBUTORS.md), Änderungen in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ Lizenz

[MIT](./LICENSE) © 2026 Zoltán Dul

---

<p align="center">Mit ❤️ gemacht von Zoltán Dul · Teil von <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>
