# ♟️ Dáma (Checkers)

[English](README.md) · [Deutsch](README.de.md) · **Magyar**

Típusbiztos Dáma **React 18**, **Vite** és **TypeScript** alapokon: két szabályrendszer, a **8×8-as magyar** dáma és a **10×10-es
nemzetközi** dáma, három gépi szint ellen vagy egy barát ellen. Az ütés kötelező, a dámák repülnek, a játékmotor pedig tiszta, teljesen
tesztelt szabálymodul (a trükkös esetekkel együtt: az ütés közben koronázott gyalog, a dáma, amely nem ugorhatja át kétszer ugyanazt a bábut).
A bábukat nemcsak a színük, hanem az alakjuk is megkülönbözteti. Önállóan is fut, **és** a
**[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)** tizennyolc játékának egyike.

[![CI](https://github.com/ZoliQua/Checkers-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Checkers-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Tartalom

- [A Zoltan's Arcade család](#%EF%B8%8F-a-zoltans-arcade-család)
- [Funkciók](#-funkciók)
- [Gyors kezdés](#-gyors-kezdés)
- [Szabályrendszerek](#-szabályrendszerek)
- [Irányítás](#%EF%B8%8F-irányítás)
- [Pontozás és statisztika](#-pontozás-és-statisztika)
- [Automatikus mentés és folytatás](#-automatikus-mentés-és-folytatás)
- [Beágyazás az Arcade-Game-Centerbe](#-beágyazás-az-arcade-game-centerbe)
- [Szkriptek](#-szkriptek)
- [Felépítés](#%EF%B8%8F-felépítés)
- [Közreműködés](#-közreműködés)
- [Licenc](#%EF%B8%8F-licenc)

## 🕹️ A Zoltan's Arcade család

Minden játék önálló repó, amely a portálba is beépül. A mellékelt [`src/arcade/`](./src/arcade) készleten keresztül közös a dizájnrendszerük, a pontozásuk és a mentési formátumuk.

| Játék | Repó | Műfaj |
| --- | --- | --- |
| 🏠 **Arcade-portál** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Minden játék egy helyen, élő demók, statisztika, ranglista |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Fejtörő |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labirintus |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Stratégia |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Párbaj |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Ütős |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Lövöldözős |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Párbaj |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Rendezős |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Kártya |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logikai |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Kártya |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Kártya |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Kártya |
| ♟️ **Dáma** (ez a repó) | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Stratégia |
| 🔳 Szudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logikai |
| 🖼️ Nonogram | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logikai |

## ✨ Funkciók

- ♟️ **Két szabályrendszer**: 8×8 magyar (a gyalog előre lép, előre és hátra üt, a dáma repül, bármelyik ütéssorozat választható) és 10×10 nemzetközi (a legtöbb bábut leütő sorozatot kell választani)
- ⚖️ **Következetes ütésszabályok**: az ütés kötelező, és végig kell vinni; egy bábut nem lehet kétszer átugrani; az ütött bábuk a lépés végéig a táblán maradnak; 8×8-on az ütés közben az utolsó sort elérő gyalog dámaként folytatja
- 🤖 **Három gépi szint** (α-β keresés ütési nyugalmi kereséssel) vagy **két játékos** egy képernyőn; a gép lépésenként egyszer válaszol, folytatás után is
- 🤝 **Döntetlen**: háromszori állásismétlés, túl sok csendes dámalépés vagy megegyezés (a gép akkor fogadja el, ha egyértelműen rosszabbul áll)
- ↩️ **Visszavonás** könnyű szinten
- 👁️ **Színtévesztőknek is jó**: a világos bábuk sima korongok, a sötétek gyűrűsek, a dámák koronásak; a célmezők pontok, a kötelező ütés szaggatott körvonal és **!** jelvény, az utolsó lépést sarokjelek mutatják
- 🖱️ **Kattintás, koppintás vagy húzás**: jelölj ki egy bábut és az egyik pontját, vagy húzd a bábut egy pontra; a többszörös ütést leérkezésenként adod meg
- 📱 **Telefonbarát**: keskeny képernyőn a tábla a keretén belül mozgatható, nem az oldal; minden mező valódi gomb
- 📖 **Szabályok** gomb: cél (ábrával a hátrafelé ütésről és a repülő dámáról), hogyan játssz, mindkét szabályrendszer, pontozás minden számmal, fogas mód és telefonon az érintős vezérlés
- 🏁 **Idő előtti befejezés**: megerősítés után véget vet a játéknak; a látható pontszámot rangsorolja (gyakorlatilag 0)
- ⛶ **Teljes képernyő**: a játék kitölti a képernyőt (iPhone-on teljes képernyős elrendezés; a Megosztás → Főképernyőhöz adás elrejti a böngészősávokat)
- 🏆 **Egységes arcade-pontozás**: a gép elleni befejezett játék egyszer kerül rögzítésre; a Rekord, a játszmák és a győzelmek közösek a portállal; a kétjátékos játszma nem kerül ranglistára
- ⏸️ **Szünet** (P / Esc, vagy automatikusan, ha a lap rejtetté válik) megállítja a játékot és az órát
- 💾 **Automatikus mentés és folytatás**: az állás túléli az újratöltést és a lap bezárását
- 🌗 **Sötét / világos téma**, minden arcade-játékkal közösen (nyomj **T**-t)
- 🌍 **Három nyelv**: angol, magyar (Dáma) és német (Dame); váltás a felső sávban vagy a beállításokban (linkátadáshoz `?lang=en|hu|de` is)
- 🦷 **Fogas mód**: „Fogas mód” / "Dental mode" / „Zahnmodus” kapcsoló a beállításokban, alapból ki (vagy `?dental=1`), az egész arcade-ban közös: a te gyalogjaid ép fogak, az ellenfélé szuvas, csorba fogak, a dámák arany koronát viselnek, a tábla klinikakék lesz; csak megjelenés
- 🤖 **Bemutató mód** (`<DamaDemo />`): a gép önmaga ellen játszik a valódi motoron, a két szabályrendszert váltogatva
- ⌨️ **Billentyűzetről is, hozzáférhetően**: a nyilak a kurzort mozgatják a sötét mezőkön, minden mezőnek van felirata (`6. sor, 1. oszlop, világos gyalog`)
- 🧪 **Tesztelt**: a motor mindkét szabályrendszerre, a gép, a pontozás, a mentés-ellenőrző, a fókuszmozgás, a bemutató és a komponensek viselkedése; az `npm run sim:strength` azt ellenőrzi, hogy a nehezebb szintek valóban többet nyernek

## 🚀 Gyors kezdés

**Node ≥ 20** és npm szükséges.

```bash
git clone https://github.com/ZoliQua/Checkers-Game.git
cd Checkers-Game
npm install
npm run dev          # http://localhost:5173
```

Éles build: `npm run build && npm run preview`. A build relatív elérési utakat használ, így a `dist/` bármely almappából kiszolgálható.

## ♟️ Szabályrendszerek

| | 8×8 magyar | 10×10 nemzetközi |
| --- | --- | --- |
| Gyalog oldalanként | 12 | 20 |
| A gyalog lép | egy mezőt átlósan előre | egy mezőt átlósan előre |
| A gyalog üt | előre és hátra | előre és hátra |
| Dáma | tetszőleges távolságra repül az átló mentén | tetszőleges távolságra repül az átló mentén |
| Ütés választása | bármelyik sorozat, végig kell vinni | a legtöbb bábut leütő sorozat |
| Koronázás | ütés közben is (a gyalog dámaként folytatja) | csak ha a lépés az utolsó soron ér véget |
| Csendes dámalépés a döntetlenhez | 30 | 50 |
| Pont | ×1 | ×1,5 |

Világos (te) mindig kezd, a tábla teteje felé haladva. Ellenfelek: Könnyű (2 mélység, 30 % véletlen lépés, visszavonás engedett),
Közepes (4 mélység) és Nehéz (8 mélység 8×8-on, 6 a 10×10-esen), mindegyik időkerettel; vagy Két játékos.

## ⌨️ Irányítás

| Bevitel | Művelet |
| --- | --- |
| 🖱️ Kattints egy bábura, majd egy pontra | Lépés (többszörös ütésnél a leérkezési mezőkre sorban) |
| 🖱️ Húzz egy bábut egy pontra | Lépés |
| **← → ↑ ↓** | A kurzor mozgatása a sötét mezőkön |
| **Szóköz** / **Enter** | Kijelölés / lépés · indítás · folytatás · új játszma |
| **Esc** | A kijelölés megszüntetése, egyébként szünet |
| **P** | Szünet / folytatás |
| **U** | Visszavonás (csak könnyű szinten) |
| **D** | Döntetlen ajánlása (a gép ellen) |
| **R** | Új játék (játék közben előtte rákérdez) |
| **T** | Sötét / világos téma váltása (önálló oldalon) |

A gyorsbillentyűket figyelmen kívül hagyja, ha űrlapmezőbe írsz, vagy Cmd/Ctrl/Alt-ot tartasz. Az **R** marad az *Új játék*, ezért a
**Szabályok** ablak csak a gombjával nyílik.

### 📱 Telefonon

Koppints egy bábura, majd egy pontra, vagy húzd a bábut egy pontra. A **!**-lel jelölt bábunak ütnie kell, a többi nem léphet.
Keskeny képernyőn a mező legalább 34 px széles, a tábla pedig a keretén belül mozgatható, az oldal közben áll. A Játék panel
**Teljes képernyő** gombja minden mást elrejt, a **Szabályok** ablakban pedig *Mobilon* szakasz írja le mindezt.

## 🎯 Pontozás és statisztika

Csak a gép elleni játszmák kerülnek ranglistára.

```
győzelem  = round(alap × (1 + megmaradt bábuid ÷ kezdő bábuid) × szabályrendszer)
döntetlen = round(alap ÷ 4 × szabályrendszer)
```

| Szint | Alap | 8×8 győzelem | 10×10 győzelem (×1,5) | Döntetlen (8×8 / 10×10) |
| --- | --- | --- | --- | --- |
| Könnyű | 100 | 108 – 200 | 158 – 300 | 25 / 38 |
| Közepes | 250 | 271 – 500 | 394 – 750 | 63 / 94 |
| Nehéz | 500 | 542 – 1 000 | 788 – 1 500 | 125 / 188 |

A vereség, az idő előtti befejezés és a kétjátékos játszma 0 pontot ér. A Dáma arcade-szintű pontplafonja 1 500 (egy hibátlan nehéz
10×10-es győzelem). A **Befejezés** az oldalon megjelenő megerősítés után ér véget a játéknak (kimenet: `finished`); az eredménykártyán
*Idő előtt befejezve* áll, a mentés pedig elvetésre kerül.

A statisztikasáv a **Pont**, a **Rekord**, a **Bábuk** (tiéd–övé), a **Lépések** és az **Idő** értékét mutatja. Minden befejezett
játékot a készlet rögzít az `arcade.stats.dama` kulcs alatt (`best`, `plays`, `wins`, `totalScore`, `totalSeconds`, …).

## 💾 Automatikus mentés és folytatás

A munkamenet a szabályrendszer, az ellenfél, a teljes állástörténet és a játékidő (kulcs: `arcade.session.dama`, séma-verziózott).
Egy szigorú ellenőrző minden következetlen mentést elutasít. Nagyjából másodpercenként, a lap elrejtésekor és a játék
megszűnésekor mentődik, de csak az első lépés után. Újratöltés után az **Üdv újra!** kártya látszik, a játék szünetel; ha a gép
következik, a folytatás után pontosan egyszer lép. A befejezett játékot soha nem állítja vissza, így nem rögzíthető kétszer; az
*Elmentve* jelvény melletti **Elvetés** törli a mentést. Az utolsó szabályrendszert és ellenfelet megjegyzi (`dama.setup`).

## 🧩 Beágyazás az Arcade-Game-Centerbe

```tsx
import { DamaGame, DamaDemo } from '@arcade/dama';

<DamaGame
  embedded                                   // az oldalcím elrejtése; a portál mutatja
  onGameOver={(score, info) => submitScore('dama', score, info)}  // 0-nál több pontos játékok és minden Befejezés ({ finished: true }, 0-nál is)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // minden befejezett játék
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<DamaDemo active={cardIsVisible} />  // bemutató mód a nyitóoldalon
```

Mindkét komponens a közös `ArcadeGameProps` / `ArcadeDemoProps` szerződést követi (`src/arcade/types.ts`).
Állapotok: `idle` egy látogatás első játéka előtt (Indítás kártya), `running` amíg játszol, `paused` szünet alatt (vagy
visszaállítás után, vagy amíg az oldalon megjelenő megerősítés vagy a Szabályok ablak nyitva van), `gameOver`, amint a játéknak
eredménye van.

## 🧪 Szkriptek

| Szkript | Cél |
| --- | --- |
| `npm run dev` | Vite fejlesztői szerver |
| `npm run build` | Típusellenőrzés (`tsc -b`) és éles build |
| `npm run preview` | Az éles build kiszolgálása |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logikai és komponenstesztek) |
| `npm run check` | lint → typecheck → test → build (ezt futtatja a CI) |
| `npm run sim:strength` | A gép erősségének ellenőrzése: a nehéz ≥ 80 %-ban veri a könnyűt, a közepes ≥ 60 %-ban (nem része a `check`-nek) |

## 🏗️ Felépítés

```
src/
  arcade/                 a mellékelt Zoltan's Arcade készlet — itt ne szerkeszd (lásd a README-jét)
  logic/                  tiszta játékszabályok, React nélkül
    types.ts board.ts     Variant, Side, Piece, Board; a sötét mezők számozása, initialBoard, toRC / fromRC, diagonals
    moves.ts              legalMoves: kötelező ütés, repülő dáma, mindkét szabályrendszer
    game.ts draw.ts       GameState, applyMove, koronázás, eredmények; ismétlés és csendes dámalépés miatti döntetlen
    evaluate.ts ai.ts     statikus értékelés; α-β keresés ütési nyugalmi kereséssel (könnyű / közepes / nehéz), acceptsDraw
    scoring.ts            damaScore, humanOutcome, MAX_SCORE
    session.ts            a mentés alakja és szigorú ellenőrzője
    play.ts select.ts     a játék reducere (lépés, gép, visszavonás, feladás); kijelölés és többszörös ütés választása
    focus.ts rng.ts       nyilas mozgás a sötét mezőkön; seedelt véletlenszámok
  components/             Board, PieceView (korong- és fogbőr), StaticBoard (bemutató), Setup, DentalToggle
  hooks/useAITurn.ts      a gép lépése, körönként egyszer; szünet vagy ablak törli
  rules.tsx               a Szabályok ablak részei és az ütésábra (a számok a pontozó függvényekből)
  demo/DamaDemo.tsx       bemutató mód a nyitóoldalon
  DamaGame.tsx            a beágyazható játék (ArcadeGameProps)
  i18n.ts                 en / hu / de szövegek
  App.tsx                 önálló oldal: <ArcadeShell><DamaGame/></ArcadeShell>
  main.tsx                belépési pont; egyszer tölti be a közös arcade.css-t
  index.ts                csomag-belépési pont az Arcade-Game-Center számára
```

## 🤝 Közreműködés

Lásd: [CONTRIBUTING.md](./CONTRIBUTING.md), a [Magatartási kódex](./CODE_OF_CONDUCT.md) és a [SECURITY.md](./SECURITY.md).
A közreműködők listája a [CONTRIBUTORS.md](./CONTRIBUTORS.md)-ben, a változások a [CHANGELOG.md](./CHANGELOG.md)-ben találhatók.

## ⚖️ Licenc

[MIT](./LICENSE) © 2026 Dul Zoltán

---

<p align="center">❤️-tel készítette Dul Zoltán · a <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a> része</p>
