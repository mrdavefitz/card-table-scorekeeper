/* Seasons: the same house looks as House Rules (public/season.js there), so in-person play matches the
   app. Christmas mode, Halloween and the rest change the app color and send a few slow things falling
   past on the start screen (never while scoring; none with reduced motion). Auto follows the calendar.
   House Rules also renames its room money (cookies, ornaments, ...). The scorekeeper's Chips mode counts
   real poker chips on the table, so it keeps saying chips. Kept in step with House Rules: same ids,
   names, badges, colors and dates. */
(function () {
  const SEASONS = [
    { id: "classic", name: "Classic", badge: "🍪", money: "cookies", accent: null, deco: null },
    { id: "christmas", name: "Christmas", badge: "🎄", money: "ornaments", accent: "#e8574c", deco: "snow", from: [12, 1], to: [12, 31] },
    { id: "halloween", name: "Halloween", badge: "🎃", money: "candies", accent: "#f08a3c", deco: "bats", from: [10, 1], to: [10, 31] },
    { id: "thanksgiving", name: "Thanksgiving", badge: "🦃", money: "pies", accent: "#e0a040", deco: "leaves", from: [11, 1], to: [11, 30] },
    { id: "valentines", name: "Valentine's", badge: "💘", money: "hearts", accent: "#f0708a", deco: "hearts", from: [2, 1], to: [2, 14] },
    { id: "spring", name: "Spring", badge: "🐣", money: "eggs", accent: "#a98be0", deco: "petals", from: [3, 20], to: [4, 30] },
    { id: "summer", name: "Summer", badge: "🏖️", money: "seashells", accent: "#3fb8c8", deco: "bubbles", from: [6, 15], to: [8, 31] }
  ];
  const FALL = { snow: ["❄︎", "❅︎", "❆︎"], bats: ["🦇", "🕸", "🍬"], leaves: ["🍂", "🍁", "🍂"], hearts: ["💗", "💕", "♥"], petals: ["🌸", "🌷", "🐣"], bubbles: ["🫧", "🐚", "✦"] };
  function byId(id) { return SEASONS.find(function (s) { return s.id === id; }) || SEASONS[0]; }
  /** The season a setting means today: Auto follows the calendar (Classic between seasons). */
  function seasonFor(setting, date) {
    if (setting && setting !== "auto") return byId(setting);
    if (setting !== "auto") return SEASONS[0];
    const d = date || new Date();
    const now = (d.getMonth() + 1) * 100 + d.getDate();
    return SEASONS.find(function (s) { return s.from && now >= s.from[0] * 100 + s.from[1] && now <= s.to[0] * 100 + s.to[1]; }) || SEASONS[0];
  }
  /** Paint the season: data-season on <html> (colors in CSS) and the falling layer. */
  function apply(setting) {
    const s = seasonFor(setting);
    const root = document.documentElement;
    if (s.id === "classic") root.removeAttribute("data-season"); else root.setAttribute("data-season", s.id);
    let layer = document.getElementById("season-fx");
    if (!s.deco) { if (layer) layer.remove(); return s; }
    if (layer && layer.dataset.deco === s.deco) return s;
    if (layer) layer.remove();
    layer = document.createElement("div");
    layer.id = "season-fx"; layer.dataset.deco = s.deco; layer.setAttribute("aria-hidden", "true");
    const pics = FALL[s.deco] || FALL.snow;
    let html = "";
    for (let i = 0; i < 14; i += 1) {
      html += '<i style="--x:' + (((i + 0.5) / 14) * 100 + (Math.random() * 4 - 2)) + "vw; --d:" + (9 + Math.random() * 8).toFixed(1) + "s; --w:" + (-Math.random() * 16).toFixed(1) + "s; --z:" + (12 + Math.round(Math.random() * 10)) + 'px">' + pics[i % pics.length] + "</i>";
    }
    layer.innerHTML = html;
    document.body.appendChild(layer);
    return s;
  }
  globalThis.Seasons = { SEASONS: SEASONS, byId: byId, seasonFor: seasonFor, apply: apply };
})();
