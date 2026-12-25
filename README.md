# Card Table Scorekeeper

A free scorekeeper for card, dice and table games, for 1 to 8 players. Open it once in a phone or tablet browser, add it to your home screen, and it works like an app, offline too.

**Open the app:** https://mrdavefitz.github.io/card-table-scorekeeper/

## Install it on your phone or tablet

- **iPhone / iPad:** open the link in Safari, tap the Share button, then **Add to Home Screen**.
- **Android:** open the link in Chrome, tap the ⋮ menu, then **Install app** (or **Add to Home screen**).

## What it does

- Well over 100 built-in games with their usual scoring and a how-to-play guide for each, plus a custom game for anything else.
- Search, favorites (tap ☆ to pin a game to the top) and recent games.
- Players at any point: name, add and remove them while setting up, or tap **Players** in a game that is going. Someone who joins part way starts fresh, level with last place, or on any score. Someone removed can be put back with their points.
- Score entry where everyone needs a score before the next round, any score from any round changed by tapping it (the numbered rounds above the boxes, or the Rounds table), standings with one tick per round, and a trend chart.
- A check that each Hearts hand adds up to 26 (shooting the moon counts too).
- Easier to play, per device: bigger text, high contrast, and a read-to-me speaker on every rules step. The rules always say the game length you picked (Farkle to 3,000 says 3,000).
- A podium on the winner screen (3rd, 2nd, then 1st) and a Best of 3 tally when you rematch.
- Light, Dark and Auto themes and six app colors, the same as House Rules. Scores are saved on the device; nothing is sent anywhere.
- Soft game sounds (on by default, Settings › Sound to mute this device), a versus splash when a game starts, callouts for Farkle rolls in the dice tool and for Gin, Blackjack and bust hands, and a gold ring on whoever's turn it is in the pass-the-phone games, all matching House Rules. A Display setting changed from its default shows amber with a Reset.

## Look

The app follows the family dashboard standard, shared with House Rules (see `docs/SYNC-SCOREKEEPER.md` in that repository): flat neutral grounds, Inter with a mono face for numbers, the app color only on the main button and the selected rail item, pastel seat colors, one menu with words (Score, Games, Dice and timer, Settings) along the bottom on phones and down the left on laptops, with its styles in `places.css`. Game pieces in the guides keep their faces and a hairline shadow.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app: styles, screens and scoring logic, with comments throughout |
| `fx.js` | Game feel shared with House Rules (`public/fx.js` there): scores count up with a floating +N, the winner screen's confetti, the gold stroke through a winning line (motion off under Reduce motion), and the same short Web Audio sounds (`sfx`) and event stamps (`callout`: "Three 5s!", "Gin!", "Bust!"). Sound is on and soft by default, starts on the first tap, is muted while the app is hidden, stays on under Reduce motion, and can be switched off per device under Settings › Sound |
| `fleet-fx.js` | Hidden Fleet's battle effects, the same file as House Rules' `public/fleet-fx.js` (copy it word for word): the sonar sweep while you hide your boats (drag them into place), "Battle stations!", shells that arc in with a whistle, splashes, fireballs and sinking boats, the ending. Its sounds are in `fx.js`; still under Reduce motion |
| `sw.js` | Offline support. Raise `APP_VERSION` when releasing changes |
| `manifest.webmanifest` | Name, icons and colors used when the app is installed |
| `fonts/` | Inter (300 to 800) and Space Grotesk (SIL Open Font License) |
| `icons/` | Home screen and browser icons |
| `docs/SYNC-FROM-HOUSE-RULES.md` | What each sync with House Rules brought over, where it lives here, and what was left out and why. Update it together with `docs/SYNC-SCOREKEEPER.md` in House Rules |
| `scripts/spelling.mjs` | Spelling check for every string people see: American spelling (color, gray, favorite), common typos, doubled words, "1 points". Run `node scripts/spelling.mjs` before a release; the same file runs in House Rules' tests |
