// One lit primary per screen (Dave's lit primary button standard, 2026-12-03).
// Only the screen's main action keeps the light layers; any other primary-coloured button on the same
// screen is drawn flat ("flatp"), so the eye lands on one thing. The topmost layer is the screen: an open
// sheet or dialog wins over the page under it. Same file runs in the scorekeeper (kept in sync).
//
// Which one stays lit: a button marked .lit or data-primary, else the biggest one, else the last one
// (the commit button usually sits at the bottom).
(function () {
  const PRIMARY = '.btn.gold, button.primary, .table-tool-button-primary, .mini-game-button-primary';
  const LAYERS = '#sheet .sheet, [role="dialog"]:not([hidden]), dialog[open], .modal:not([hidden])';
  function visible(el) {
    if (!el.isConnected) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    if (r.right <= 0 || r.left >= innerWidth) return false; // off to the side, e.g. another swipe panel
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none';
  }
  function topLayer() {
    const open = [...document.querySelectorAll(LAYERS)].filter((l) => { const r = l.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
    return open.length ? open[open.length - 1] : (document.getElementById('app') || document.body);
  }
  function pick(list) {
    const marked = list.find((b) => b.classList.contains('lit') || b.hasAttribute('data-primary'));
    if (marked) return marked;
    let best = null, area = -1;
    for (const b of list) { const r = b.getBoundingClientRect(); const a = Math.round(r.width * r.height / 100); if (a >= area) { area = a; best = b; } }
    return best;
  }
  function apply() {
    queued = false;
    const layer = topLayer();
    const all = [...document.querySelectorAll(PRIMARY)];
    const here = all.filter((b) => layer.contains(b) && visible(b));
    const lit = here.length ? pick(here) : null;
    for (const b of all) {
      const flat = layer.contains(b) && b !== lit && here.includes(b);
      if (b.classList.contains('flatp') !== flat) b.classList.toggle('flatp', flat);
    }
  }
  let queued = false;
  function queue() { if (!queued) { queued = true; requestAnimationFrame(apply); } }
  const mo = new MutationObserver(queue);
  function start() {
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open', 'disabled'] });
    addEventListener('resize', queue);
    addEventListener('scroll', queue, { capture: true, passive: true }); // a swipe panel sliding into view
    queue();
  }
  if (document.body) start(); else addEventListener('DOMContentLoaded', start);
  globalThis.OnePrimary = { refresh: queue };
})();
