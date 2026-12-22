# Keeping House Rules and Card Table Scorekeeper the same

The full history of this document lives in the House Rules repository (`docs/SYNC-SCOREKEEPER.md` there). This copy carries the entries from the Dec 10 sync on, in the same words.

## Dec 22: easier to find your way (app rules)

Both apps follow Dave's app rules now, with the same shapes: one menu with words, the next step first, one solid button on a screen with every other one tinted, an edge around each choice and a tick on the picked one, "Back" in words, nothing smaller than 14 px. House Rules keeps this in `public/places.css`, the scorekeeper in `places.css`; keep the two alike.

- **Scorekeeper's places**: Score (the round's boxes come first, the leader is one line, Standings, Rounds and Rules open from rows), Games (games still going, then the picker; finished games fold away), Dice and timer, Settings (everything that used to sit under the games list and under Standings).
- **Opening the app** lands on the scores of a game touched in the last 12 hours, otherwise on Games.
- **Favorites** are a worded button on the chosen game, as in House Rules' game sheet; tiles say "3 to 6 players" and how the game ends.
- **`jobs.json` and `scripts/walk-jobs.mjs`** carry out each job on phones and a computer, day and night. The Check workflow runs them.

## Dec 10 sync (2026-12-10)

The rule for this batch: if a family can play it at a real table with things they own (a deck or two, dice), the scorekeeper gets it. The scorekeeper side is on its branch `claude/project-thread-uv63xx`, built on its main at `8525c12` (the "Hold your cards" step). Raise `APP_VERSION` there with every change (now `2026-12-10-new-games-2`).

### Taken by the scorekeeper

**Thirteen card games**, all with regular cards, in Playing cards. Keys are the House Rules ids in camelCase. The rules words are House Rules' `guides-extra.json`, copied into `GAME_RULES`, plus a `needs` line and one or two app lines at the end of `scoring` (what to tap or type). Each has a picture explainer (`GAME_EXPLAINERS`), a worked example where the game has points, `like`, picker art and the same end choices and defaults as House Rules.

| Game | Key | Players | How the scorekeeper scores it | End choices (default first) |
| --- | --- | --- | --- | --- |
| Screw Your Neighbor | `screwYourNeighbor` | 3 to 6 | Lives: tap who lost, everyone tied for lowest loses one; out at none; last one in wins | 3 lives, 4, 2 (quick) |
| Ninety-Nine | `ninetyNine` | 2 to 6 | Lives: tap who was stuck; last one in wins | 3 lives, 5, 1 (one hand) |
| Go Boom | `goBoom` | 2 to 6 | Tap who went out, type the others' cards (ace 1, K Q J 10, rest their number); highest wins | to 50, 100, one hand |
| My Ship Sails | `myShipSails` | 4 to 6 | Tap the winner of each hand: 1 ship | 2 ships, 3, 5, 1 |
| Knockout Whist | `knockoutWhist` | 2 to 6 | Each round is one whole game; tap its winner; a tally with no finish line | End game when done |
| Nines | `nines` | 2 to 6 | Everyone types their hole total (may be below 0); lowest total wins | 2 holes (9, 5, 3) |
| Four of a Kind Race | `fourOfAKindRace` | 2 to 4 | Tap who finished first | one round, best of 3 |
| Briscola | `briscola` | 2 to 4 | Tap who took more than 60 in the deal; 60 each is a draw, save nothing | best of 3 deals, 1, best of 5 |
| Scopa | `scopa` | 2 to 4 | Each side types its points for the hand; a tie at the top plays another hand | to 11, 7, one hand |
| Palace | `palace` | 2 to 5 | Each round is one game: type 1 for the loser; fewest losses wins; no finish line | End game when done |
| Three Thirteen | `threeThirteen` | 2 to 6 | Everyone types their leftover cards; lowest total wins; the round title shows the hand size and wild card | 11 rounds, 6, 4 |
| Michigan | `michigan` | 3 to 6 | Played with counters on the table (50 each, pots on A♥ K♣ Q♦ J♠); type each stack once at the end; biggest wins | one entry |
| Call Break | `callBreak` | 4 | Everyone types their call as plus (made it, or one over; 8 or more made is 13) or minus (missed); highest total wins | 5 deals, 3, 10 |

- **Lives are new in the scorekeeper.** A letters game whose word is hearts (`lettersWord: "♥♥♥"`, `livesOf()`) counts lives: rows say "Lives: ♥♥♡", the goal line says "3 lives each", a player at none is Out, and a lost life floats as "−1 ♥". If everyone left loses their last life in the same round the game is a tie.
- **Simple mode** starts the quick choice where House Rules does (Nines 2 holes, Briscola one deal, Scopa one hand, Three Thirteen 4 rounds, Call Break 3 deals).
- **Two options, not two games.** Four-card Golf is scored hole by hole like six-card Golf, so `golf` keeps one entry: its note, rules and search words ("four card golf") carry the four-card values (aces 1, 2 to 10 their number, jacks and queens 10, kings 0, pairs don't cancel). Hand, Knee and Foot is the same for `handAndFoot`: its rules give the three piles and the book values (7s 5,000, 5s 3,000, wild cards 2,500), and "hand knee and foot" finds it.
- **Hold your cards** (`HAND_HOLD`): a sentence for the ten new games with a hand to sort (Ninety-Nine, Go Boom, My Ship Sails, Knockout Whist, Call Break, Briscola, Scopa, Palace, Three Thirteen, Michigan). Screw Your Neighbor (one card), Nines (a grid) and Four of a Kind Race (piles) have none. House Rules' Auto sort should put these hands in the same order: see the open questions.

**Eight solitaires** in Solo, tally only, like Klondike, FreeCell and Spider: `pyramid`, `tripeaks`, `golfSolitaire`, `clock`, `acesUp`, `yukon`, `fortyThieves`, `accordion`. One player, or a race with a deck each. Higher wins by cards cleared or sent home (first to finish adds 10), except Golf Solitaire (cards left) and Accordion (piles left), where lower wins. `scripts/scorekeeper-solo/build.mjs` now reads `export { a, b };` lists, so `public/solo-patience.js` and the helpers it takes from `solo-cards.js` build into `solo-puzzles.js`; `entry.js` lists the eight engines under their House Rules ids.

**Six action games** in Play on this phone and Arcade: Splash Cannons, Comet Scuffle, Rubber Ball Ruckus, Fizz Fight, Tread Turf, Cork Carnival, by the same two steps as Dec 9 (`build.mjs`, then `action-entries.mjs`). The scorekeeper has no effect table or draw loop of its own for these: `scripts/scorekeeper-chase/entry.js` runs House Rules' own files (`public/arena/chase.js`, `kit.js`, `shots.js`, `juice.js`, `sound.js`), so new effects, hearts and sounds arrive with a rebuild.
- Hold games (Splash Cannons, Fizz Fight): every seat's button charges while a thumb is down and shows the charge ring; `action-entries.mjs` writes `hold: true` and the how-to line says "Hold Lob to charge it, then let go."
- Auto games (Comet Scuffle, Cork Carnival): one more setup choice, "Press it yourself" or "Auto" (`auto: true`).
- Sound asks the scorekeeper's own switch (`window.FX.soundOn`, Display › Sound) before every sound; shake stops under Reduce motion. The 24 older chase games and Maze Hunters get the same sounds and shake from the rebuild.
- A team game that a team wins now reads "Ann & Cy win" on the result (it said "tie" for any two winners, also in the Dec 9 team games).

**Found by the sweep and fixed in the scorekeeper** (none has a House Rules counterpart): the "Biggest round" line keeps a minus sign (a −4 round showed as 4, in every game with minus scores); on a 320 px phone the Change game button sits under a long game name instead of breaking it letter by letter; and the lives float and team headline above.

### House Rules only, and why

- **The new animation library** (`public/motion.js`, off by default): it animates House Rules' own card table, dice and cookies. The scorekeeper has no card table to deal on; its guides draw still cards and its dice tool has its own roll. An option for later, not done now: the scorekeeper's `fx.js` is a hand-kept copy of House Rules' `public/fx.js` (same `sfx` sounds, `countUp`, `floater`, `celebrate`), and `motion.js` builds on `fx.js` (`reduceMotion`, `sfx`, `setSoundPack`, `CUP_SVG`), so the dice tumble could come over for the Dice table tool once `fx.js` there has `setSoundPack` and `CUP_SVG`.
- **Character blocks** and **treasure drops**: both belong to accounts, characters and cookies, which the scorekeeper does not have.
- **Trump choice, dog's life, pot sizes, dealing**: House Rules options that change play, not the score (Knockout Whist's dog's life, Michigan's one or two deals each). The scorekeeper's notes say what to do; it has no switch for them.

### Open questions

1. House Rules main now wants an Auto sort line for every hand game (`PROFILES` in `server/games/hand-auto-games.js`). The ten Hold your cards sentences above were written from each game's rules, before those lines exist. When the lines are added, check each sentence still says the same order, and change whichever is worse.
2. Michigan is scored once, at the end, from the counters on the table. A per-hand entry (pot cards won, cards left) would let the app hold the counters, but needs a new entry pattern. Wanted?
3. Knockout Whist and Palace have no finish line (a tally until End game). A "best of" choice would be easy to add if the family plays matches.
4. The solitaires are a tally only. All eight engines are already inside `solo-puzzles.js`; adding them to Play on this phone, as Number Place is, is a small step if wanted (Klondike, FreeCell and Spider are tally only too).

## Dec 10 sync, part 2 (wrap-up)

**14 action games** in Play on this phone and Arcade, by the usual two steps (`build.mjs`, then `action-entries.mjs`): Castle Clobber, Custard Karts, Tug Blasters, Cookie Convoy, Crystal Scoopers, Beam Buddies, Dust Bunny Blitz, Sleepwalker Siege, Conga Rescue, Cure Crew, Lantern Line, Tickle Titan, Clanker King, The Big Blorp. The bundle runs House Rules' own files, so enemies, bosses, hearts and House Rules' team chips (one score per side) come with the rebuild.
- **Co-op results.** `entry.js` now passes the crew record (`crew: [rounds won, rounds played, stars]`) to `onDone`. A co-op game reads "You all win!" when the crew won at least half its rounds (House Rules' `crewFinish` rule) and "So close!" otherwise, with "The crew won 2 of 3 rounds with 5 stars." Never a tie or one winner.

**Tien Len** (`tienLen`): 2 to 4 players, scored like House Rules: tap Won? for the first player out; one hand is a game, or play to 3 or 5 hands won. Rules use House Rules' guide words; it has a Hold your cards line, a picture guide and a tile.

**Oklahoma Gin** stays inside `ginRummy`, the way four-card Golf is inside `golf`: its note and rules say the first face-up card sets the knock limit and a spade doubles the hand (type the doubled points).

**House Rules only**: the other nine Dec 10 card games (Grumpy Goose, Picnic Pass, Sixth Sheep, Rain Check, Dozy Dragons, Pillow Peek, Tidy Ten, Golden Acorn, Pedal Rally) use House Rules' own decks, which a family does not own. New animations (now on by default in House Rules) animate its own card table, which the scorekeeper does not have.
