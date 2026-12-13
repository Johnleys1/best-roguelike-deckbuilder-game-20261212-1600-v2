# best-roguelike-deckbuilder-game-20261212-1600

[![make.fun competition](https://make.fun/badge/competition/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![make.fun rank](https://make.fun/badge/rank/Johnleys1/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard)
[![make.fun reward](https://make.fun/badge/reward/Johnleys1/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

## Perihelion Archive

A complete roguelike deckbuilder set in a falling-star observatory and its ancient orbital archive. Choose one of three astronomers — Vespera Quill (Orbit/Prism retain combos), Orison Vale (Gravity mark-and-control), or Solenne Ash (Nova exhaust burst) — pick a difficulty and a seed, then climb a branching 15-floor map across three acts to defeat the final boss.

- **65 draftable cards** across five archetypes (Orbit, Gravity, Nova, Chrono, Prism) plus signature starter decks, upgrades, curses, and three-card reward drafts with skip.
- **18 enemy types, 6 elites, and 3 phase-changing bosses**, all drawn procedurally (astrolabe wardens, nebula rocs, eclipse golems, black-hole shepherds…) with readable intents: attacks, multi-hits, buffs, debuffs, summons, and telegraphed nova charges.
- **24 relics** with real mechanical effects, 12 branching events, a comet market shop (cards, relics, potions, card removal, rerolls), rest sites (heal / upgrade / meditate), and treasure caches.
- Turn-based combat with energy, draw/discard/exhaust piles, potions, and statuses: Block, Vulnerable, Weak, Frail, Marked, Slow, Starfire, Strength, Dexterity, Regen, Reflect, and phase.
- Seeded deterministic runs (same seed = same map, enemies, rewards, and shuffles), meta progression with archive shards, unlocks, achievements, run history, and best score in `localStorage`.
- Canvas art with layered observatory domes, a giant telescope, rotating orbit rings, a ringed planet, constellations, meteor showers, and procedural nebulae; synthesized WebAudio music and effects with mute/volume.
- Mouse, keyboard (1–9 play cards, E/Space end turn, Esc close panels, M mute), and basic touch support. Deck/pile viewers, relic panel, combat log, and help overlay included.

## Run it

Serve this folder with any static file server, then open the game page:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000/game/index.html
```

Screenshot staging states are available as real gameplay states via query strings, e.g. `game/index.html?shot=cover&seed=PERIHELION-4242` (`cover`, `map`, `shop`, `boss`).

---

Entered on [make.fun](https://make.fun/r/2vn3gr8z) — referral code `2vn3gr8z`.
