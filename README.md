# spot-the-difference-game-dec16

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yicheng3101-hash/spot-the-difference-game-dec16/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yicheng3101-hash/spot-the-difference-game-dec16/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Monsoon Conservatory — spot the difference.** Four twin pictures drawn entirely
by code — a rainy conservatory, a bookshop, a seaside bakery and a moonlit
observatory — hide 40 differences between them. Click either picture to claim
one: gold rings mirror on both panels, the big *still hiding* counter ticks
down, and every find is named ("The owl is winking", "Two cherries were eaten").

Bounty: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400
Entrant: https://make.fun/@yicheng-ong

## Play

Open `game/index.html` in a desktop browser. No network, no build step, no
dependencies — `game/scene.js` draws both pictures procedurally on canvas, the
impostor flipping exactly the listed differences.

- **Scenes:** Conservatory Dawn (9) · Rainy Bookshop (9) · Seaside Bakery (11) · Moonlit Observatory (11)
- **Eyes:** Relaxed / Sharp / Eagle — click slack, mistake penalty and hints change
- **Tools:** magnifier lens, pulsing hints, pause curtain, streak bonuses,
  par-time bonus, 1–3 star win sheet with the full answer list, saved best scores
- **Keyboard:** arrows move the brass ring, Enter guesses, H hint, M magnifier,
  P pause, 1–4 change scene, R restart

## Run it

```sh
node main.ts   # copies game/ + screenshots/ to out/ and writes out/dossier.json
```

Screenshots of all four scenes mid-game live in `screenshots/`.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
