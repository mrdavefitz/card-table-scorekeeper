# Keeping the scorekeeper in sync with House Rules

Dave's standing rule: **House Rules** (github.com/mrdavefitz/house-rules, for playing remotely) and **Card Table Scorekeeper** (this repo, for keeping score in person) stay in sync on shared functions and interfaces, so play feels the same digitally or in person. Neither app is the source of truth; the better solution wins.

The full record of what each app took from the other lives in House Rules' `docs/SYNC-SCOREKEEPER.md`. This file is the scorekeeper's side of it: what came over in each sync, where it lives here, and what was left out on purpose. Update both files together.

Rules that hold for every sync:

- The scorekeeper holds only real games the family owns (Dave, Dec 7). Digital-only House Rules games are not added.
- The shared look is the family dashboard standard (flat cards, magenta `--attn` for attention, 44 px touch targets, amber with Reset for a changed setting). See section 2a of `docs/SYNC-SCOREKEEPER.md` in House Rules.
- Raise `APP_VERSION` in `sw.js` with every release, and run `node scripts/spelling.mjs`.

## Dec 10 tune-up (House Rules PR 387 → scorekeeper PR SKPR)

Taken, for play at a real table:

- **Every rules line says this table's length.** The scorekeeper's `tableGoal()` (index.html) now does what House Rules' `public/table-goal.js` `targetLine()` does, and more lines go through it: the aim, setup, turn steps, Good to know, scoring, tips and the ending, in the guide and in Teach the table. Farkle set to 3,000 reads "Be the first to bank 3,000 points" (it said 10,000). Swept every game with length choices: target and limit games swap only numbers that are one of the game's own lengths after a target phrase ("first to", "bank", "reaches", "passes", "goes over", "anyone has"), so "six of a kind 3,000" stays; round games say their holes, hands or rounds (Fairway "After 3 holes", Liverpool "After round 2"); Ten Steps says "steps 1 to 5"; Spoons spells P-I-G; Rummy's quick game says "or after 3 hands"; one-hand Canasta and Casino say "The most points after one hand wins". Lines that list the other lengths ("(50 for a shorter game)", "For a quick game, play to 200.") are dropped: the setup chips offer those.
- **Easier to play**, under Display on this device (`scorekeeper.ease.v1` in localStorage): Text size Normal / Big (×1.15) / Bigger (×1.3), the same steps as House Rules' `ease.js`, scaling every font size and no layout size; High contrast (darker second text and lines, an edge on buttons and cards, light and dark); Read to me, a 44 px 🗣️ speaker on every rules step and Teach the table step that reads it aloud (a second tap stops it; hidden where the phone can't speak). Changed from the default shows amber with a Reset.
- **Podium reveal** on the winner screen with 3 or more players and one winner: 3rd, then 2nd, then 1st step up (about 1.5 s, gold, silver and bronze blocks, flat), all at once under Reduce motion.
- **Best of 3.** Rematch carries a tally (`game.series`, `{ n, wins }`): the button reads "↻ Rematch · Best of 3?" (magenta `--attn`), then "↻ Decider!" at one win each; the card shows "Game 2 of 3" with everyone's wins, then "🏆 Mia wins the best of 3!". A tie adds no win.

Not taken, with the reason:

- **Coach lines**: the scorekeeper has no coach; its rules guide is the coach, and it now uses the chosen length.
- **Buzz, the iPhone edge glow and More time**: the scorekeeper has no haptics and no turn clocks. **Per-person settings, automatic for under-8s, Dave sets them in People**: no accounts or ages; the settings live on the phone, like Sound.
- **Kid-friendly leaderboard words** (turtle for last place, "Take off" the board, parked people off the podium): the scorekeeper's standings are one game's players, with no poop, parking or house leaderboard, so nothing to change.
- **Gentle Easy, hints, the rating sheet waiting for the celebration, Gin end shouts, Control hub, Game manager, Kid Home, Family Quest, challenges**: House Rules only (bots, accounts, server). The scorekeeper's rating sheet already opens only after the winner screen is closed.
- **Pig's aim to 50**: the scorekeeper has no Pig.
