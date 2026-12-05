# Card Table Scorekeeper

A free scorekeeper for card, dice and table games, for 1 to 8 players. Open it once in a phone or tablet browser, add it to your home screen, and it works like an app, offline too.

**Open the app:** https://mrdavefitz.github.io/card-table-scorekeeper/

## Install it on your phone or tablet

- **iPhone / iPad:** open the link in Safari, tap the Share button, then **Add to Home Screen**.
- **Android:** open the link in Chrome, tap the ⋮ menu, then **Install app** (or **Add to Home screen**).

## What it does

- 40 built-in games with their usual scoring and a how-to-play guide for each, plus a custom game for anything else.
- Search, favorites (tap ☆ to pin a game to the top) and recent games.
- Score entry where everyone needs a score before the next round, rounds you can fix later, standings with one tick per round, and a trend chart.
- A check that each Hearts hand adds up to 26 (shooting the moon counts too).
- Light, Dark and Auto themes and six app colours, the same as House Rules. Scores are saved on the device; nothing is sent anywhere.

## Look

The app follows the family dashboard standard, shared with House Rules (see `docs/SYNC-SCOREKEEPER.md` in that repository): flat neutral grounds, Inter with a mono face for numbers, the app colour only on the main button and the selected rail item, pastel seat colours, a left icon rail on laptops and drill-down rows on phones. Game pieces in the guides keep their faces and a hairline shadow.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app: styles, screens and scoring logic, with comments throughout |
| `fx.js` | Game-feel motion shared with House Rules (`public/fx.js` there): scores count up with a floating +N, the winner screen's confetti, the gold stroke through a winning line. Off under Reduce motion |
| `sw.js` | Offline support. Raise `APP_VERSION` when releasing changes |
| `manifest.webmanifest` | Name, icons and colors used when the app is installed |
| `fonts/` | Inter (300 to 800) and Space Grotesk (SIL Open Font License) |
| `icons/` | Home screen and browser icons |
