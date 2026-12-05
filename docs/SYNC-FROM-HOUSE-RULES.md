# Keeping House Rules and Card Table Scorekeeper the same

Fitz wants his two apps to work the same way:
- **House Rules** (this repo) is for playing remotely, on phones.
- **Card Table Scorekeeper** (github.com/mrdavefitz/card-table-scorekeeper) is for keeping score in person.

Whether the family plays in person or remotely, it should feel like one app. Neither app is the source of truth; the better solution wins.

This document lists:
- what House Rules adopted from the scorekeeper,
- what House Rules does that the scorekeeper should adopt,
- the questions still open.

A copy goes to the scorekeeper repo whenever it changes. Last updated 2026-12-02.

## 1. Adopted by House Rules from the scorekeeper

- **Game list and order.** House Rules builds the scorekeeper's "Playing cards" games and its pass-the-phone games. Game ids are the scorekeeper keys in kebab case (`ohHell` becomes `oh-hell`). One rename: `connectFour` is **Four in a Row** in House Rules, to keep brand names out.
- **How-to-play guides.** `GAME_RULES` (players, goal, play, scoring, end) is imported with `scripts/import-guides.mjs`. It's shown in every game's rules sheet under Goal / How to play / Scoring / Winning, followed by a short "At this table" list of what the app enforces.
- **Scoring.** Each game's default scoring is the guide's: Crazy Eights penalty points to 100 with the lowest winning, Gin 20/10 bonuses, Oh Hell 1 per trick plus 10, President 2/1/0 to 11, Old Maid letters M-A-I-D, Rummy penalty points with the lowest winning at 100, Whist to 7, Spades losing at −200, and so on. Liverpool and Shanghai score each round and the lowest total wins after the set rounds; Rummy 500 adds a signed hand score and the highest wins at the target. The Shanghai guide gives no card values, so House Rules uses 5 for 2–9, 10 for 10–K, 20 for aces and 50 for jokers; the scorekeeper could add those to its guide. Variants the guides mention are game options.
- **Game picker.** Search, section chips (Playing cards / Tiles / Board games), a Players filter (Any, 2–6), favourites pinned with ☆, and recently played games on top.
- **Two-step start.** "Step 1 of 2 · Pick a game", then "Step 2 of 2 · Who and how much", with a progress bar, as in the scorekeeper's flow.

## 2. Proposed for the scorekeeper

1. **Keep app instructions out of the rules text.** Many `GAME_RULES` sentences describe scorekeeper buttons, for example "Tap who went out", "switch +/− to −", "Adjust rules or name" and "On the phone, Save result…". House Rules strips them with a word filter, which sometimes cuts a sentence badly. Moving them into a separate field (for example `appSteps: [...]`) next to `play` and `scoring` would let both apps show identical rules text with no filtering.
2. **Same guide headings.** Show Goal / How to play / Scoring / Winning in that order in both apps.
3. **Same picker row.** Each row shows a two-letter game badge, the name, a one-line description, "2–4 players · 25 min", and a ☆ on the right. The badge color shows the section: green for cards, amber for tiles, blue for board games. The scorekeeper already has the badge and the star; adding the player range and minutes keeps the rows identical.
4. **Animation.** House Rules animates these moments. The scorekeeper can mirror the score-related ones:
   - New cards fly in from the deck, staggered by 45 ms.
   - A played card slides in from the player's seat (0.32 s).
   - The winner's name glows when they take a trick.
   - The "Your turn" pill bounces once.
   - New board pieces drop or pop in.
   - Winners get confetti on the result screen, and the winner's name pops.
   - In the real-time games, a new notice pops, words like "SLAP!" or "NERTZ!" flash big across the table, and a late tap shakes the middle piles.
   - Everything is switched off under `prefers-reduced-motion`.
   - Suggested for the scorekeeper: confetti and the name pop on its podium, and a bounce on the round total when a round is saved.
5. **One gesture vocabulary.** House Rules now uses these on the hand; any multi-select in the scorekeeper (for example picking who went out, or several winners) should feel the same:
   - Tap to select or deselect, and the item lifts with a short spring (0.2 s).
   - Swipe sideways across items to select several in one stroke.
   - Tap twice quickly to select a natural group (in House Rules, a card's set or run).
   - Hold for about a third of a second, then drag to reorder, with a gold insertion line.
   - A small ⇅ chip cycles sort orders, and the choice is remembered per game.
6. **Game ids.** Use one shared id per game across both apps. The scorekeeper's camelCase keys map one-to-one to House Rules ids, apart from Four in a Row.

7. **End-of-hand summary (added 2026-12-03, from first-time-player testing).** When a hand or round ends, House Rules stops on a "Hand over" card: one plain sentence with the sum ("Fitz knocked with 10 deadwood. Kelly was left with 14. Fitz scores 14 − 10 = 4."), each player's score as "old → new", the cards that decided it, and one big "Play the next hand" button. The scorekeeper's round-save screen could show the same "old → new" line per player and the same wording.
8. **Whose turn, at a glance.** A strip under the title lists players in turn order with the active one in gold ("Your turn" / "Playing"); a seat can show a short tag instead ("To flip", "Ready ✓"). Status lines may wrap to two lines rather than being cut off with "…". The scorekeeper's dealer/turn indicator could use the same strip.
9. **Player counts.** Swoop allows 2 players in House Rules (Fitz confirmed 2 is allowed); the scorekeeper's `PLAYER_RANGES` lists `swoop: [3, 8]` and should become `[2, 8]`.
10. **Dice section.** House Rules has a Dice section in the picker (`.cat-dice` badge) for traditional dice games (Pig, Farkle, Ship Captain and Crew, Liar's Dice). If the scorekeeper adds the same games, use the same ids.

11. **Icons as siblings.** House Rules' icon now mirrors the scorekeeper's: same rounded tile, same three-card fan and soft shadows, on green felt with a gold roof where the scorekeeper has its crown. If either icon changes, keep them a matching pair.
12. **App colors.** House Rules lets each player pick an accent and background tone (Gold, Ocean, Ruby, Emerald, Violet, Sunset), saved per player. If the scorekeeper adds themes beyond its Cloud and Charcoal modes, the same names keep the two apps feeling like one.

## 3. Open questions for Fitz

- **Look.** House Rules uses a dark card-table look (felt green, gold accents). The scorekeeper uses a light/dark blue look. To feel like one app they should share one palette and type. Not decided yet; mockups of both directions should come first, since Fitz likes to see renders.
- **In-person mode.** Eventually House Rules may gain a "keep score for an in-person game" mode, or the scorekeeper may gain online play. The game ids, guides and picker above are shared now so either direction stays open.
