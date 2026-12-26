# Keeping the scorekeeper in sync with House Rules

Dave's standing rule: **House Rules** (github.com/mrdavefitz/house-rules, for playing remotely) and **Card Table Scorekeeper** (this repo, for keeping score in person) stay in sync on shared functions and interfaces, so play feels the same digitally or in person. Neither app is the source of truth; the better solution wins.

The full record of what each app took from the other lives in House Rules' `docs/SYNC-SCOREKEEPER.md`. This file is the scorekeeper's side of it: what came over in each sync, where it lives here, and what was left out on purpose. Update both files together.

Rules that hold for every sync:

- The scorekeeper holds only real games the family owns (Dave, Dec 7). Digital-only House Rules games are not added.
- The shared look is the family dashboard standard (flat cards, magenta `--attn` for attention, 44 px touch targets, amber with Reset for a changed setting). See section 2a of `docs/SYNC-SCOREKEEPER.md` in House Rules.
- Raise `APP_VERSION` in `sw.js` with every release, and run `node scripts/spelling.mjs`.

## Dec 26: painted card pictures, scorekeeper only

Every special card now has a lit 3D picture in a gold frame instead of a flat drawing (Dave: "detailed, professional, not flat microsoft excel looking"). He asked for this in the scorekeeper only, so House Rules' cards stay as they are; don't sync it back. Pictures live in `card-art/`, saved on the phone the first time a game is opened, with the old drawing as the stand-in when a picture can't load. How to add one: `scripts/card-art/README.md`.

## Dec 25: card lookups for sixteen regular-deck games

Hearts, Spades, Euchre, 500, Canasta, Hand and Foot, Crazy Eights, President, Palace, Ninety-Nine, Trash, Cribbage, Golf, Blackjack, Egyptian Ratscrew and Old Maid. Special bids and piles that need the same kind of answer (nil, a frozen pile, a book) are in the list too. Where groups play differently, the entry says to agree first. The rest followed the same day: Gin Rummy, Rummy 500, Rummy, Shanghai and Liverpool Rummy, Three Thirteen, Tonk, Yaniv, Thirty-One, Pinochle, Pitch, Big Two, Tien Len, Nertz, Kings Corner, Bid Whist, Casino, Scopa, Briscola, Call Break, Screw Your Neighbor, Spite and Malice, Michigan, Slapjack, Oh Hell, Nines, Go Boom, Quiddler, Rummikub, Catan, Ticket to Ride and Splendor. A new card game needs its own entry.

## Dec 25: card lookups for twelve more games

`GAME_CARD_LOOKUP` adds Rook, Rage, Cabo, Five Crowns, Skyjo, Play Nine, Lost Cities, No Thanks! (with the newest edition's green and pink cards), 6 nimmt! (with the 25-year and 30th anniversary cards), Dutch Blitz, Swoop and Elimino. Racko has no special cards. Elimino's X card is not explained on the publisher's site, so its entry points to the sheet in the box. Still to do: the regular-deck games with special cards.

## Dec 24: card lookups for ten more games

Dave: "all game circumstances need to be detailed for each card in every game." `GAME_CARD_LOOKUP` now covers Uno, Phase 10, Skip-Bo, Love Letter, Skull King, Wizard, Cover Your Assets, Sleeping Queens, Sushi Go! and Mille Bornes as well as both Flip 7 games. Sources are named above the table in `index.html`; where a rulebook is silent the answer says so. Card pictures are our own drawings (`CARD_ART_ICONS`). Still to do: the other boxed card games and the regular-deck games with special cards.

## Dec 24: one big board, and a Bust button

Dave: "I want the game score interface to fit without scrolling and to have the leaderboard and round at the top while playing. Imagine the phone sits open while we all play." He picked one board where the leaderboard is where scores go in. Then: "if you can bust in a game, I want a bust button."

- **The board** (`renderEntryCard`, end of `places.css`): the round is the title, and every player is one row in order of who is ahead, with their color filling toward the finish. Rows share the height that is left, and `fitBoard()` puts the total beside the name or under it. Nothing scrolls with up to 8 players on a small phone, a phone upright or sideways, a tablet or a computer.
- **Number pad** on touch screens (`renderScorePad`) in place of the phone's keyboard, which hid half the board. A computer keyboard still types in the boxes.
- **More** on phones holds the rounds, standings, rules and how to score. On a computer that list sits under the board.
- **Bust** on every row (`BUST_WORDS`): Flip 7, Flip 7 With a Vengeance, Flip Streak, Darts 301 and 501 score 0; Farkle says Farkle. In Blackjack it marks the bust and sets the box to minus for the bet. A new game where you can bust needs a line there.
- `jobs.json` has a job for it: a bust in one tap with all eight players in view. Changing an old round and reading the rules each go through More on a phone now, so their tap limits went up.
- House Rules deals and scores its own games, so it has no score entry screen to match.

## Dec 22: easier to find your way (app rules)

Both apps follow Dave's app rules now, with the same shapes: one menu with words, the next step first, one solid button on a screen with every other one tinted, an edge around each choice and a tick on the picked one, "Back" in words, nothing smaller than 14 px. House Rules keeps this in `public/places.css`, the scorekeeper in `places.css`; keep the two alike.

- **Scorekeeper's places**: Score (the round's boxes come first, the leader is one line, Standings, Rounds and Rules open from rows), Games (games still going, then the picker; finished games fold away), Dice and timer, Settings (everything that used to sit under the games list and under Standings).
- **Opening the app** lands on the scores of a game touched in the last 12 hours, otherwise on Games.
- **Favorites** are a worded button on the chosen game, as in House Rules' game sheet; tiles say "3 to 6 players" and how the game ends.
- **`jobs.json` and `scripts/walk-jobs.mjs`** carry out each job on phones and a computer, day and night. The Check workflow runs them.

## Dec 10 tune-up (House Rules PR 387 → scorekeeper PR 73)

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

## Dec 10 round 2 and 3 (House Rules PRs 392–395 and 398)

Taken:

- **Lengths say how long.** Gin Rummy's chips read "50 points (about 15 min)" and "100 points (about 30 min)" (House Rules' stopwatch); Briscola's read "One deal (about 5 min)", "Best of 3 deals (about 12 min)" and "Best of 5 deals (about 20 min)". The scorekeeper shows no minutes line elsewhere, so the chips carry it, as Backgammon's "1 game (about 15 min)" already did.
- **War tiebreak.** A tie on cards when time runs out plays tiebreak battles until someone is ahead: in the rules guide (Good to know and Scoring), the game note and the round hint.
- **Match scores read like a score.** A game counted in wins, deals, games, rounds, hands or matches says "Pip won 2–0" on the winner screen (it said "Pip won with 2 deals · Bo 0"). `MATCH_TALLY_UNITS` and `finalScoreLine()` in index.html.
- **No Best of 3 on a match.** When the chosen end is already a match (Briscola's "Best of 3 deals", Four of a Kind Race's "Best of 3"), the winner screen offers a plain "↻ Rematch" and the rematch carries no tally. `isSelfMatch()` in index.html, the same test as House Rules' `selfMatch()` (a "Best of N" or "First to N wins" choice label).
- **High contrast: empty goal tracks.** High contrast darkened `--divider`, the goal bar's track, so an empty track read as full. Under High contrast the track is the card color with a thin edge.
- **Bumper Blobs** (`maze-chase.js`): the House Rules round 2 version, a 5 by 8 blue floe on deep water, blobs drawn and bumping at 1.6 times a person's size, and bonk, zip and splash juice. Only this module was swapped in: a full rebuild with `scripts/scorekeeper-chase/build.mjs` would also bundle 17 new House Rules arena games the scorekeeper doesn't list.

Not taken, with the reason:

- **Team games drop the seat place ("Tied 3rd")**: the scorekeeper's team games add each team as one player, so places are already team places.
- **High contrast light `--panel-2` and light quiet text on the felt**: the scorekeeper's High contrast light already uses a light muted surface (`#dcdcd5`) and has no dark felt in the light theme.
- **Control, Family Quest, the rating row, cookies, the poop hat, Practice shelves, gentle bots, Backgammon and Word Board layouts, Chess, Memory, Go Fish books**: House Rules only (accounts, bots, server, or games the scorekeeper doesn't play on the phone).
- **`arcade-games.js`**: no `public/arcade/` file changed in these PRs.

## Dec 10 round 4 (House Rules PR 399)

Taken:

- **Lengths name the target first, then the time.** House Rules' lines read "to 40 points · about 8 min". The scorekeeper's length chips now read the same way: Gin Rummy "50 points · about 15 min", Briscola "One deal · about 5 min" and "Best of 3 deals · about 12 min", Backgammon "1 game · about 15 min" (they said "50 points (about 15 min)"). The chip's heading ("Play to", "Game ends at") already says "to", so the chip doesn't repeat it.
- **Spades timed.** House Rules re-measured the quick game to 200 at 13 min (it said about 10); 300 is about 20 and 500 about 33. Spades' chips read "200 points · about 13 min", "300 points · about 20 min" and "500 points · about 33 min" (they said "(quick)" and "(shorter)").

Not taken, with the reason:

- **Briscola's "You won the deal by 108!"**: the scorekeeper records a Briscola deal as a tap on its winner, not its points, and tap-only games get no hand stamp, so there is no margin to show.
- **Call Break's shorter turn line** (no "· you called 3, have 0"): the scorekeeper has no turn line.
- **Option wording ("Jumps: your choice")**: House Rules' invites and challenge summaries showed bare choice values. The scorekeeper shows a choice only as a chip under its option's name, and has no invites.
- **"Your team won 246–71"**: the scorekeeper has no "you"; its team games add each team as one player, and the winner line already reads like a score, "Blue team won 246–71" (a minus sign keeps "to").
- **Tiles' "to 40" under the minutes, the challenge sheet and invite times, Spades' hand-over before the bid panel and "bid 3 · took 2" rows, Play again's bot level, Best of 3 in History, the empty pip row, the Changes words, Control, game time and shelves**: House Rules only (tiles, invites, bots, accounts, server).

## Custom tables and decks (Dec 10)
House Rules added a table maker and a deck maker (Looks), and a game shows its starter's table and deck to everyone.
The scorekeeper has no accounts and plays with real cards, so it takes the shared part: Settings › Table, the same
table colors and patterns, which paint the who-goes-first felt (amber with a Reset when changed). `table-looks.js` here
is generated from House Rules' `public/table-looks.js` by its `scripts/sync-table-looks.mjs`: don't edit it here.
Dec 10: House Rules added the Warlord admin skin and its admin-only table look. The scorekeeper has no characters or
accounts, so nothing to mirror. The regenerated `table-looks.js` carries it, but Settings › Table still lists only the
public patterns.

## Player profiles (Dec 12)
Dave: "Allow other players to see each other's profile ... their icon and their avatar and game stats." Tapping any
person opens one profile card in both apps, same order: picture, name, four numbers (Played, Won, Win rate, Best run),
a "On a run" pill when 2+ wins in a row, then "Plays most" (top 3 games, won X of Y). A tie is not a win.
House Rules: profile.open (server/shop.js profile()) adds the skin worn and the look-alike side by side, level, ladder
tier, border, "You and them" head to head, and the room numbers. Played/Won count games with people; bots and solo
show as "N games in all". A grown-up game never shows its name to a kid who can't play it. Desktop: two columns, no scroll.
Scorekeeper: tap a name on the play-screen leaderboard or a game's leaderboard. No accounts or pictures, so the
picture is the player's color with their initial, and the numbers come from finished games kept on that phone, matched
by name.

## Game debrief (Dec 24)
Dave: "pop up a debrief at the end of the game, even if they decide to quit ... report bugs, request changes, and give a
rating out of 5 stars ... half stars. And make them explain why. They can skip it, but recommend that they don't."
Same sheet in both apps: stars in halves, a required why, Something broke, Change something, Skip. Here it comes after the
winner screen, after deleting an unfinished game played in the last 6 hours, and after leaving a "Play on this phone" game
part way; once per game. Answers stay on the phone, so the thank-you offers Send to Dave (the phone's share sheet, or copy).
No accounts here, so House Rules' switch per person (Robbie is off there) has no match; Settings › Game debrief is per phone.

## Talk to type (Dec 24)
Dave: "the kids need to have the voice to text option because some kids are really bad at typing ... bad at spelling, and some
kids are just too lazy to add any detail." One file, `voice-type.js`, word for word the same in both apps: a mic on every box
people write in. Change it in one, copy it to the other.
House Rules: the debrief's why, Something broke and Change something, Tell Dave, the kind deed, room chat, Secret Face's own
question, family questions and answers, nicknames, room, table, deck and tournament names, gift and prize notes, game searches.
Scorekeeper: the debrief's three boxes, Tell Dave, the game search and the game's name.
No mic on purpose: PINs, keys, sign-in names (exact spelling) and word-game answers (saying the secret word gives it away).
Android, Chrome and Edge listen in the app. iPhone and iPad open the keyboard and point at its own mic: WebKit bugs 225298 (no
recognition in Home Screen apps) and 321436 (deaf after the first go on iOS 27).
Checks: `scripts/playtest/talk-check.mjs` here in House Rules, `scripts/talk-check.mjs` in the scorekeeper (in its CI).

## Players and scores you can change (Dec 24)
Dave: "I need to be able to edit delete and add a player to any game new and in progress as well as edit the score for
each round." Scorekeeper only: House Rules deals the cards and keeps the score itself, so its seats and rounds are not
typed by anyone.

## Flip 7 With a Vengeance (Dec 24)
Dave: "we just got flip 7 with a vengeance, will the app score it properly. If not add it!" Scorekeeper only: a real boxed game
the family owns (`flip7Vengeance`), scored from The Op's rulebook. House Rules keeps its own Flip Streak, with no change.

## Look up a card (Dec 24)
Dave: "When building card games like this, we need details on each fancy card for simple lookup and it needs to be clear and
complete." `GAME_CARD_LOOKUP` in `index.html` lists every special card of a game; a game in it shows "Look up a card" under
scoring and the same list as "Cards to know" in its rules. Any new boxed card game with special cards needs an entry.
Filled in: Flip 7 With a Vengeance, Flip 7.
Same night, Dave: "all game circumstances need to be detailed for each card in every game" and "vivid": each card now answers every
situation (dealt at the start, in a Flip Four, on someone who stayed...) with a bold drawn picture and a worked example. Flip 7 and
Flip 7 With a Vengeance play another round when tied at the top past 200 (The Op's Flip 7 FAQ).
