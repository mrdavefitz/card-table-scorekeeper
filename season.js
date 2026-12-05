/* Seasons: the same house looks as House Rules (public/season.js there), so in-person play matches the
   app. Christmas mode, Halloween and the rest change the app color and send a few slow things falling
   past on the start screen (never while scoring; none with reduced motion). Auto follows the calendar.
   House Rules' room money is cookies in every season (one currency, Dave Dec 5): a season changes colors
   and decorations only. The scorekeeper's Chips mode counts real poker chips on the table, so it keeps
   saying chips. Kept in step with House Rules: same ids,
   names, badges, colors and dates. */
(function () {
  const SEASONS = [
    { id: "classic", decor: [], name: "Classic", badge: "🍪", money: "cookies", accent: null, deco: null },
    { id: "christmas", decor: ["🎄", "⛄", "🎁", "🦌"], name: "Christmas", badge: "🎄", money: "cookies", accent: "#e8574c", deco: "snow", from: [12, 1], to: [12, 31] },
    { id: "halloween", decor: ["🎃", "👻", "🕸️", "🦉"], name: "Halloween", badge: "🎃", money: "cookies", accent: "#f08a3c", deco: "bats", from: [10, 1], to: [10, 31] },
    { id: "thanksgiving", decor: ["🦃", "🌽", "🍁", "🥧"], name: "Thanksgiving", badge: "🦃", money: "cookies", accent: "#e0a040", deco: "leaves", from: [11, 1], to: [11, 30] },
    { id: "valentines", decor: ["💝", "🌹", "💌", "🧸"], name: "Valentine's", badge: "💘", money: "cookies", accent: "#f0708a", deco: "hearts", from: [2, 1], to: [2, 14] },
    { id: "spring", decor: ["🐰", "🌷", "🐣", "🧺"], name: "Spring", badge: "🐣", money: "cookies", accent: "#a98be0", deco: "petals", from: [3, 20], to: [4, 30] },
    { id: "summer", decor: ["🌴", "🦀", "🍉", "🏖️"], name: "Summer", badge: "🏖️", money: "cookies", accent: "#3fb8c8", deco: "bubbles", from: [6, 15], to: [8, 31] }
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
  // Decorations, the same as House Rules: an emoji drawn into a small SVG, and Christmas lights along the top.
  function decorURL(emoji, opacity) {
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><text x="24" y="26" font-size="38" text-anchor="middle" dominant-baseline="middle" opacity="' + (opacity || 1) + '">' + emoji + "</text></svg>") + '")';
  }
  const LIGHTS = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 16"><path d="M0 3Q20 11 40 3T80 3" fill="none" stroke="#3a5a40" stroke-width="1.4"/><ellipse cx="9" cy="8.6" rx="2.6" ry="3.6" fill="#e8574c"/><ellipse cx="24" cy="10.4" rx="2.6" ry="3.6" fill="#f2cf6b"/><ellipse cx="40" cy="7" rx="2.6" ry="3.6" fill="#4fb07a"/><ellipse cx="56" cy="10.4" rx="2.6" ry="3.6" fill="#5ab0ff"/><ellipse cx="71" cy="8.6" rx="2.6" ry="3.6" fill="#f0708a"/></svg>';
  function garlandURL(s) {
    if (s.id === "christmas") return 'url("data:image/svg+xml,' + encodeURIComponent(LIGHTS) + '")';
    if (!s.decor.length) return "none";
    const row = s.decor.map(function (e, i) { return '<text x="' + (10 + i * 20) + '" y="9" font-size="11" text-anchor="middle" dominant-baseline="middle" opacity=".8">' + e + "</text>"; }).join("");
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 16">' + row + "</svg>") + '")';
  }
  /** Paint the season: data-season on <html> (colors in CSS) and the falling layer. */
  function apply(setting) {
    const s = seasonFor(setting);
    const root = document.documentElement;
    if (s.id === "classic") root.removeAttribute("data-season"); else root.setAttribute("data-season", s.id);
    for (let i = 0; i < 4; i += 1) root.style.setProperty("--decor-" + (i + 1), s.decor[i] ? decorURL(s.decor[i], i < 2 ? 0.9 : 0.45) : "none");
    root.style.setProperty("--garland", garlandURL(s));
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
