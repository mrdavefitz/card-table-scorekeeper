/*
  Solo puzzles for the scorekeeper's "Play on this phone": GENERATED from House Rules
  (public/solo-*.js and the Solo section of public/styles.css) by
  house-rules/scripts/scorekeeper-solo/build.mjs. Edit those, then rebuild.
*/
(function () {
'use strict';
if (!document.getElementById('sk-solo-css')) { const st = document.createElement('style'); st.id = 'sk-solo-css'; st.textContent = ".sk-solo{--felt:#1f5a40;--felt-ink:#f4f4f1;--felt-muted:#cfe3d6;--panel:#1c1d1f;--panel-2:#26272a;--text:#ecedee;--muted:#9b9ea4;--line:#2a2b2e;--ok:#86c9bb;--caution:#f0a15b;--fault:#e8735f;--gold:#e9b949;--on-accent:#17181a;--mono:ui-monospace,\"SF Mono\",Menlo,Consolas,monospace;--ease:cubic-bezier(0.23,1,0.32,1);--seat-1:#9dbbe8;--seat-2:#f2cf6b;--seat-3:#86c9bb;--seat-4:#bfb0e3;--seat-6:#b5cf9a;background:var(--felt);display:flex;flex:1;min-height:max(520px,min(78vh,640px));border-radius:16px;overflow:hidden;font-family:-apple-system,\"Segoe UI\",Inter,Roboto,sans-serif}\n.sk-solo .mono{font-family:var(--mono)}.sk-solo .btn{border:0;border-radius:12px;min-height:44px;padding:8px 16px;font:600 15px/1 inherit;background:var(--gold);color:var(--on-accent)}.sk-solo .btn.ghost{background:var(--panel-2);color:var(--text)}\n@media (prefers-reduced-motion: reduce){.sk-solo *,.sk-solo *::before,.sk-solo *::after{animation:none!important;transition:none!important}}\n/* ---------------------------------------------------------------- Solo puzzles (public/solo-view.js) */\n.felt-area.solofelt { display: flex; }\n.solohost { flex: 1; display: flex; min-width: 0; min-height: 0; }\n.solo { position: relative; flex: 1; display: flex; flex-direction: column; min-width: 0; min-height: 0; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; }\n.solo-top { display: flex; align-items: center; gap: 16px; padding: 8px 16px; color: var(--felt-ink); min-height: 56px; }\n.solo-top .me { display: flex; flex-direction: column; flex: 0 1 auto; min-width: 0; }\n.solo-clock { font-size: 28px; font-weight: 300; letter-spacing: -0.5px; line-height: 1; font-variant-numeric: tabular-nums; }\n.solo-clock.low { color: var(--caution); }\n.solo-top .solo-big { font-size: 22px; font-weight: 600; line-height: 28px; white-space: nowrap; }\n.solo-clock.calm { font-size: 12px; font-weight: 400; letter-spacing: 0; line-height: 16px; }\n.solo-top .prog { font-size: 12px; color: var(--felt-muted); margin-top: 4px; overflow-wrap: anywhere; }\n.solo-top .pen { color: var(--caution); margin-left: 4px; }\n.solo-race { flex: 1; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; min-width: 0; }\n.solo-race .rc { display: grid; grid-template-columns: 28px auto; grid-template-rows: auto 4px; column-gap: 8px; row-gap: 4px; align-items: center; flex: none; padding: 4px 8px; border-radius: 12px; background: #0000002e; }\n.solo-race .av { grid-row: 1 / 3; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: var(--seat-1); color: #17181a; font-weight: 700; font-size: 13px; }\n.solo-race .rc:nth-child(2) .av { background: var(--seat-2); } .solo-race .rc:nth-child(3) .av { background: var(--seat-3); } .solo-race .rc:nth-child(4) .av { background: var(--seat-4); }\n.solo-race .rt { display: flex; flex-direction: column; font-size: 12px; line-height: 1.2; max-width: 120px; }\n.solo-race .rt b { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.solo-race .rt i { font-style: normal; color: var(--felt-muted); font-size: 11px; white-space: nowrap; }\n.solo-race .bar { height: 4px; border-radius: 2px; background: #ffffff26; overflow: hidden; }\n.solo-race .bar span { display: block; height: 100%; background: var(--ok); border-radius: 2px; transition: width .4s var(--ease); }\n.solo-race .rc.won .av { box-shadow: 0 0 0 2px var(--ok); }\n@media (max-width: 600px) { .solo-race .rt b { display: none; } .solo-race .rc { grid-template-columns: 28px auto; padding: 4px; } .solo-race .bar { width: 48px; } }\n.solo-stop { flex: none; border: 0; border-radius: 12px; min-height: 44px; padding: 0 16px; background: #00000033; color: var(--felt-ink); font: inherit; font-size: 13px; }\n.solo-stop.armed { background: var(--attn, #e255b4); color: #fff; }\n.solo-board { position: relative; flex: 1; min-height: 0; overflow: hidden; touch-action: none; }\n/* Round 17 (Grandma, Klondike time-out): the cards (z-index 100+) painted over the app's result and took its clicks,\n   so Play again and Spin couldn't be pressed. The puzzle keeps its own stack, and hides under the result unless peeking. */\n.solo { isolation: isolate; }\n.screen.table.ended:not(.peeking) .solohost { visibility: hidden; pointer-events: none; }\n.solo-tools { display: flex; align-items: center; justify-content: center; gap: 16px; padding: 8px 16px; min-height: 0; color: var(--felt-ink); }\n.solo-tools:empty { padding: 0; }\n.solo-tools .cnt { font-size: 13px; color: var(--felt-muted); }\n.solo-over { position: absolute; inset: 0; display: grid; place-items: center; background: #0000004d; z-index: 1000; padding: 16px; }\n.solo-over[hidden] { display: none; }\n.solo-over .card-ov { background: var(--panel); color: var(--text); border-radius: 16px; padding: 32px; text-align: center; min-width: 240px; max-width: 360px; }\n.solo-over .card-ov.small { padding: 24px; }\n.solo-over .gi { font-size: 48px; line-height: 1; margin-bottom: 16px; }\n.solo-over .t { font-size: 22px; font-weight: 500; }\n.solo-over .won .t { color: var(--ok); }\n.solo-over .s { color: var(--muted); font-size: 14px; margin-top: 8px; }\n.solo-over .count { font-size: 84px; font-weight: 300; letter-spacing: -2px; line-height: 1; }\n.solo-over .daily { margin: 16px 0; text-align: left; }\n.solo-over .dh { font-size: 12px; color: var(--muted); margin-bottom: 8px; }\n.solo-over .dr { display: grid; grid-template-columns: 24px 1fr auto; gap: 8px; padding: 4px 0; font-size: 14px; border-top: 1px solid var(--line); }\n.solo-over .btn { margin-top: 16px; }\n.solo-toast { position: absolute; left: 50%; bottom: 16px; translate: -50% 16px; opacity: 0; pointer-events: none; z-index: 1100; background: var(--panel); color: var(--text); border-radius: 12px; padding: 8px 16px; font-size: 14px; transition: opacity .18s var(--ease), translate .18s var(--ease); max-width: 90%; text-align: center; }\n.solo-toast.on { opacity: 1; translate: -50% 0; }\n.confetto { position: absolute; top: 40%; width: 8px; height: 12px; border-radius: 2px; z-index: 1200; pointer-events: none; }\n/* Moving pieces glide; reduced motion makes them jump (global rule). */\n.solo .sp, .solo .stile, .solo .schip { position: absolute; left: 0; top: 0; transition: transform .3s var(--ease); will-change: transform; }\n.solo .sp.moving .card { box-shadow: 0 10px 22px #0006; }\n.solo .sp .card { width: var(--card-w); height: var(--card-h); border-radius: calc(6px * var(--cs, 1)); }\n.solo .sp .card .ix { top: calc(3px * var(--cs, 1)); left: calc(4px * var(--cs, 1)); }\n.solo .sp .card .ix .r { font-size: max(11px, calc(22px * var(--cs, 1))) !important; }\n.solo .sp .card .ix .s { font-size: max(11px, calc(16px * var(--cs, 1))) !important; }\n/* Round 24 (Grandma's FreeCell: overlapped cards showed only \"9\", spade or club?): the suit sits beside the rank, so\n   every peek in a column says both. */\n.solo .sp .card .ix { display: flex; flex-direction: row; align-items: baseline; gap: 1px; line-height: 1; top: calc(2px * var(--cs, 1)); }\n.solo .sp .card .ix .r { font-size: max(11px, calc(18px * var(--cs, 1))) !important; }\n.solo .sp .card .ix .s { font-size: max(11px, calc(15px * var(--cs, 1))) !important; }\n.solo .sp .card .pip { font-size: calc(26px * var(--cs, 1)) !important; right: calc(4px * var(--cs, 1)); bottom: calc(3px * var(--cs, 1)); }\n.solo .sp.lift .card { outline: 2px solid var(--gold); outline-offset: -1px; }\n.solo .sp.tap { cursor: pointer; }\n.solo .sp.done .card { opacity: .9; }\n/* The card solitaires added Dec 10 (Pyramid, TriPeaks, Golf Solitaire, Clock, Aces Up, Accordion): covered cards sit\n   back a little, a card that leaves the table slides away and fades, and the tapped card wears the gold line. */\n.solo .sp.shut .card { filter: brightness(.8); }\n.solo .sp.gone { transition: transform .32s var(--ease), opacity .32s var(--ease); opacity: 0; pointer-events: none; }\n.solo .sp.land .card { outline: 2px dashed var(--gold); outline-offset: -1px; }\n.solo .sp.cur .card { box-shadow: 0 6px 16px #0007; }\n.solo .slot.out .gone-n { font-size: 14px; color: #ffffff80; }\n.solo .solo-next { position: absolute; left: 0; top: 0; width: 44px; height: 44px; border: 0; border-radius: 50%; background: var(--panel); color: var(--text); font: 600 20px/1 system-ui, sans-serif; display: grid; place-items: center; cursor: pointer; z-index: 5; }\n.solo .solo-next:disabled { opacity: .35; }\n.solo .solo-next:active { transform-origin: center; filter: brightness(.9); }\n.solo .marks { position: absolute; inset: 0; pointer-events: none; z-index: 800; }\n.solo .marks .ck { position: absolute; left: 0; top: 0; min-width: 20px; height: 20px; padding: 0 4px; border-radius: 10px; background: #17181acc; color: #fff; font: 700 12px/20px system-ui, sans-serif; text-align: center; }\n.solo .marks .ck.want { background: var(--gold); color: var(--on-accent); }\n@media (prefers-reduced-motion: reduce) { .solo .sp.gone { transition: none; } }\n.solo .slots { position: absolute; inset: 0; }\n.solo .slot { position: absolute; left: 0; top: 0; width: var(--card-w); height: var(--card-h); border-radius: calc(6px * var(--cs, 1)); background: #00000026; color: #ffffff40; display: grid; place-items: center; font-size: calc(22px * var(--cs, 1)); }\n.solo .slot.home { color: #ffffff55; }\n.solo .slot.stock { cursor: pointer; font-size: calc(28px * var(--cs, 1)); }\n.solo .slot-n { position: absolute; left: 0; top: 0; font-size: 12px; color: var(--felt-muted); }\n.solo .flipin { animation: soloFlip .22s var(--ease); }\n@keyframes soloFlip { from { scale: 0 1; } to { scale: 1 1; } }\n.solo .shake { animation: soloShake .3s var(--ease); }\n@keyframes soloShake { 20% { translate: -6px 0; } 40% { translate: 6px 0; } 60% { translate: -4px 0; } 80% { translate: 3px 0; } }\n.solo .bump { animation: soloBump .2s var(--ease); }\n@keyframes soloBump { 50% { scale: 1.12; } }\n.solo .pop { animation: soloPop .28s var(--ease) both; animation-delay: var(--d, 0ms); }\n@keyframes soloPop { from { scale: .6; opacity: .3; } 70% { scale: 1.08; opacity: 1; } to { scale: 1; } }\n.solo .appear { animation: soloAppear .22s var(--ease) .12s both; }\n@keyframes soloAppear { from { scale: .2; opacity: 0; } to { scale: 1; opacity: 1; } }\n.solo .nudge-left { animation: nudgeL .2s var(--ease); } .solo .nudge-right { animation: nudgeR .2s var(--ease); } .solo .nudge-up { animation: nudgeU .2s var(--ease); } .solo .nudge-down { animation: nudgeD .2s var(--ease); }\n@keyframes nudgeL { 50% { translate: -6px 0; } } @keyframes nudgeR { 50% { translate: 6px 0; } } @keyframes nudgeU { 50% { translate: 0 -6px; } } @keyframes nudgeD { 50% { translate: 0 6px; } }\n/* Hive Hunt */\n.hive { position: absolute; left: 50%; top: 50%; translate: -50% -50%; display: grid; gap: 2px; }\n.hc { width: var(--s); height: var(--s); min-width: 0; min-height: 0; box-sizing: border-box; border: 0; border-radius: 6px; padding: 0; font: 700 calc(var(--s) * .5)/1 system-ui, sans-serif; display: grid; place-items: center; color: #17181a; }\n.hc.shut { background: #6fae5a; } .hc.shut:nth-child(odd) { background: #79b864; }\n.hc.shut:active { scale: .94; }\n.hc.flag { font-size: calc(var(--s) * .5); }\n.hc.open { background: #efe3c4; } .hc.open:nth-child(odd) { background: #e9dcb9; }\n.hc.stung { background: var(--fault); font-size: calc(var(--s) * .55); }\n.hc.showhive { background: #c9b36b; }\n.hc.n1 { color: #2f62c8; } .hc.n2 { color: #2c7d45; } .hc.n3 { color: #c63d31; } .hc.n4 { color: #5d36a3; } .hc.n5 { color: #8f4a22; } .hc.n6 { color: #1f7f80; } .hc.n7, .hc.n8 { color: #17181a; }\n.solo-tools .seg { display: inline-flex; background: #00000033; border-radius: 12px; padding: 4px; gap: 4px; }\n.solo-tools .seg button { border: 0; background: transparent; color: var(--felt-ink); font: inherit; font-size: 15px; min-height: 44px; padding: 0 16px; border-radius: 8px; transition: background-color .16s var(--ease); }\n.solo-tools .seg button.on { background: var(--panel); color: var(--text); font-weight: 600; }\n.seg.wrap { flex-wrap: wrap; }\n/* Round 27: a chip never wraps its own words (Dave's phone: \"15 min +10 s\" on three lines, clipped); chips wrap whole. */\n.seg.wrap button { white-space: nowrap; flex: 1 0 auto; min-height: 44px; }\n/* Number Place */\n.np { position: absolute; left: 50%; top: 50%; translate: -50% -50%; display: grid; background: #17181a; padding: 2px; gap: 1px; border-radius: 8px; }\n.nc { width: var(--s); height: var(--s); min-width: 0; min-height: 0; border: 0; padding: 0; background: #fbf8f2; color: #17181a; font: 500 calc(var(--s) * .55)/1 system-ui, sans-serif; display: grid; place-items: center; font-variant-numeric: tabular-nums; }\n.nc.given { font-weight: 700; }\n.nc.mine { color: #2f62c8; }\n.nc { box-sizing: border-box; } .nc.br { border-right: 2px solid #17181a; } .nc.bb { border-bottom: 2px solid #17181a; }\n.nc.peer { background: #ece7da; } .nc.same { background: #dfe8f7; } .nc.sel { background: #f2cf6b; }\n.nc .notes { display: grid; width: 100%; height: 100%; padding: 2px; font-size: calc(var(--s) * .22); color: #6b6e74; font-weight: 500; }\n.nc .notes.n4 { grid-template-columns: repeat(2, 1fr); } .nc .notes.n6 { grid-template-columns: repeat(3, 1fr); } .nc .notes.n9 { grid-template-columns: repeat(3, 1fr); }\n.nc .notes i { font-style: normal; display: grid; place-items: center; }\n.solo-pad { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; max-width: 480px; }\n.solo-pad button { min-width: 44px; height: 48px; border: 0; border-radius: 12px; background: var(--panel); color: var(--text); font: 500 22px/1 system-ui, sans-serif; flex: 1 0 44px; max-width: 64px; transition: transform .16s var(--ease); }\n.solo-pad button:active { transform: scale(.97); }\n.solo-pad button.used { color: var(--muted); opacity: .5; }\n.solo-pad button.tool.on { background: var(--gold); color: var(--on-accent); }\n/* Slide Puzzle */\n.slframe { position: absolute; left: 0; top: 0; border-radius: 16px; background: #0000004d; }\n.stile { display: grid; place-items: center; border-radius: 12px; font: 600 clamp(22px, 7vw, 40px)/1 system-ui, sans-serif; color: #17181a; cursor: pointer; margin: 3px; }\n.stile.r0 { background: #f2cf6b; } .stile.r1 { background: #9dbbe8; } .stile.r2 { background: #bfb0e3; } .stile.r3 { background: #e6b3c8; }\n.stile.home::after { content: ''; position: absolute; right: 8px; top: 8px; width: 8px; height: 8px; border-radius: 50%; background: #2c7d45; }\n/* Chip Stack */\n.chipfelt { position: absolute; left: 0; top: 0; display: grid; grid-template-columns: repeat(4, 1fr); background: #0000004d; border-radius: 16px; }\n.chipfelt i { margin: 6px; border-radius: 50%; background: #0000002e; }\n.schip { display: grid; place-items: center; padding: 6px; }\n.schip span { width: 100%; height: 100%; border-radius: 50%; display: grid; place-items: center; font: 700 clamp(16px, 5.5vw, 30px)/1 system-ui, sans-serif; color: #17181a; border: calc(var(--s, 80px) * .07) dashed #ffffffb0; outline: 3px solid currentColor; outline-offset: -3px; font-variant-numeric: tabular-nums; }\n.schip.c2 span { background: #f4f4f1; color: #17181a; outline-color: #d8d4c8; } .schip.c4 span { background: #e8735f; outline-color: #c85a47; }\n.schip.c8 span { background: #9dbbe8; outline-color: #6f97cf; } .schip.c16 span { background: #86c9bb; outline-color: #5ea795; }\n.schip.c32 span { background: #bfb0e3; outline-color: #9a87c8; } .schip.c64 span { background: #f0a15b; outline-color: #cf8342; }\n.schip.c128 span { background: #f2cf6b; outline-color: #d4ad42; } .schip.c256 span { background: #e6b3c8; outline-color: #c98fa9; }\n.schip.c512 span { background: #b5cf9a; outline-color: #8fae72; } .schip.c1024 span { background: #d6c3a0; outline-color: #b7a37c; }\n.schip.c2048 span, .schip.cbig span { background: #17181a; color: #f2cf6b; outline-color: #f2cf6b; }\n/* Word Wheel (public/wheel-view.js): a flat scene, the crossword on top, the letter wheel below\n   (beside it on wide screens). Letters fly into their squares; spare words fly to the jar. */\n.solo.g-word-wheel .solo-board { background: #cfe8d0; }\n.ww { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 8px; padding: 8px 16px; --ww-acc: #e0782e; --ww-ink: #17181a; }\n.ww.wide { flex-direction: row; justify-content: center; align-items: center; gap: 48px; padding: 32px; }\n.ww-bot { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 8px; flex: none; }\n.ww-play { display: flex; align-items: center; gap: 8px; }\n.ww-side { width: 56px; display: flex; flex-direction: column; gap: 8px; align-items: center; }\n.ww-scene { position: absolute; inset: 0; z-index: 0; }\n.ww-scene svg { width: 100%; height: 100%; display: block; }\n.ww-grid { position: relative; z-index: 1; margin: auto 0; flex: none; }\n.ww.wide .ww-grid { margin: 0; }\n.ww-grid .wc { position: absolute; width: var(--cs); height: var(--cs); border: 0; padding: 0; border-radius: calc(var(--cs) * .18); color: var(--ww-ink); font: 800 calc(var(--cs) * .58)/1 -apple-system, \"Segoe UI\", Inter, Roboto, sans-serif; display: grid; place-items: center; text-transform: uppercase; }\n/* Empty squares are soft white (they read on every sky); found words take the scene's tile color with white\n   letters; a hint is a white square with the letter in that color. */\n.ww-grid .wc { background: #ffffffa6; }\n.ww.dark .ww-grid .wc { background: #ffffff2e; }\n.ww[data-scene=\"night\"] .ww-grid .wc { background: #474f75; } /* solid: the moon and stars never show through */\n.ww[data-scene=\"aurora\"] .ww-grid .wc { background: #35535f; }\n.ww .ww-grid .wc.on { background: #fff; }\n.ww .ww-grid .wc.found { background: var(--ww-acc); color: #fff; }\n.ww-grid .wc.hinted { color: var(--ww-acc); }\n.ww .ww-grid .wc.missed { background: #ffffffcc; color: #c2543f; font-weight: 600; }\n.ww.picking .ww-grid .wc:not(.on), .ww.dark.picking .ww-grid .wc:not(.on) { background: color-mix(in srgb, var(--attn) 55%, #fff); cursor: pointer; animation: wwPulse 1s var(--ease) infinite alternate; }\n.ww-grid .wc.new { animation: wwPop .32s var(--ease); }\n.ww-grid .wc.wait { visibility: hidden; }\n.ww-grid .wc.land { animation: wwLand .28s var(--ease); }\n.ww-grid .wc.flash { animation: wwFlash .6s var(--ease); }\n.ww-grid .wc.hintpop { animation: wwHint .5s var(--ease); }\n.ww-lvl { position: absolute; left: 0; top: -28px; font-size: 13px; color: var(--ww-ink); background: #fbf8f2; border-radius: 8px; padding: 2px 8px; white-space: nowrap; }\n.ww.dark .ww-lvl { color: #ecedee; background: #00000059; }\n.ww-lvl { display: flex; align-items: center; gap: 4px; }\n.ww-lvl .pips { display: inline-flex; gap: 3px; margin-left: 4px; }\n.ww-lvl .pips i { width: 6px; height: 6px; border-radius: 50%; background: #17181a26; }\n.ww.dark .ww-lvl .pips i { background: #ffffff40; }\n.ww-lvl .pips i.d { background: var(--ww-acc); }\n.ww.dark .ww-lvl .pips i.d { background: #ecedee; }\n.ww-lvl .pips i.c { width: 14px; border-radius: 3px; background: var(--ww-acc); }\n.ww.dark .ww-lvl .pips i.c { background: #ecedee; }\n.ww-word { position: absolute; left: 50%; bottom: calc(100% + 4px); transform: translateX(-50%); width: max-content; max-width: calc(100vw - 32px); z-index: 4; pointer-events: none; height: 48px; }\n.ww.wide .ww-word { position: relative; left: auto; bottom: auto; transform: none; }\n.ww-word { display: flex; align-items: center; justify-content: center; flex: none; }\n.ww-word span { background: #fff; color: var(--ww-ink); border-radius: 12px; padding: 4px 16px; font: 800 28px/40px -apple-system, \"Segoe UI\", Inter, Roboto, sans-serif; letter-spacing: 4px; min-width: 48px; text-align: center; }\n.ww-word.wait span { opacity: .7; }\n.ww-word.miss span { background: #e8735f; color: #fff; }\n.ww-word.msg span { font-size: 17px; line-height: 40px; letter-spacing: 0; font-weight: 700; background: #17181a; color: #fff; }\n.ww-word.msg.good span { background: #2c7d45; }\n.ww-word.msg.gold span { background: #f2cf6b; color: #17181a; }\n.ww-word.msg.attn span { background: var(--attn); color: #17181a; }\n.ww-wheel { position: relative; z-index: 2; width: var(--ww-d); height: var(--ww-d); flex: none; touch-action: none; }\n.ww-ring { position: absolute; inset: 0; border-radius: 50%; background: #fbf8f2; }\n.ww-ring.spin { animation: wwSpin .42s var(--ease); }\n.ww-trail { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }\n.ww-trail polyline { fill: none; stroke: var(--ww-acc); stroke-width: 10; stroke-linecap: round; stroke-linejoin: round; opacity: .85; }\n.wl { position: absolute; left: 0; top: 0; width: var(--ww-r); height: var(--ww-r); border-radius: 50%; display: grid; place-items: center; z-index: 2; color: var(--ww-ink); font: 800 calc(var(--ww-r) * .62)/1 -apple-system, \"Segoe UI\", Inter, Roboto, sans-serif; transition: transform .32s var(--ease), background-color .12s var(--ease), color .12s var(--ease); cursor: pointer; }\n.wl.sel { background: var(--ww-acc); color: #fff; }\n.wl.spin { animation: wwPop .36s var(--ease); }\n.ww-mid { position: absolute; left: 50%; top: 50%; width: 52px; height: 52px; margin: -26px 0 0 -26px; border-radius: 50%; border: 0; z-index: 3; background: #00000014; font-size: 22px; display: grid; place-items: center; transition: scale .16s var(--ease), background-color .16s var(--ease); }\n.ww-mid:active { scale: .97; }\n.ww-mid.go { background: #86c9bb; color: #17181a; font-weight: 800; }\n.ww-fly { position: absolute; left: 0; top: 0; z-index: 5; display: grid; place-items: center; background: var(--ww-acc); color: #fff; border-radius: 8px; font: 800 22px/1 -apple-system, \"Segoe UI\", Inter, Roboto, sans-serif; transition: transform .34s var(--ease); pointer-events: none; }\n.ww-flyword { position: absolute; left: 0; top: 0; z-index: 5; background: #f2cf6b; color: #17181a; border-radius: 12px; padding: 4px 12px; font: 800 20px/1.4 -apple-system, \"Segoe UI\", Inter, Roboto, sans-serif; letter-spacing: 2px; transition: transform .42s var(--ease), opacity .42s var(--ease); pointer-events: none; }\n.ww-burst { position: absolute; left: 50%; top: 50%; pointer-events: none; }\n.ww-burst i { position: absolute; width: 4px; height: 14px; margin: -7px -2px; border-radius: 2px; background: #f2cf6b; rotate: var(--a); animation: wwRay .6s var(--ease) forwards; }\n/* After the race: other everyday words in the word's place; the wheel rests. */\n.ww-word.more { height: auto; min-height: 48px; width: min(calc(100vw - 32px), 420px); }\n.ww-word.more span { font: 600 14px/1.4 -apple-system, \"Segoe UI\", Inter, Roboto, sans-serif; letter-spacing: .5px; padding: 8px 16px; }\n.ww-word.more b { display: block; font-size: 12px; font-weight: 600; color: #6b6e74; letter-spacing: 0; }\n.ww.over .ww-wheel, .ww.over .ww-side { opacity: .55; pointer-events: none; }\n.ww-tool { width: 56px; min-height: 52px; border: 0; border-radius: 12px; background: #fbf8f2; color: #17181a; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; padding: 4px 8px; font: inherit; transition: scale .16s var(--ease); }\n.ww-tool:active { scale: .97; }\n.ww-tool[disabled] { opacity: .4; }\n.ww-tool.on { background: #f2cf6b; color: #17181a; }\n.ww-tool .ic { font-size: 20px; line-height: 1; }\n.ww-tool i { font-style: normal; font-size: 11px; color: inherit; opacity: .85; }\n.ww-tool i.free { color: #2c7d45; font-weight: 700; opacity: 1; }\n.ww-tool.on i { opacity: 1; }\n.ww-jar { width: 56px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 0; border-radius: 12px; background: #fbf8f2; color: #17181a; }\n.ww-jar .jar { position: relative; width: 24px; height: 32px; border-radius: 4px 4px 8px 8px; background: #17181a1f; overflow: hidden; display: block; }\n.ww-jar .jar::before { content: ''; position: absolute; left: 3px; right: 3px; top: 0; height: 4px; background: #17181a33; border-radius: 0 0 2px 2px; z-index: 1; }\n.ww-jar .fh { position: absolute; inset: 0; display: grid; place-items: center; font-size: 13px; font-weight: 700; z-index: 1; }\n.ww-jar .lvl { position: absolute; left: 0; right: 0; bottom: 0; background: #f2cf6b; transition: height .3s var(--ease); }\n.ww-jar .jt { font-size: 12px; font-variant-numeric: tabular-nums; }\n.ww-jar.bump { animation: wwPop .36s var(--ease); }\n.ww.short .ww-tool { min-height: 44px; gap: 0; }\n.ww.short .ww-tool .ic { font-size: 18px; }\n.ww.short .ww-jar { padding: 4px 0; }\n.ww.short .ww-jar .jar { height: 26px; }\n@keyframes wwPop { from { scale: .6; } 60% { scale: 1.08; } to { scale: 1; } }\n@keyframes wwLand { from { scale: 1.2; } to { scale: 1; } }\n@keyframes wwFlash { 30% { background: #f2cf6b; } }\n@keyframes wwHint { from { scale: .5; background: #f2cf6b; } to { scale: 1; } }\n@keyframes wwSpin { from { rotate: -40deg; } to { rotate: 0deg; } }\n@keyframes wwRay { from { translate: 0 0; opacity: 1; } to { translate: calc(sin(var(--a)) * 60px) calc(cos(var(--a)) * -60px); opacity: 0; } }\n@keyframes wwPulse { to { background: color-mix(in srgb, var(--attn) 30%, #fff); } }\n@media (prefers-reduced-motion: reduce) { .ww * { animation: none !important; transition: none !important; } }\n"; document.head.appendChild(st); }
// ---- public/cards.js
const __m2 = (() => {

// Card drawing and themes. Themes are data so custom uploads can be added later:
// a back with an `image` URL renders the picture instead of a pattern.
const SUIT = { S: '♠', H: '♥', D: '♦', C: '♣' };

const BACKS = [
  { id: 'crimson', name: 'Crimson' },
  { id: 'navy', name: 'Navy' },
  { id: 'forest', name: 'Forest' },
  { id: 'gold', name: 'Sunburst' },
  { id: 'midnight', name: 'Midnight' },
  // Earned by playing people (never bought), and kept for good once earned. They work in every room.
  { id: 'clover', name: 'Lucky Clover', earn: { k: 'games', n: 10 } },
  { id: 'starlight', name: 'Starlight', earn: { k: 'wins', n: 10 } },
  { id: 'checker', name: 'Checkerboard', earn: { k: 'funGames', n: 15 } },
  { id: 'royal', name: 'Royal Crest', earn: { k: 'wins', n: 25 } },
  { id: 'aurora', name: 'Aurora', earn: { k: 'tier', n: 3 } },
  { id: 'crown', name: 'Gold Crown', earn: { k: 'wins', n: 100 } },
  // Later: { id: 'custom-abc', name: 'Our dog', image: '/uploads/abc.jpg' }
];
const FACES = [
  { id: 'classic', name: 'Classic' },
  { id: 'jumbo', name: 'Big print' },
  { id: 'modern', name: 'Modern' },
  { id: 'four', name: 'Four-color' },
];
// Felt is flat (the dashboard standard): one colour per table, green matching the app icon.
const FELTS = [
  { id: 'green', name: 'Green', css: '#1f5a40' },
  { id: 'blue', name: 'Blue', css: '#1f4d7a' },
  { id: 'wine', name: 'Wine', css: '#6a2333' },
  { id: 'slate', name: 'Slate', css: '#3c4247' },
  { id: 'oak', name: 'Oak', css: '#7a5a2e' },
  { id: 'teal', name: 'Teal', css: '#1f6b6b' },
  { id: 'plum', name: 'Plum', css: '#5a2f6b' },
  { id: 'night', name: 'Night', css: '#22283a' },
  // Earned, like the backs above.
  { id: 'sapphire', name: 'Sapphire', css: '#1b3f8f', earn: { k: 'wins', n: 5 } },
  { id: 'emerald', name: 'Emerald', css: '#0f6b4a', earn: { k: 'games', n: 25 } },
  { id: 'ruby', name: 'Ruby', css: '#8a1c2b', earn: { k: 'wins', n: 25 } },
  { id: 'velvet', name: 'Royal velvet', css: '#3b1f5e', earn: { k: 'tier', n: 2 } },
  { id: 'goldleaf', name: 'Gold leaf', css: '#6e5a1c', earn: { k: 'wins', n: 50 } },
  { id: 'starry', name: 'Starry night', css: '#0d1b3a', earn: { k: 'tier', n: 4 } },
];

const TIER_NAMES = ['Starter', 'Bronze', 'Silver', 'Gold', 'Legend'];
/** How to earn a look, in plain words. */
function earnText(e) {
  if (!e) return '';
  if (e.k === 'games') return `Play ${e.n} games with people`;
  if (e.k === 'wins') return `Win ${e.n} games against people`;
  if (e.k === 'funGames') return `Play ${e.n} games just for fun`;
  if (e.k === 'tier') return `Reach ${TIER_NAMES[e.n]} on the emoji ladder`;
  return '';
}
/** Does a person's play (games, wins, funGames, tier) meet it? */
const meetsEarn = (e, st) => !e || (st[e.k] || 0) >= e.n;
/** Every earned look: [{ id: 'back:starlight', kind, look }]. */
const EARNED = [...BACKS.filter((b) => b.earn).map((b) => ({ id: `back:${b.id}`, kind: 'back', look: b })), ...FELTS.filter((f) => f.earn).map((f) => ({ id: `felt:${f.id}`, kind: 'felt', look: f }))];
// The app color paints the main button and the selected item only; grounds and cards stay neutral.
// Same six names and accents as the scorekeeper. Dark text stays readable on every accent.
const APP_COLORS = [
  { id: 'gold', name: 'Gold', accent: '#e9b949' },
  { id: 'ocean', name: 'Ocean', accent: '#5ab0ff' },
  { id: 'ruby', name: 'Ruby', accent: '#ff7583' },
  { id: 'emerald', name: 'Emerald', accent: '#4fd18b' },
  { id: 'violet', name: 'Violet', accent: '#b48cff' },
  { id: 'sunset', name: 'Sunset', accent: '#ff9f43' },
];
// Light, dark, or follow the phone. Grounds from the dashboard standard.
const THEMES = [
  { id: 'light', name: 'Light', bg: '#f4f4f1' },
  { id: 'dark', name: 'Dark', bg: '#121314' },
  { id: 'auto', name: 'Auto' },
];
const DEFAULT_PREFS = { back: 'crimson', face: 'jumbo', felt: 'green', app: 'gold', theme: 'auto' };

let currentBack = DEFAULT_PREFS.back;
let currentFace = DEFAULT_PREFS.face;

function applyPrefs(prefs) {
  const p = { ...DEFAULT_PREFS, ...(prefs || {}) };
  currentBack = BACKS.some((b) => b.id === p.back) ? p.back : DEFAULT_PREFS.back;
  currentFace = FACES.some((f) => f.id === p.face) ? p.face : DEFAULT_PREFS.face;
  const body = document.body;
  body.className = body.className.replace(/\b(face|felt|app|theme)-\S+/g, '').trim();
  body.classList.add(`felt-${p.felt}`);
  const app = APP_COLORS.find((c) => c.id === p.app) || APP_COLORS[0];
  body.classList.add(`app-${app.id}`);
  if (!THEMES.some((t) => t.id === p.theme)) p.theme = DEFAULT_PREFS.theme;
  body.classList.add(`theme-${p.theme}`);
  const light = p.theme === 'light' || (p.theme === 'auto' && window.matchMedia?.('(prefers-color-scheme: light)').matches);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', light ? '#f4f4f1' : '#121314');
  return p;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/**
 * @param {{id?:string, r?:string, s?:string, back?:boolean}|null} card  null or {back:true} draws a back
 * @param {{cls?:string, style?:string, attrs?:string, back?:string, face?:string, emb?:boolean}} o
 */
function cardHTML(card, o = {}) {
  const attrs = `${o.attrs || ''} style="${o.style || ''}"`;
  if (card && card.d === 'cc') return ccHTML(card, o, attrs);
  // Our own decks (Main Street Deal, Flip Streak): { x: 'msd' | 'fs', ... } draw their own faces.
  if (card && card.x && !card.back) return xCardHTML(card, o, attrs);
  if (card && card.n != null) {
    // A numbered tile (Okey): { n: 1-13, c: 'red'|'blue'|'black'|'yellow', joker?: true }.
    if (card.joker) return `<div class="card tile c-${esc(card.c || 'black')} ${o.cls || ''}" ${attrs}><span class="n">★</span><span class="dt"></span></div>`;
    return `<div class="card tile c-${esc(card.c)} ${o.cls || ''}" ${attrs}><span class="n">${esc(card.n)}</span><span class="dt"></span></div>`;
  }
  if (!card || card.back || !card.r) {
    const backId = o.back || currentBack;
    const b = BACKS.find((x) => x.id === backId);
    const img = b && b.image ? ` background-image:url('${esc(b.image)}')` : '';
    return `<div class="card back b-${b && b.image ? 'image' : esc(backId)} ${o.cls || ''}" ${attrs.replace('style="', `style="${img}`)}>${o.emb === false ? '' : '<div class="emb">HR</div>'}</div>`;
  }
  const f = `f-${o.face || currentFace}`;
  if (card.r === 'JK') {
    return `<div class="card joker red ${f} ${o.cls || ''}" ${attrs}><div class="ix"><span class="r">JOKER</span></div><div class="pip">★</div></div>`;
  }
  const red = card.s === 'H' || card.s === 'D' ? 'red' : '';
  return `<div class="card ${red} ${f} s-${card.s} ${o.cls || ''}" ${attrs}><div class="ix${card.r === '10' ? ' r10' : ''}"><span class="r">${esc(card.r)}</span><span class="s">${SUIT[card.s]}</span></div><div class="pip">${SUIT[card.s]}</div></div>`;
}

function cardText(card) {
  if (!card) return '';
  if (card.d === 'cc') return ccText(card);
  if (card.x) return card.label || (card.k === 'n' ? String(card.n) : '');
  return card.r === 'JK' ? 'Joker' : `${card.r}${SUIT[card.s]}`;
}

// Our own coloured deck (Color Clash, Ten Steps): { d: 'cc', n: 0-12 | 'skip' | 'rev' | 'draw2' | 'dare' | 'wild' | 'wild4', c }.
// A flat colour card with a white centre tile; every colour also has its own shape, so it reads without colour.
const CC_SHAPE = { red: '●', blue: '■', green: '▲', yellow: '★' };
const CC_SYM = { skip: '⊘', rev: '⇄', draw2: '+2', dare: '?!', wild4: '+4' };
const CC_WORD = { skip: 'Skip', rev: 'Turn Around', draw2: 'Draw Two', dare: 'Dare', wild: 'Wild', wild4: 'Wild Draw Four' };
function ccHTML(card, o, attrs) {
  const cls = `card cc-${esc(card.c)} cc ${o.cls || ''}`;
  const label = `aria-label="${esc(ccText(card))}"`;
  if (card.c === 'wild') {
    return `<div class="${cls} ccw" ${label} ${attrs}><span class="cx">${card.n === 'wild4' ? '+4' : 'W'}</span><span class="cq" aria-hidden="true"><i class="q1"></i><i class="q2"></i><i class="q3"></i><i class="q4"></i></span>${card.n === 'wild4' ? '<span class="c4">+4</span>' : ''}</div>`;
  }
  const sym = typeof card.n === 'number' ? String(card.n) : CC_SYM[card.n] || '?';
  const shape = CC_SHAPE[card.c] || '';
  return `<div class="${cls} ${typeof card.n === 'number' ? '' : 'cca'} ${sym.length > 1 ? 'two' : ''} ${card.n === 'dare' ? 'dare' : ''}" ${label} ${attrs}><span class="cx">${esc(sym)}</span><span class="cm"><b>${esc(sym)}</b></span>${card.n === 'dare' ? '<span class="cdw">DARE</span>' : `<span class="cs">${shape}</span>`}</div>`;
}
function ccText(card) {
  if (card.c === 'wild' || card.c === 'none') return CC_WORD[card.n] || 'Wild';
  const col = card.c[0].toUpperCase() + card.c.slice(1);
  return `${col} ${typeof card.n === 'number' ? card.n : CC_WORD[card.n]}`;
}

// Flip Streak number colours: flat, one per number, readable on cream.
const FS_INK = ['#6b6e74', '#7a4fb5', '#1f7a8c', '#c0392b', '#2e7d32', '#d35400', '#1f5fbf', '#b5307a', '#8a6d1f', '#00897b', '#5d4aa8', '#c2185b', '#37474f'];
const FS_ACT = { freeze: ['❄️', 'Freeze'], three: ['3️⃣', 'Flip Three'], second: ['💖', 'Second Chance'] };
/** Main Street Deal and Flip Streak cards. */
function xCardHTML(c, o, attrs) {
  const cls = o.cls || '';
  // An empty spot (Trash Attack: a card was stolen from it). A dark hollow, so it never reads as a face-down card.
  if (c.x === 'gap') return `<div class="card gap ${cls}" ${attrs} aria-label="Empty spot"><span class="gapw">${esc(c.label || 'empty')}</span></div>`;
  if (c.x === 'fs') {
    if (c.k === 'n') return `<div class="card xc fs fsn ${cls}" ${attrs} aria-label="${c.n}"><span class="fnum" style="color:${FS_INK[c.n] || '#333'}">${c.n}</span><span class="fcor" style="color:${FS_INK[c.n] || '#333'}">${c.n}</span></div>`;
    if (c.k === 'm') return `<div class="card xc fs fsm ${cls}" ${attrs} aria-label="${c.times ? `times ${c.times}` : `plus ${c.plus}`}"><span class="fnum">${c.times ? `×${c.times}` : `+${c.plus}`}</span></div>`;
    const [ic, nm] = FS_ACT[c.a] || ['?', ''];
    return `<div class="card xc fs fsa fsa-${esc(c.a)} ${cls}" ${attrs} aria-label="${esc(nm)}"><span class="fic">${ic}</span><span class="fnm">${esc(nm)}</span></div>`;
  }
  // Main Street Deal
  const val = c.v > 0 ? `<span class="dv">$${esc(c.v)}</span>` : '';
  const band = (cols, inks, text) => {
    const bg = cols.length === 1 ? cols[0] : cols.length === 2 ? `linear-gradient(90deg, ${cols[0]} 50%, ${cols[1]} 50%)` : `linear-gradient(90deg, ${cols.map((x, i) => `${x} ${(i * 100) / cols.length}% ${((i + 1) * 100) / cols.length}%`).join(', ')})`;
    return `<span class="dband" style="background:${bg}; color:${(inks && inks[0]) || '#fff'}">${text}</span>`;
  };
  if (c.k === 'money') return `<div class="card xc msd dmoney m${esc(c.v)} ${cls}" ${attrs} aria-label="$${esc(c.v)}"><span class="dbign">$${esc(c.v)}</span>${val}</div>`;
  if (c.k === 'prop') {
    const steps = (c.rent || []).map((r, i) => `<i>${i + 1}:$${r}</i>`).join('');
    return `<div class="card xc msd dprop ${cls}" ${attrs} aria-label="${esc(c.label)}, ${esc(c.gname)}">${band(c.cols, c.inks, esc(c.gname))}<span class="dname">${esc(c.label)}</span><span class="drent">${steps}</span>${val}</div>`;
  }
  if (c.k === 'wild') return `<div class="card xc msd dwild ${cls}" ${attrs} aria-label="${esc(c.label)}">${band(c.cols, c.inks, c.any ? 'Any' : esc((c.gnames || []).join(' / ')))}<span class="dic">🃏</span><span class="dname">Wild street</span>${val}</div>`;
  if (c.k === 'rent') return `<div class="card xc msd drentc ${cls}" ${attrs} aria-label="${esc(c.label)}">${band(c.cols, c.inks, c.any ? 'Any group' : esc((c.gnames || []).join(' / ')))}<span class="dic">🏷️</span><span class="dname">Rent</span>${val}</div>`;
  return `<div class="card xc msd dact da-${esc(c.a)} ${cls}" ${attrs} aria-label="${esc(c.label)}"><span class="dic">${c.icon || ''}</span><span class="dname">${esc(c.label)}</span>${val}</div>`;
}

return { SUIT, BACKS, FACES, FELTS, earnText, meetsEarn, EARNED, APP_COLORS, THEMES, DEFAULT_PREFS, applyPrefs, cardHTML, cardText, CC_SHAPE, ccText };
})();

// ---- public/solo-core.js
const __m3 = (() => {

// Solo puzzles: shared pieces. The server and every phone run these same files, so a move is
// judged by the same rules the player saw. Each puzzle engine exports:
//   deal(seed, opts)   -> puzzle state (plain JSON, may hold secrets like hidden cards or hives)
//   apply(p, move)     -> changes p, or throws SoloError with a message the player sees
//   redact(p)          -> what the player's phone may see
//   result(p)          -> { solved, prog, of, label }   prog: how far along (higher is better)
//   hint(p)            -> a good next move, or null
//   par(opts)          -> seconds a steady grown-up takes (bots and time limits use it)

class SoloError extends Error {
  constructor(msg) { super(msg); this.userFacing = true; }
}

/** A small seeded random source: rand() gives 0..1, int(n) gives 0..n-1. */
function seeded(seed) {
  let s = seed | 0;
  const rand = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  rand.int = (n) => Math.floor(rand() * n);
  return rand;
}

function shuffled(list, rand) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = rand.int(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** A number from text, the same everywhere (for the daily puzzle's seed). */
function hashSeed(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) % 1_000_000_000;
}

/** Today's date where the family lives (Pacific), as 2026-12-05. */
const dayFormats = new Map(); // one formatter per time zone, made once (making one is slow)
function dayKey(ms = Date.now(), tz = 'America/Los_Angeles') {
  let f = dayFormats.get(tz);
  if (!f) { f = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }); dayFormats.set(tz, f); }
  return f.format(new Date(ms));
}

/**
 * Who did better? Negative when a beat b. A finished puzzle beats an unfinished one; between two
 * finished ones the faster time (penalties included) wins; between two unfinished ones the one
 * further along wins, then the faster.
 */
function compareResults(a, b) {
  if (!!a.solved !== !!b.solved) return a.solved ? -1 : 1;
  if (!a.solved && a.prog !== b.prog) return b.prog - a.prog;
  return (a.secs ?? Infinity) - (b.secs ?? Infinity);
}

const clock = (secs) => {
  const s = Math.max(0, Math.round(secs));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

return { SoloError, seeded, shuffled, hashSeed, dayKey, compareResults, clock };
})();

// ---- public/solo-cards.js
const __m4 = (() => {
const { SoloError, seeded, shuffled } = __m3;
// Card solitaires: Klondike, FreeCell and Spider. Shared by the server and the phones.
// A card is { id, r, s, up } with r in A 2..10 J Q K and s in S H D C.
// Places: t0..t9 the columns, w the turned-up pile, c0..c3 free cells, f home (foundations).

const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SUITS = ['S', 'H', 'D', 'C'];
const val = (c) => RANKS.indexOf(c.r) + 1;
const red = (c) => c.s === 'H' || c.s === 'D';
const top = (a) => a[a.length - 1];
const fail = (m) => { throw new SoloError(m); };
const nameOf = (c) => `${c.r === 'A' ? 'ace' : c.r === 'J' ? 'jack' : c.r === 'Q' ? 'queen' : c.r === 'K' ? 'king' : c.r}`;

function deck(rand, copies = 1, suits = SUITS) {
  const out = [];
  for (let k = 0; k < copies; k++) for (const s of suits) for (const r of RANKS) out.push({ id: `${r}${s}${copies > 1 ? k : ''}`, r, s, up: false });
  return shuffled(out, rand);
}

const col = (p, at) => {
  const m = /^t(\d)$/.exec(at || '');
  if (!m || !p.tab[Number(m[1])]) fail('Pick a column.');
  return p.tab[Number(m[1])];
};

/** Alternating colours, each one lower: the cards from index i to the end of the column. */
function altRun(cards, i) {
  for (let k = i; k < cards.length; k++) {
    if (!cards[k].up || cards[k].back) return false;
    if (k > i && (red(cards[k]) === red(cards[k - 1]) || val(cards[k]) !== val(cards[k - 1]) - 1)) return false;
  }
  return true;
}
/** Same suit, each one lower (Spider). */
function suitRun(cards, i) {
  for (let k = i; k < cards.length; k++) {
    if (!cards[k].up || cards[k].back) return false;
    if (k > i && (cards[k].s !== cards[k - 1].s || val(cards[k]) !== val(cards[k - 1]) - 1)) return false;
  }
  return true;
}

const canHome = (p, c) => !!c && !c.back && val(c) === p.found[c.s].length + 1;
const fitsAlt = (dest, c) => (dest.length ? (() => { const t = top(dest); return t.up && !t.back && red(t) !== red(c) && val(t) === val(c) + 1; })() : true);

function flipTops(p) {
  for (const t of p.tab) if (t.length && !top(t).up) { top(t).up = true; p.flips = (p.flips || 0) + 1; }
}

// A card can go home on its own once nothing still on the table could need it.
function safeHome(p, c) {
  if (!canHome(p, c)) return false;
  const v = val(c);
  if (v <= 2) return true;
  const other = red(c) ? ['S', 'C'] : ['H', 'D'];
  return other.every((s) => p.found[s].length >= v - 1);
}

/** Send every card that can safely go home there. Returns how many went. */
function autoHome(p, all = false) {
  let moved = 0, again = true;
  while (again) {
    again = false;
    const spots = [...p.tab.map((t) => [t, top(t)]), ...(p.cells || []).map((c, i) => [i, c]), ...(p.waste ? [[p.waste, top(p.waste)]] : [])];
    for (const [where, c] of spots) {
      if (!c || c.up === false || !(all ? canHome(p, c) : safeHome(p, c))) continue;
      if (typeof where === 'number') p.cells[where] = null; else where.pop();
      p.found[c.s].push({ ...c, up: true });
      moved++; again = true;
      flipTops(p);
      break;
    }
  }
  return moved;
}

function homeCount(p) { return SUITS.reduce((n, s) => n + p.found[s].length, 0); }
const emptyFound = () => Object.fromEntries(SUITS.map((s) => [s, []]));

function redactCard(c) { return c.up ? { id: c.id, r: c.r, s: c.s, up: true } : { back: true }; }
function redactFound(p) { return Object.fromEntries(SUITS.map((s) => [s, { n: p.found[s].length, top: p.found[s].length ? redactCard(top(p.found[s])) : null }])); }

// ------------------------------------------------------------------ Klondike
const klondike = {
  id: 'klondike',
  deal(seed, opts = {}) {
    const rand = seeded(seed);
    const d = deck(rand);
    const tab = Array.from({ length: 7 }, (_, i) => d.splice(0, i + 1));
    for (const t of tab) top(t).up = true;
    return { kind: 'klondike', draw: Number(opts.draw) === 3 ? 3 : 1, tab, stock: d, waste: [], found: emptyFound(), moves: 0, passes: 0 };
  },
  apply(p, mv) {
    if (mv.t === 'draw') {
      if (p.stock.length) {
        const k = Math.min(p.draw, p.stock.length);
        for (let i = 0; i < k; i++) { const c = p.stock.pop(); c.up = true; p.waste.push(c); }
      } else if (p.waste.length) {
        p.stock = p.waste.reverse().map((c) => ({ ...c, up: false }));
        p.waste = []; p.passes++;
      } else fail('The draw pile is empty.');
      p.moves++;
      autoHome(p);
      return;
    }
    if (mv.t === 'auto') { if (!autoHome(p, true)) fail('No cards can go home right now.'); p.moves++; return; }
    if (mv.t !== 'mv') fail('Unknown move.');
    const n = Math.max(1, Math.floor(Number(mv.n) || 1));
    let cards, take;
    if (mv.from === 'w') { if (!p.waste.length || n !== 1) fail('Nothing to move there.'); cards = [top(p.waste)]; take = () => p.waste.pop(); }
    else if (/^f[SHDC]$/.test(mv.from)) { const f = p.found[mv.from[1]]; if (!f.length || n !== 1) fail('That home pile is empty.'); cards = [top(f)]; take = () => f.pop(); }
    else {
      const t = col(p, mv.from);
      if (n > t.length || !altRun(t, t.length - n)) fail('Those cards must be face up, in order, alternating red and black.');
      cards = t.slice(t.length - n); take = () => t.splice(t.length - n, n);
    }
    if (mv.to === 'f') {
      if (cards.length !== 1 || !canHome(p, cards[0])) fail(`The ${nameOf(cards[0])} can't go home yet. Each home pile goes up from the ace in one suit.`);
      take(); p.found[cards[0].s].push(cards[0]);
    } else {
      const dest = col(p, mv.to);
      if (mv.from === mv.to) fail('Pick a different column.');
      if (!dest.length && cards[0].r !== 'K') fail('Only a king can go in an empty column.');
      if (!fitsAlt(dest, cards[0])) fail('Put it on a card one higher, of the other color.');
      take(); dest.push(...cards);
    }
    flipTops(p);
    p.moves++;
    autoHome(p);
  },
  redact(p) {
    return {
      kind: 'klondike', draw: p.draw, moves: p.moves, passes: p.passes,
      tab: p.tab.map((t) => t.map(redactCard)), stock: p.stock.length,
      waste: p.waste.slice(-3).map(redactCard), wasteCount: p.waste.length, found: redactFound(p),
      done: !p.stock.length && !p.waste.length && p.tab.every((t) => t.every((c) => c.up)),
    };
  },
  result(p) { const h = homeCount(p); return { solved: h === 52, prog: h, of: 52, label: `${h} of 52 cards home` }; },
  hint(p, seen) { return cardHint(p, 'klondike', this, seen); },
  key: positionKey,
  /**
   * No more moves (round 18, Grandma: the hint said "Turn over a card from the draw pile" for 300 taps): one whole
   * pass through the draw pile shows no move but turning cards over, and no card goes home on its own.
   */
  stuck(p) {
    if (homeCount(p) === 52) return false;
    const q = JSON.parse(JSON.stringify(p));
    const real = () => cardMoves(q, 'klondike').some((m) => m.t !== 'draw');
    if (real()) return false;
    const home = homeCount(q);
    const cards = q.stock.length + q.waste.length;
    // Enough turns to go through the pile, start again, and come back round to where it is now.
    const turns = 2 * Math.ceil(cards / q.draw) + 2;
    for (let i = 0; i < turns && (q.stock.length || q.waste.length); i++) {
      this.apply(q, { t: 'draw' });
      if (homeCount(q) !== home || real()) return false;
    }
    return true;
  },
  par: () => 300,
};

// ------------------------------------------------------------------ FreeCell
function maxRun(p, toEmpty) {
  const free = p.cells.filter((c) => !c).length;
  const empty = p.tab.filter((t) => !t.length).length - (toEmpty ? 1 : 0);
  return (free + 1) * 2 ** Math.max(0, empty);
}

const freecell = {
  id: 'freecell',
  deal(seed) {
    const rand = seeded(seed);
    const d = deck(rand).map((c) => ({ ...c, up: true }));
    const tab = Array.from({ length: 8 }, () => []);
    d.forEach((c, i) => tab[i % 8].push(c));
    return { kind: 'freecell', tab, cells: [null, null, null, null], found: emptyFound(), moves: 0 };
  },
  apply(p, mv) {
    if (mv.t === 'auto') { if (!autoHome(p, true)) fail('No cards can go home right now.'); p.moves++; return; }
    if (mv.t !== 'mv') fail('Unknown move.');
    const n = Math.max(1, Math.floor(Number(mv.n) || 1));
    let cards, take;
    if (/^c\d$/.test(mv.from)) { const i = Number(mv.from[1]); if (!p.cells[i] || n !== 1) fail('That free cell is empty.'); cards = [p.cells[i]]; take = () => { p.cells[i] = null; }; }
    else if (/^f[SHDC]$/.test(mv.from)) { const f = p.found[mv.from[1]]; if (!f.length || n !== 1) fail('That home pile is empty.'); cards = [top(f)]; take = () => f.pop(); }
    else {
      const t = col(p, mv.from);
      if (n > t.length || !altRun(t, t.length - n)) fail('Those cards must be in order, alternating red and black.');
      cards = t.slice(t.length - n); take = () => t.splice(t.length - n, n);
    }
    if (mv.to === 'f') {
      if (n !== 1 || !canHome(p, cards[0])) fail(`The ${nameOf(cards[0])} can't go home yet. Each home pile goes up from the ace in one suit.`);
      take(); p.found[cards[0].s].push(cards[0]);
    } else if (mv.to === 'c' || /^c\d$/.test(mv.to)) {
      if (n !== 1) fail('A free cell holds one card.');
      const i = mv.to === 'c' ? p.cells.findIndex((c) => !c) : Number(mv.to[1]);
      if (i < 0 || p.cells[i]) fail('The free cells are full.');
      take(); p.cells[i] = cards[0];
    } else {
      const dest = col(p, mv.to);
      if (mv.from === mv.to) fail('Pick a different column.');
      const lim = maxRun(p, !dest.length);
      if (n > lim) fail(`You can move ${lim} ${lim === 1 ? 'card' : 'cards'} at once here. Empty a free cell or a column to move more.`);
      if (!fitsAlt(dest, cards[0])) fail('Put it on a card one higher, of the other color.');
      take(); dest.push(...cards);
    }
    p.moves++;
    autoHome(p);
  },
  redact(p) {
    return { kind: 'freecell', moves: p.moves, tab: p.tab.map((t) => t.map(redactCard)), cells: p.cells.map((c) => (c ? redactCard(c) : null)), found: redactFound(p), max: maxRun(p, false) };
  },
  result(p) { const h = homeCount(p); return { solved: h === 52, prog: h, of: 52, label: `${h} of 52 cards home` }; },
  hint(p, seen) { return cardHint(p, 'freecell', this, seen); },
  key: positionKey,
  value: (p) => layoutValue(p, 'freecell'),
  /** No move at all, not even into a free cell: the deal ends kindly, as a stuck Klondike does. */
  stuck(p) { return homeCount(p) < 52 && !cardMoves(p, 'freecell', true).length; },
  par: () => 360,
};

// ------------------------------------------------------------------ Spider
const SPIDER_SUITS = { 1: ['S'], 2: ['S', 'H'], 4: SUITS };

function clearSets(p) {
  for (const t of p.tab) {
    if (t.length < 13) continue;
    const i = t.length - 13;
    if (t[i].r === 'K' && suitRun(t, i)) { const set = t.splice(i, 13); p.sets.push(set[0].s); }
  }
  flipTops(p);
}

/**
 * A new row needs every column filled, unless there are fewer cards on the table than columns (a common house rule;
 * round 25, Dave: 5 of 8 runs done, 9 cards on 10 columns and 3 rows left, and no way to deal).
 */
function spiderCanDeal(p) {
  const tab = p.tab;
  if (tab.every((t) => t.length)) return true;
  return tab.reduce((n, t) => n + t.length, 0) < tab.length;
}

const spider = {
  id: 'spider',
  deal(seed, opts = {}) {
    const rand = seeded(seed);
    const suits = SPIDER_SUITS[Number(opts.suits)] ? Number(opts.suits) : 1;
    const d = deck(rand, 8 / SPIDER_SUITS[suits].length, SPIDER_SUITS[suits]);
    const tab = Array.from({ length: 10 }, (_, i) => d.splice(0, i < 4 ? 6 : 5));
    for (const t of tab) top(t).up = true;
    return { kind: 'spider', suits, tab, stock: d, sets: [], moves: 0 };
  },
  apply(p, mv) {
    if (mv.t === 'deal') {
      if (!p.stock.length) fail('No more rows to deal.');
      if (!spiderCanDeal(p)) fail('Fill every empty column before you deal a new row.');
      for (const t of p.tab) { const c = p.stock.pop(); c.up = true; t.push(c); }
      p.moves++;
      clearSets(p);
      return;
    }
    if (mv.t !== 'mv') fail('Unknown move.');
    const n = Math.max(1, Math.floor(Number(mv.n) || 1));
    const t = col(p, mv.from);
    if (n > t.length || !suitRun(t, t.length - n)) fail('You can move cards together only when they are the same suit and in order.');
    const dest = col(p, mv.to);
    if (mv.from === mv.to) fail('Pick a different column.');
    const c = t[t.length - n];
    if (dest.length && val(top(dest)) !== val(c) + 1) fail('Put it on a card one higher (any suit).');
    dest.push(...t.splice(t.length - n, n));
    p.moves++;
    clearSets(p);
  },
  redact(p) {
    return { kind: 'spider', suits: p.suits, moves: p.moves, tab: p.tab.map((t) => t.map(redactCard)), stock: p.stock.length / 10, sets: p.sets };
  },
  result(p) {
    const up = p.tab.reduce((n, t) => n + t.filter((c) => c.up).length, 0);
    return { solved: p.sets.length === 8, prog: p.sets.length * 200 + up, of: 8, label: `${p.sets.length} of 8 runs done` };
  },
  hint(p, seen) { return cardHint(p, 'spider', this, seen); },
  key: positionKey,
  value: (p) => layoutValue(p, 'spider'),
  par: (o = {}) => ({ 1: 420, 2: 720, 4: 1200 })[Number(o.suits) || 1] || 420,
};

// ------------------------------------------------------------------ hints and legal moves
/** Every legal move from a visible (or full) state, best first. */
function cardMoves(p, kind, all = false) {
  const out = [];
  const T = p.tab;
  const facedownUnder = (t, i) => i > 0 && (!t[i - 1].up || t[i - 1].back);
  const homeOk = (c) => c && !c.back && c.up !== false && val(c) === (p.found[c.s]?.n ?? p.found[c.s]?.length ?? 0) + 1;
  if (kind !== 'spider') {
    // Home moves first.
    T.forEach((t, i) => { if (t.length && homeOk(top(t))) out.push({ score: 100 + (facedownUnder(t, t.length - 1) ? 20 : 0), mv: { t: 'mv', from: `t${i}`, n: 1, to: 'f' } }); });
    if (kind === 'klondike' && p.waste?.length && homeOk(top(p.waste))) out.push({ score: 95, mv: { t: 'mv', from: 'w', n: 1, to: 'f' } });
    (p.cells || []).forEach((c, i) => { if (c && homeOk(c)) out.push({ score: 98, mv: { t: 'mv', from: `c${i}`, n: 1, to: 'f' } }); });
  }
  const free = (p.cells || []).filter((c) => !c).length;
  const empties = T.filter((t) => !t.length).length;
  T.forEach((t, i) => {
    for (let k = t.length - 1; k >= 0; k--) {
      const ok = kind === 'spider' ? suitRun(t, k) : altRun(t, k);
      if (!ok) break;
      const n = t.length - k, c = t[k];
      T.forEach((d, j) => {
        if (i === j) return;
        if (kind === 'freecell' && n > (free + 1) * 2 ** Math.max(0, empties - (d.length ? 0 : 1))) return;
        if (!d.length) {
          if (kind === 'klondike' && c.r !== 'K') return;
          if (k === 0) return; // moving a whole column to an empty one does nothing
          out.push({ score: facedownUnder(t, k) ? 40 : kind === 'freecell' ? 8 : 5, mv: { t: 'mv', from: `t${i}`, n, to: `t${j}` } });
          return;
        }
        const tp = top(d);
        if (kind === 'spider') {
          if (val(tp) !== val(c) + 1) return;
          const same = tp.s === c.s;
          const noGain = k > 0 && !facedownUnder(t, k) && t[k - 1].up && val(t[k - 1]) === val(c) + 1 && (t[k - 1].s === c.s || !same);
          if (noGain && !all) return;
          out.push({ score: noGain ? -1 : (facedownUnder(t, k) ? 50 : k === 0 ? 45 : 10) + (same ? 30 : 0), mv: { t: 'mv', from: `t${i}`, n, to: `t${j}` } });
        } else if (fitsAlt(d, c)) {
          const noGain = k > 0 && !facedownUnder(t, k) && kind === 'klondike'; // just shuffling between columns
          if (noGain && !all) return;
          out.push({ score: noGain ? -1 : facedownUnder(t, k) ? 60 : k === 0 ? 50 : 12, mv: { t: 'mv', from: `t${i}`, n, to: `t${j}` } });
        }
      });
    }
  });
  if (kind === 'klondike' && p.waste?.length) {
    const c = top(p.waste);
    T.forEach((d, j) => { if ((!d.length && c.r === 'K') || (d.length && fitsAlt(d, c))) out.push({ score: 30, mv: { t: 'mv', from: 'w', n: 1, to: `t${j}` } }); });
  }
  if (kind === 'freecell') {
    // A card in a free cell back down onto a column frees the cell (round 25, Grandma: the hint filled all four cells
    // and never took a card back out, then gave up at move 24).
    (p.cells || []).forEach((c, i) => {
      if (!c || c.back) return;
      T.forEach((d, j) => {
        if (!d.length) out.push({ score: 6, mv: { t: 'mv', from: `c${i}`, n: 1, to: `t${j}` } });
        else if (fitsAlt(d, c)) out.push({ score: 55, mv: { t: 'mv', from: `c${i}`, n: 1, to: `t${j}` } });
      });
    });
    if (free) T.forEach((t, i) => { if (t.length) out.push({ score: 2, mv: { t: 'mv', from: `t${i}`, n: 1, to: 'c' } }); });
  }
  if (kind === 'klondike' && ((typeof p.stock === 'number' ? p.stock : p.stock.length) || (p.wasteCount ?? p.waste.length) > 1)) out.push({ score: 1, mv: { t: 'draw' } });
  if (kind === 'spider' && (typeof p.stock === 'number' ? p.stock : p.stock.length) && spiderCanDeal(p)) out.push({ score: 0, mv: { t: 'deal' } });
  return out.sort((a, b) => b.score - a.score).map((x) => x.mv);
}

/**
 * Where the cards are, as a short text: the same layout gives the same key, whatever the move count. Free cells are
 * sorted, since which cell holds a card changes nothing.
 */
function positionKey(p) {
  const cs = (a) => a.map((c) => (c ? `${c.r}${c.s}${c.up === false || c.back ? '-' : ''}` : '.')).join(',');
  const found = SUITS.map((s) => p.found?.[s]?.length ?? 0).join(',');
  const cells = p.cells ? cs(p.cells.filter(Boolean)).split(',').sort().join(',') : '';
  return [p.tab.map(cs).join('|'), cells, found, cs(p.stock || []), cs(p.waste || []), (p.sets || []).length].join('/');
}

/**
 * How well a FreeCell or Spider layout is going: cards home (or runs done) count most, then cards turned face up,
 * then room to work (free cells, empty columns), then how buried the cards that go home next are (FreeCell) or how
 * many cards sit in order on their own suit (Spider).
 */
function layoutValue(p, kind) {
  if (kind === 'spider') {
    let up = 0, suited = 0, ordered = 0;
    for (const t of p.tab) {
      for (let i = 0; i < t.length; i++) {
        if (t[i].up) up++;
        if (i && t[i].up && t[i - 1].up && val(t[i - 1]) === val(t[i]) + 1) { ordered++; if (t[i - 1].s === t[i].s) suited++; }
      }
    }
    const empty = p.tab.filter((t) => !t.length).length;
    return p.sets.length * 10000 + up * 300 + suited * 40 + ordered * 10 + empty * 60;
  }
  const home = homeCount(p);
  const free = p.cells.filter((c) => !c).length;
  const empty = p.tab.filter((t) => !t.length).length;
  // Cards on top of each suit's next card to go home.
  let buried = 0;
  for (const s of SUITS) {
    const want = p.found[s].length + 1;
    if (want > 13) continue;
    for (const t of p.tab) { const i = t.findIndex((c) => c.s === s && val(c) === want); if (i >= 0) buried += t.length - 1 - i; }
  }
  let ordered = 0;
  for (const t of p.tab) for (let i = t.length - 1; i > 0 && red(t[i]) !== red(t[i - 1]) && val(t[i - 1]) === val(t[i]) + 1; i--) ordered++;
  return home * 1000 + free * 60 + empty * 120 - buried * 25 + ordered * 8;
}

/**
 * FreeCell and Spider: look a few moves ahead (a bounded search, never through a layout this game has had) for the
 * best layout in reach, and hint the first move toward it. Only a move toward a better layout than now is offered.
 */
function planHint(p, kind, engine, seen, budget = kind === 'spider' ? 400 : 1500) {
  const v0 = layoutValue(p, kind);
  // Aim past the best layout this game has reached, not just past now: after a step back to dig, the hint heads for
  // somewhere really better, never round a ring of small ups and downs (round 24, Spider shuffling empty columns).
  const aim = Math.max(v0, seen.record ?? v0);
  const visited = new Set([positionKey(p)]);
  // Best-first: always grow the most promising layout found so far, so the search can dig several moves deep.
  const open = [{ p, first: null, v: v0, d: 0 }];
  let best = null, bestV = aim;
  let nodes = 0;
  while (open.length && nodes < budget) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (open[i].v > open[bi].v) bi = i;
    const node = open[bi]; open[bi] = open[open.length - 1]; open.pop();
    if (node.d >= 12) continue;
    for (const mv of cardMoves(node.p, kind)) {
      if (mv.t === 'deal' || nodes >= budget) continue;
      const q = JSON.parse(JSON.stringify(node.p));
      try { engine.apply(q, mv); } catch { continue; }
      const k = positionKey(q);
      if (visited.has(k) || seen.has(k)) continue;
      visited.add(k); nodes++;
      const first = node.first || mv;
      const v = layoutValue(q, kind);
      if (v > bestV) { bestV = v; best = first; }
      open.push({ p: q, first, v, d: node.d + 1 });
    }
  }
  if (best) return best;
  // Nothing better in reach. FreeCell: the least bad move to somewhere new keeps the game going (a card into a free
  // cell to dig); the seen layouts make sure it can't go round in a circle.
  if (kind === 'freecell') {
    let pick = null, pv = -Infinity;
    for (const mv of cardMoves(p, kind)) {
      const q = JSON.parse(JSON.stringify(p));
      try { engine.apply(q, mv); } catch { continue; }
      if (seen.has(positionKey(q))) continue;
      const v = layoutValue(q, kind);
      if (v > pv) { pv = v; pick = mv; }
    }
    return pick;
  }
  // Spider: deal the next row (filling an empty column first, which a deal needs).
  if (kind === 'spider' && p.stock.length) {
    const deal = cardMoves(p, kind).find((m) => m.t === 'deal');
    if (deal) return deal;
    for (const mv of cardMoves(p, kind, true)) {
      if (mv.t !== 'mv' || p.tab[Number(mv.to.slice(1))].length) continue;
      const q = JSON.parse(JSON.stringify(p));
      try { engine.apply(q, mv); } catch { continue; }
      if (!seen.has(positionKey(q))) return mv;
    }
  }
  return null;
}

/**
 * The best move that leads somewhere new (round 24, Grandma's FreeCell: the hint moved the 8♥ between the 9♠ and the
 * 9♣ for 117 moves). seen holds the keys of every layout this game has been in; a move back to one of them is never
 * offered, so a hint-only game always goes forward and ends.
 */
function cardHint(p, kind, engine, seen) {
  const moves = cardMoves(p, kind);
  if (!seen || !engine) return moves[0] || null;
  if (kind === 'freecell') { const mv = freecellPlan(p, engine, seen); if (mv) return mv; }
  // Home moves first, as always.
  const fresh = (mv) => { const q = JSON.parse(JSON.stringify(p)); try { engine.apply(q, mv); } catch { return false; } return !seen.has(positionKey(q)); };
  if (kind !== 'klondike') {
    const home = moves.find((mv) => mv.to === 'f' && fresh(mv));
    if (home) return home;
    return planHint(p, kind, engine, seen);
  }
  return moves.find(fresh) || null;
}

// FreeCell plans: position key -> the next move on the best path found from there. A hint-only game follows one
// plan for many moves without searching again; a step off the plan (or a layout already seen) searches afresh.
const fcPlans = new Map();
const fcClone = (p) => ({ ...p, tab: p.tab.map((t) => t.slice()), cells: p.cells.slice(), found: Object.fromEntries(SUITS.map((s) => [s, p.found[s].slice()])) });

/**
 * FreeCell: a real lookahead (round 25, Grandma: the old short search filled the four free cells within 15 moves and
 * quit at move 24 with 11 cards home). Best-first over layouts, scored on cards home, open free cells and empty
 * columns, until the deal is solved or the budget runs out; the hint is the first move of the best path found, so it
 * prefers going home and keeps a free cell open whenever the plan allows.
 */
function freecellPlan(p, engine, seen, budget = 20000) {
  const fresh = (mv) => { const q = fcClone(p); try { engine.apply(q, mv); } catch { return false; } return !seen.has(positionKey(q)); };
  const k0 = positionKey(p);
  const cached = fcPlans.get(k0);
  if (cached && fresh(cached)) return cached;
  const v0 = layoutValue(p, 'freecell');
  const aim = Math.max(v0, seen.record ?? v0);
  // A binary heap on value: the most promising layout grows first.
  const heap = [];
  const push = (n) => { heap.push(n); let i = heap.length - 1; while (i) { const j = (i - 1) >> 1; if (heap[j].v >= heap[i].v) break; [heap[i], heap[j]] = [heap[j], heap[i]]; i = j; } };
  const pop = () => {
    const out = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last; let i = 0;
      for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l].v > heap[m].v) m = l; if (r < heap.length && heap[r].v > heap[m].v) m = r; if (m === i) break; [heap[i], heap[m]] = [heap[m], heap[i]]; i = m; }
    }
    return out;
  };
  const visited = new Set([k0]);
  const root = { p, key: k0, parent: null, mv: null, v: v0, d: 0 };
  push(root);
  let best = null, nodes = 0;
  while (heap.length && nodes < budget) {
    const node = pop();
    for (const mv of cardMoves(node.p, 'freecell')) {
      const q = fcClone(node.p);
      try { engine.apply(q, mv); } catch { continue; }
      const key = positionKey(q);
      if (visited.has(key) || seen.has(key)) continue;
      visited.add(key); nodes++;
      // A small cost per move keeps paths short and stops the search wandering.
      const home = homeCount(q);
      const n = { p: q, key, parent: node, mv, v: layoutValue(q, 'freecell') - (node.d + 1) * 2, d: node.d + 1, home };
      if (!best || n.v > best.v || home === 52) best = n;
      if (home === 52) { heap.length = 0; break; }
      push(n);
    }
  }
  if (!best || (best.home < 52 && layoutValue(best.p, 'freecell') <= aim)) return null;
  if (fcPlans.size > 20000) fcPlans.clear();
  let first = null;
  for (let n = best; n.parent; n = n.parent) { fcPlans.set(n.parent.key, n.mv); first = n.mv; }
  return first;
}

/** Where a tapped card (or run) should go: home first, then the best column. */
function bestDrop(p, kind, from, n) {
  return cardMoves(p, kind, true).find((m) => m.t === 'mv' && m.from === from && m.n === n) || null;
}

// Shared with the other patience games (public/solo-patience.js).

return { RANKS, SUITS, val, red, klondike, maxRun, freecell, spiderCanDeal, spider, cardMoves, positionKey, bestDrop, deck, canHome, fitsAlt, flipTops, autoHome, homeCount, emptyFound, redactCard, redactFound };
})();

// ---- public/solo-patience.js
const __m5 = (() => {
const { SoloError, seeded } = __m3;
const { SUITS, val, red, deck, canHome, fitsAlt, flipTops, autoHome, homeCount, emptyFound, redactCard, redactFound, positionKey } = __m4;
// More card solitaires: Pyramid, TriPeaks, Golf Solitaire, Clock, Aces Up, Yukon, Forty Thieves and Accordion.
// Shared by the server and the phones, like solo-cards.js (same card shape, same engine shape).
// Rules were checked against two sources each (Wikipedia plus BVS Solitaire, KDE Patience, PySolFC or
// semicolon.com); the choices where sources differ are noted at each game.

const top = (a) => a[a.length - 1];
const fail = (m) => { throw new SoloError(m); };
const clone = (p) => JSON.parse(JSON.stringify(p));
const face = (c) => ({ id: c.id, r: c.r, s: c.s, up: true });
const SYM = { S: '♠', H: '♥', D: '♦', C: '♣' };
const say = (c) => `${c.r}${SYM[c.s]}`;
const count = (x) => (typeof x === 'number' ? x : x.length);
const hidden = (c) => !c || c.back || c.up === false;

/**
 * Look a few moves ahead for a better layout and give the first move toward it (the same idea as FreeCell's and
 * Spider's hints). E has moves, apply, key and value; seen holds every layout this game has had, so a hint never
 * leads back to one.
 */
function searchHint(p, E, seen, budget = 500, depth = 10) {
  const v0 = E.value(p);
  const aim = Math.max(v0, seen?.record ?? v0);
  const visited = new Set([E.key(p)]);
  const open = [{ p, first: null, v: v0, d: 0 }];
  let best = null, bestV = aim, nodes = 0;
  while (open.length && nodes < budget) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (open[i].v > open[bi].v) bi = i;
    const node = open[bi]; open[bi] = open[open.length - 1]; open.pop();
    if (node.d >= depth) continue;
    for (const mv of E.moves(node.p, true)) {
      if (mv.t === 'draw' || mv.t === 'deal' || nodes >= budget) continue;
      const q = clone(node.p);
      try { E.apply(q, mv); } catch { continue; }
      const k = E.key(q);
      if (visited.has(k) || seen?.has(k)) continue;
      visited.add(k); nodes++;
      const first = node.first || mv;
      const v = E.value(q) - (node.d + 1);
      if (v > bestV) { bestV = v; best = first; }
      open.push({ p: q, first, v, d: node.d + 1 });
    }
  }
  return best;
}

/** The first move in the list that leads to a layout this game has not had. */
function freshMove(p, E, seen, moves) {
  for (const mv of moves) {
    const q = clone(p);
    try { E.apply(q, mv); } catch { continue; }
    if (!seen || !seen.has(E.key(q))) return mv;
  }
  return null;
}

/**
 * No more moves, for sure: every layout that can still be reached has been looked at and none of them gets
 * anywhere (gain says how far a layout has got). Gives false when there are too many layouts to be sure.
 */
function deadEnd(p, E, gain, cap = 600) {
  const g0 = gain(p);
  const visited = new Set([E.key(p)]);
  const open = [p];
  let nodes = 0;
  while (open.length) {
    const cur = open.pop();
    for (const mv of E.moves(cur, true)) {
      const q = clone(cur);
      try { E.apply(q, mv); } catch { continue; }
      if (gain(q) > g0) return false;
      const k = E.key(q);
      if (visited.has(k)) continue;
      if (++nodes > cap) return false;
      visited.add(k); open.push(q);
    }
  }
  return true;
}

// ------------------------------------------------------------------ Pyramid
// 28 cards in a pyramid of seven rows, 24 in the draw pile. Two open cards that add up to 13 go away together; a
// king goes alone. Open cards: pyramid cards with nothing on them, the top of the draw pile and the top of the
// turned pile (Wikipedia). Sources differ on turns through the draw pile (Wikipedia's base game: one; BVS Solitaire:
// three) and on the goal (every card, or Wikipedia's "Relaxed Pyramid": only the pyramid). Both are here as levels.
const pyrIndex = (r, c) => (r * (r + 1)) / 2 + c;
const pyrRow = (i) => { let r = 0; while (pyrIndex(r + 1, 0) <= i) r++; return r; };
function pyrOpen(pyr, i) {
  if (!pyr[i]) return false;
  const r = pyrRow(i);
  if (r === 6) return true;
  const c = i - pyrIndex(r, 0);
  return !pyr[pyrIndex(r + 1, c)] && !pyr[pyrIndex(r + 1, c + 1)];
}
const pyrStockTop = (p) => (Array.isArray(p.stock) ? top(p.stock) : p.stockTop) || null;
function pyrAt(p, at) {
  if (at === 's') return pyrStockTop(p);
  if (at === 'w') return top(p.waste) || null;
  const m = /^p(\d+)$/.exec(String(at));
  const i = m ? Number(m[1]) : -1;
  return i >= 0 && i < 28 && pyrOpen(p.pyr, i) ? p.pyr[i] : null;
}
const pyrCanTurn = (p) => count(p.stock) > 0 || ((p.wasteCount ?? p.waste.length) > 0 && p.pass < p.passes);

function pyramidMoves(p) {
  const out = [];
  const spots = [];
  for (let i = 0; i < 28; i++) if (pyrOpen(p.pyr, i)) spots.push([`p${i}`, p.pyr[i]]);
  if (pyrStockTop(p)) spots.push(['s', pyrStockTop(p)]);
  if (top(p.waste)) spots.push(['w', top(p.waste)]);
  const inPyr = (at) => at[0] === 'p';
  for (let a = 0; a < spots.length; a++) {
    const [at, c] = spots[a];
    if (val(c) === 13) { out.push({ score: inPyr(at) ? 100 : 60, mv: { t: 'pair', a: at } }); continue; }
    for (let b = a + 1; b < spots.length; b++) {
      const [bt, d] = spots[b];
      if (val(c) + val(d) !== 13) continue;
      const n = (inPyr(at) ? 1 : 0) + (inPyr(bt) ? 1 : 0);
      out.push({ score: n === 2 ? 90 : n === 1 ? 70 : 20, mv: { t: 'pair', a: at, b: bt } });
    }
  }
  if (pyrCanTurn(p)) out.push({ score: 1, mv: { t: 'draw' } });
  return out.sort((x, y) => y.score - x.score).map((x) => x.mv);
}

const pyramid = {
  id: 'pyramid',
  deal(seed, opts = {}) {
    const d = deck(seeded(seed)).map((c) => ({ ...c, up: true }));
    const classic = opts.level === 'classic';
    return { kind: 'pyramid', level: classic ? 'classic' : 'easy', pyr: d.splice(0, 28), stock: d, waste: [], pass: 1, passes: classic ? 1 : 3, gone: 0, moves: 0 };
  },
  apply(p, mv) {
    if (mv.t === 'draw') {
      if (p.stock.length) p.waste.push(p.stock.pop());
      else if (p.waste.length && p.pass < p.passes) { p.stock = p.waste.reverse(); p.waste = []; p.pass++; }
      else fail(p.waste.length ? 'No more turns through the draw pile.' : 'The draw pile is empty.');
      p.moves++;
      return;
    }
    if (mv.t !== 'pair') fail('Unknown move.');
    const a = pyrAt(p, mv.a);
    if (!a) fail('That card is covered. Clear the cards on it first.');
    const take = (at) => { if (at === 's') p.stock.pop(); else if (at === 'w') p.waste.pop(); else p.pyr[Number(at.slice(1))] = null; };
    if (mv.b == null) {
      if (val(a) !== 13) fail('Only a king goes alone. Pick two cards that add up to 13.');
      take(mv.a); p.gone++; p.moves++;
      return;
    }
    if (mv.a === mv.b) fail('Pick two different cards.');
    const b = pyrAt(p, mv.b);
    if (!b) fail('That card is covered. Clear the cards on it first.');
    if (val(a) + val(b) !== 13) fail(`${say(a)} and ${say(b)} make ${val(a) + val(b)}, not 13.`);
    take(mv.a); take(mv.b); p.gone += 2; p.moves++;
  },
  redact(p) {
    return {
      kind: 'pyramid', level: p.level, moves: p.moves, pass: p.pass, passes: p.passes, gone: p.gone,
      pyr: p.pyr.map((c) => (c ? face(c) : null)), stock: p.stock.length, stockTop: p.stock.length ? face(top(p.stock)) : null,
      waste: p.waste.slice(-2).map(face), wasteCount: p.waste.length,
    };
  },
  result(p) {
    if (p.level === 'classic') return { solved: p.gone === 52, prog: p.gone, of: 52, label: `${p.gone} of 52 cleared`, stuckLabel: `${p.gone} of 52 cards cleared` };
    const got = 28 - p.pyr.filter(Boolean).length;
    return { solved: got === 28, prog: got, of: 28, label: `${got} of 28 cleared`, stuckLabel: `${got} of 28 pyramid cards cleared` };
  },
  hint(p) { return pyramidMoves(p)[0] || null; },
  /** No pair now, and none on any turn through the draw pile that is left. */
  stuck(p) {
    if (this.result(p).solved) return false;
    const q = clone(p);
    for (let i = 0; i < 200; i++) {
      const ms = pyramidMoves(q);
      if (ms.some((m) => m.t === 'pair')) return false;
      if (!ms.length) return true;
      this.apply(q, { t: 'draw' });
    }
    return false;
  },
  par: () => 180,
};

// ------------------------------------------------------------------ TriPeaks
// Three peaks: rows of 3, 6 and 9 face-down cards over a face-up row of 10; one card starts the turned pile and 23
// are the draw pile. A card with nothing on it goes onto the turned pile when it is one higher or one lower, any
// suit. Ace and king are next to each other (semicolon.com and the TriPeaks project page; Wikipedia does not say).
// Score (semicolon.com, verified there): 1 for the first card of a run, 2 for the next, and so on; turning a card
// from the draw pile costs 5 and starts the run again; 15 for the first peak, 15 for the second, 30 for the third.
const TP_ROWS = [3, 6, 9, 10];
/** The cards that lie on card i (it is open when both are gone). */
function tpKids(i) {
  if (i < 3) return [3 + 2 * i, 4 + 2 * i];
  if (i < 9) { const j = i - 3, k = Math.floor(j / 2), m = j % 2; return [9 + k * 3 + m, 10 + k * 3 + m]; }
  if (i < 18) return [18 + (i - 9), 19 + (i - 9)];
  return [];
}
const tpOpen = (tab, i) => !!tab[i] && tpKids(i).every((k) => !tab[k]);
const nextTo = (a, b, wrap) => { const d = Math.abs(val(a) - val(b)); return d === 1 || (wrap && d === 12); };

/** The longest run of plays from here, counting only cards that are face up now. */
function bestChain(vals, kids, openAt, cur, wrap, budget = { n: 4000 }) {
  let best = 0;
  for (const i of openAt(vals)) {
    const v = vals[i];
    if (v == null || v < 0) continue;
    const d = Math.abs(v - cur);
    if (!(d === 1 || (wrap && d === 12))) continue;
    if (budget.n-- <= 0) return best + 1;
    const keep = vals[i]; vals[i] = null;
    const got = 1 + bestChain(vals, kids, openAt, v, wrap, budget);
    vals[i] = keep;
    if (got > best) best = got;
  }
  return best;
}

function tripeaksMoves(p) {
  const out = [];
  const w = top(p.waste);
  const vals = p.tab.map((c) => (!c ? null : hidden(c) ? -1 : val(c)));
  const openAt = (vs) => { const o = []; for (let i = 0; i < 28; i++) if (vs[i] != null && tpKids(i).every((k) => vs[k] == null)) o.push(i); return o; };
  for (const i of openAt(vals)) {
    const c = p.tab[i];
    if (hidden(c) || !nextTo(c, w, true)) continue;
    const keep = vals[i]; vals[i] = null;
    const chain = 1 + bestChain(vals, tpKids, openAt, val(c), true);
    vals[i] = keep;
    // A longer run first; between equal runs, the card that uncovers a hidden one.
    const opens = [0, 1, 2].concat([...Array(15).keys()].map((k) => k + 3)).filter((k) => p.tab[k] && hidden(p.tab[k]) && tpKids(k).includes(i) && tpKids(k).every((x) => x === i || !p.tab[x])).length;
    out.push({ score: 10 + chain * 10 + opens * 3 + (i < 3 ? 5 : 0), mv: { t: 'play', i } });
  }
  if (count(p.stock)) out.push({ score: 1, mv: { t: 'draw' } });
  return out.sort((x, y) => y.score - x.score).map((x) => x.mv);
}

const tripeaks = {
  id: 'tripeaks',
  deal(seed) {
    const d = deck(seeded(seed));
    const tab = d.splice(0, 28);
    tab.forEach((c, i) => { c.up = i >= 18; });
    const first = d.pop(); first.up = true;
    for (const c of d) c.up = true;
    return { kind: 'tripeaks', tab, stock: d, waste: [first], streak: 0, score: 0, peaks: 0, moves: 0 };
  },
  apply(p, mv) {
    if (mv.t === 'draw') {
      if (!p.stock.length) fail('The draw pile is empty.');
      p.waste.push(p.stock.pop()); p.streak = 0; p.score -= 5; p.moves++;
      return;
    }
    if (mv.t !== 'play') fail('Unknown move.');
    const i = Math.floor(Number(mv.i));
    const c = p.tab[i];
    if (!c) fail('Pick a card.');
    if (!tpOpen(p.tab, i) || !c.up) fail('That card is covered. Clear the cards on it first.');
    const w = top(p.waste);
    if (!nextTo(c, w, true)) fail(`The ${say(c)} is not one higher or one lower than the ${say(w)}.`);
    p.tab[i] = null; p.waste.push(c);
    p.streak++; p.score += p.streak;
    if (i < 3) { p.peaks++; p.score += p.peaks === 3 ? 30 : 15; }
    for (let k = 0; k < 18; k++) if (p.tab[k] && !p.tab[k].up && tpOpen(p.tab, k)) p.tab[k].up = true;
    p.moves++;
  },
  redact(p) {
    return {
      kind: 'tripeaks', moves: p.moves, streak: p.streak, score: p.score, peaks: p.peaks,
      tab: p.tab.map((c) => (c ? redactCard(c) : null)), stock: p.stock.length, waste: p.waste.slice(-2).map(face), wasteCount: p.waste.length,
    };
  },
  result(p) {
    const got = 28 - p.tab.filter(Boolean).length;
    return { solved: got === 28, prog: got, of: 28, label: `${got} of 28 cleared`, stuckLabel: `${got} of 28 cards cleared · ${p.score} ${Math.abs(p.score) === 1 ? 'point' : 'points'}`, score: p.score };
  },
  hint(p) { return tripeaksMoves(p)[0] || null; },
  stuck(p) { return p.tab.some(Boolean) && !tripeaksMoves(p).length; },
  par: () => 150,
};

// ------------------------------------------------------------------ Golf Solitaire
// Seven columns of five face-up cards, one card to start the turned pile, 16 in the draw pile. The last card of a
// column goes onto the turned pile when it is one higher or one lower, any suit. Classic rules (Wikipedia): no going
// around the corner, and nothing goes on a king. The "King and ace touch" option (Wikipedia's Putt Putt) joins them.
// Score: one for every card left in the columns; none left wins.
function golfMoves(p) {
  const out = [];
  const w = top(p.waste);
  const stops = !p.wrap && val(w) === 13;
  const vals = p.tab.map((t) => t.map(val));
  const flat = []; const base = [];
  vals.forEach((t) => { base.push(flat.length); flat.push(...t); });
  const lens = vals.map((t) => t.length);
  // The longest run from here: taking a card shortens its column.
  const chainFrom = (cur, budget) => {
    if (!p.wrap && cur === 13) return 0;
    let best = 0;
    for (let i = 0; i < 7; i++) {
      if (!lens[i]) continue;
      const v = flat[base[i] + lens[i] - 1];
      const d = Math.abs(v - cur);
      if (!(d === 1 || (p.wrap && d === 12))) continue;
      if (budget.n-- <= 0) return best + 1;
      lens[i]--;
      const got = 1 + chainFrom(v, budget);
      lens[i]++;
      if (got > best) best = got;
    }
    return best;
  };
  if (!stops) {
    p.tab.forEach((t, i) => {
      const c = top(t);
      if (!c || !nextTo(c, w, !!p.wrap)) return;
      lens[i]--;
      const chain = 1 + chainFrom(val(c), { n: 4000 });
      lens[i]++;
      out.push({ score: 10 + chain * 10 + t.length, mv: { t: 'play', i } });
    });
  }
  if (count(p.stock)) out.push({ score: 1, mv: { t: 'draw' } });
  return out.sort((x, y) => y.score - x.score).map((x) => x.mv);
}

const golf = {
  id: 'golf-solitaire',
  deal(seed, opts = {}) {
    const d = deck(seeded(seed)).map((c) => ({ ...c, up: true }));
    const tab = Array.from({ length: 7 }, () => d.splice(0, 5));
    const first = d.pop();
    return { kind: 'golf', wrap: opts.corner === 'wrap', tab, stock: d, waste: [first], moves: 0 };
  },
  apply(p, mv) {
    if (mv.t === 'draw') {
      if (!p.stock.length) fail('The draw pile is empty.');
      p.waste.push(p.stock.pop()); p.moves++;
      return;
    }
    if (mv.t !== 'play') fail('Unknown move.');
    const t = p.tab[Math.floor(Number(mv.i))];
    if (!t || !t.length) fail('Pick a column with cards in it.');
    const c = top(t), w = top(p.waste);
    if (!p.wrap && val(w) === 13) fail('Nothing goes on a king. Turn over a new card.');
    if (!nextTo(c, w, p.wrap)) fail(`The ${say(c)} is not one higher or one lower than the ${say(w)}.`);
    p.waste.push(t.pop()); p.moves++;
  },
  redact(p) {
    return { kind: 'golf', wrap: p.wrap, moves: p.moves, tab: p.tab.map((t) => t.map(face)), stock: p.stock.length, waste: p.waste.slice(-2).map(face), wasteCount: p.waste.length };
  },
  result(p) {
    const left = p.tab.reduce((n, t) => n + t.length, 0);
    const text = left ? `${left} ${left === 1 ? 'card' : 'cards'} left` : 'All clear';
    return { solved: left === 0, prog: 35 - left, of: 35, label: text, stuckLabel: text };
  },
  hint(p) { return golfMoves(p)[0] || null; },
  stuck(p) { return p.tab.some((t) => t.length) && !golfMoves(p).length; },
  par: () => 120,
};

// ------------------------------------------------------------------ Clock
// Twelve piles of four face-down cards around a clock and four in the middle. Turn the top card of the middle pile
// and put it face up under the pile for its number (ace at 1, jack at 11, queen at 12, kings in the middle), then
// turn the top card of that pile. You win when every card is turned before the fourth king shows (1 game in 13).
const clockSpot = (c) => val(c) - 1; // 0..11 around the clock, 12 the middle
const HOURS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
const clockName = (i) => (i === 12 ? 'the middle' : `${HOURS[i]} o'clock`);

const clockGame = {
  id: 'clock',
  deal(seed) {
    const d = deck(seeded(seed));
    const piles = Array.from({ length: 13 }, () => d.splice(0, 4));
    const cur = piles[12].pop(); cur.up = true;
    return { kind: 'clock', piles, up: Array.from({ length: 13 }, () => []), cur, from: 12, turned: 0, moves: 0 };
  },
  apply(p, mv) {
    if (mv.t !== 'put') fail('Unknown move.');
    if (!p.cur) fail('The fourth king is out: this game is over.');
    const to = Math.floor(Number(mv.to));
    const want = clockSpot(p.cur);
    if (to !== want) fail(want === 12 ? 'A king goes in the middle.' : `The ${say(p.cur)} goes at ${clockName(want)}.`);
    p.up[to].push(p.cur); p.turned++; p.moves++;
    if (p.piles[to].length) { p.cur = p.piles[to].pop(); p.cur.up = true; p.from = to; } else { p.cur = null; p.from = to; }
  },
  redact(p) {
    return { kind: 'clock', moves: p.moves, turned: p.turned, piles: p.piles.map((x) => x.length), up: p.up.map((x) => x.map(face)), cur: p.cur ? face(p.cur) : null, from: p.from };
  },
  result(p) {
    return { solved: p.turned === 52, prog: p.turned, of: 52, label: `${p.turned} of 52 turned`, stuckLabel: `${p.turned} of 52 cards turned` };
  },
  hint(p) { return p.cur ? { t: 'put', to: clockSpot(p.cur) } : null; },
  stuck(p) { return !p.cur && p.turned < 52; },
  par: () => 120,
};

// ------------------------------------------------------------------ Aces Up
// Four piles, one card each to start. When two top cards share a suit, the lower one goes away (aces are high). Any
// top card may move into an empty pile. Tap the draw pile to deal four more, one on each pile. You win with only the
// four aces left (Wikipedia; KDE Patience: "On a free pile you can move every other card on top of a pile").
const high = (c) => (val(c) === 1 ? 14 : val(c));
const beaten = (p, i) => { const c = top(p.tab[i]); return !!c && p.tab.some((t, j) => j !== i && t.length && top(t).s === c.s && high(top(t)) > high(c)); };

function acesMoves(p) {
  const out = [];
  p.tab.forEach((t, i) => { if (beaten(p, i)) out.push({ score: 100 + (14 - high(top(t))), mv: { t: 'drop', i } }); });
  const empty = p.tab.findIndex((t) => !t.length);
  if (empty >= 0) p.tab.forEach((t, i) => { if (t.length > 1) out.push({ score: 20 + high(top(t)), mv: { t: 'mv', from: `t${i}`, n: 1, to: `t${empty}` } }); });
  if (count(p.stock)) out.push({ score: 1, mv: { t: 'deal' } });
  return out.sort((x, y) => y.score - x.score).map((x) => x.mv);
}

/** The most cards that can still go away before the next deal, and the first move toward it. */
function acesPlan(p, depth = 0) {
  let best = { n: 0, mv: null };
  for (const mv of acesMoves(p)) {
    if (mv.t === 'deal') continue;
    const q = { ...p, tab: p.tab.map((t) => t.slice()) };
    if (mv.t === 'drop') q.tab[mv.i].pop(); else q.tab[Number(mv.to[1])].push(q.tab[Number(mv.from[1])].pop());
    const got = (mv.t === 'drop' ? 1 : 0) + (depth < 12 ? acesPlan(q, depth + 1).n : 0);
    // A drop is never wrong; between moves into the empty pile, the one that clears the most, then the higher card.
    if (mv.t === 'drop') return { n: got, mv };
    if (!best.mv || got > best.n) best = { n: got, mv };
  }
  return best;
}

const acesUp = {
  id: 'aces-up',
  deal(seed) {
    const d = deck(seeded(seed)).map((c) => ({ ...c, up: true }));
    return { kind: 'acesup', tab: Array.from({ length: 4 }, () => [d.pop()]), stock: d, gone: 0, moves: 0 };
  },
  apply(p, mv) {
    if (mv.t === 'deal') {
      if (!p.stock.length) fail('The draw pile is empty.');
      for (const t of p.tab) t.push(p.stock.pop());
      p.moves++;
      return;
    }
    if (mv.t === 'drop') {
      const i = Math.floor(Number(mv.i));
      const t = p.tab[i];
      if (!t || !t.length) fail('Pick a pile with cards in it.');
      const c = top(t);
      if (!beaten(p, i)) fail(`The ${say(c)} stays: no higher ${SYM[c.s]} is showing.`);
      t.pop(); p.gone++; p.moves++;
      return;
    }
    if (mv.t !== 'mv') fail('Unknown move.');
    const from = p.tab[Number(/^t(\d)$/.exec(mv.from || '')?.[1] ?? -1)], to = p.tab[Number(/^t(\d)$/.exec(mv.to || '')?.[1] ?? -1)];
    if (!from || !to || from === to) fail('Pick a pile.');
    if (!from.length) fail('That pile is empty.');
    if (to.length) fail('A card can only move to an empty pile.');
    if (from.length === 1) fail('That card is already alone in its pile.');
    to.push(from.pop()); p.moves++;
  },
  redact(p) { return { kind: 'acesup', moves: p.moves, gone: p.gone, tab: p.tab.map((t) => t.map(face)), stock: p.stock.length }; },
  result(p) {
    return { solved: p.gone === 48, prog: p.gone, of: 48, label: `${p.gone} of 48 cleared`, stuckLabel: `${p.gone} of 48 cards cleared` };
  },
  hint(p) {
    const plan = acesPlan(p);
    if (plan.mv && (plan.mv.t === 'drop' || plan.n > 0 || !count(p.stock))) return plan.mv;
    // Nothing clears from here: an ace (or the highest card) into the empty pile, then deal.
    const ms = acesMoves(p);
    return ms.find((m) => m.t === 'mv') || ms[0] || null;
  },
  /** The draw pile is empty and no card can go away, whatever is moved into the empty piles. */
  stuck(p) {
    if (p.stock.length || p.gone === 48) return false;
    return acesPlan(p).n === 0 && deadEnd(p, { moves: acesMoves, apply: (q, mv) => this.apply(q, mv), key: (q) => q.tab.map((t) => t.map((c) => c.id).join(',')).join('|') }, (q) => q.gone, 2000);
  },
  par: () => 150,
};

// ------------------------------------------------------------------ Yukon
// All 52 cards in seven columns of 1, 6, 7, 8, 9, 10 and 11; the last five of columns two to seven are face up.
// Any face-up card moves with everything on it, onto a card one higher of the other color (the cards on it can be in
// any order). Only a king fills an empty column (KDE Patience, BVS Solitaire). Home piles go up by suit, ace to king.
function yukonMoves(p, all = false) {
  const out = [];
  const T = p.tab;
  const downUnder = (t, k) => k > 0 && hidden(t[k - 1]);
  const homeOk = (c) => c && !hidden(c) && val(c) === (p.found[c.s]?.n ?? p.found[c.s]?.length ?? 0) + 1;
  T.forEach((t, i) => { if (t.length && homeOk(top(t))) out.push({ score: 100 + (downUnder(t, t.length - 1) ? 20 : 0), mv: { t: 'mv', from: `t${i}`, n: 1, to: 'f' } }); });
  T.forEach((t, i) => {
    for (let k = t.length - 1; k >= 0; k--) {
      const c = t[k];
      if (hidden(c)) break;
      const n = t.length - k;
      const settled = k > 0 && !hidden(t[k - 1]) && red(t[k - 1]) !== red(c) && val(t[k - 1]) === val(c) + 1;
      T.forEach((d, j) => {
        if (i === j) return;
        if (!d.length) {
          if (c.r !== 'K' || k === 0) return; // a king that already heads its column gains nothing
          out.push({ score: downUnder(t, k) ? 55 : 14, mv: { t: 'mv', from: `t${i}`, n, to: `t${j}` } });
          return;
        }
        if (!fitsAlt(d, c)) return;
        if (settled && !all) return; // already on a card it fits: only a sideways step
        out.push({ score: settled ? -1 : downUnder(t, k) ? 60 : k === 0 ? 50 : 30 - Math.min(n, 10), mv: { t: 'mv', from: `t${i}`, n, to: `t${j}` } });
      });
    }
  });
  return out.sort((a, b) => b.score - a.score).map((x) => x.mv);
}

function yukonValue(p) {
  let up = 0, settled = 0;
  for (const t of p.tab) for (let k = 0; k < t.length; k++) {
    if (!t[k].up) continue;
    up++;
    if (k > 0 && t[k - 1].up && red(t[k - 1]) !== red(t[k]) && val(t[k - 1]) === val(t[k]) + 1) settled++;
    if (k === 0 && t[k].r === 'K') settled++;
  }
  const down = p.tab.reduce((n, t) => n + t.filter((c) => !c.up).length, 0);
  return homeCount(p) * 1000 - down * 300 + settled * 25 + p.tab.filter((t) => !t.length).length * 40 + up * 0;
}

const yukon = {
  id: 'yukon',
  deal(seed) {
    const d = deck(seeded(seed));
    const sizes = [1, 6, 7, 8, 9, 10, 11];
    const tab = sizes.map((n) => d.splice(0, n));
    tab.forEach((t, i) => t.forEach((c, k) => { c.up = k >= i; })); // column i has i face-down cards (column one: none)
    tab[0][0].up = true;
    return { kind: 'yukon', tab, found: emptyFound(), moves: 0 };
  },
  apply(p, mv) {
    if (mv.t === 'auto') { if (!autoHome(p, true)) fail('No cards can go home right now.'); p.moves++; return; }
    if (mv.t !== 'mv') fail('Unknown move.');
    const n = Math.max(1, Math.floor(Number(mv.n) || 1));
    const m = /^t(\d)$/.exec(mv.from || '');
    const t = m && p.tab[Number(m[1])];
    if (!t) fail('Pick a column.');
    if (n > t.length || !t[t.length - n].up) fail('Only face-up cards can move.');
    const c = t[t.length - n];
    if (mv.to === 'f') {
      if (n !== 1 || !canHome(p, c)) fail(`The ${say(c)} can't go home yet. Each home pile goes up from the ace in one suit, and only the last card of a column can go.`);
      p.found[c.s].push(t.pop());
    } else {
      const dm = /^t(\d)$/.exec(mv.to || '');
      const dest = dm && p.tab[Number(dm[1])];
      if (!dest) fail('Pick a column.');
      if (dest === t) fail('Pick a different column.');
      if (!dest.length && c.r !== 'K') fail('Only a king can go in an empty column.');
      if (!fitsAlt(dest, c)) fail('Put it on a card one higher, of the other color.');
      dest.push(...t.splice(t.length - n, n));
    }
    flipTops(p);
    p.moves++;
    autoHome(p);
  },
  redact(p) { return { kind: 'yukon', moves: p.moves, tab: p.tab.map((t) => t.map(redactCard)), found: redactFound(p) }; },
  result(p) { const h = homeCount(p); return { solved: h === 52, prog: h, of: 52, label: `${h} of 52 cards home` }; },
  moves: yukonMoves,
  key: positionKey,
  value: yukonValue,
  hint(p, seen) {
    const moves = yukonMoves(p);
    if (!seen) return moves[0] || null;
    const home = freshMove(p, this, seen, moves.filter((m) => m.to === 'f'));
    if (home) return home;
    // A quick look ahead first; a longer one only when that finds nothing (digging a card out can take many moves).
    return searchHint(p, this, seen, 400, 8) || searchHint(p, this, seen, 2500, 14) || freshMove(p, this, seen, moves);
  },
  /** No card can ever go home or be turned over again, whatever is moved. */
  stuck(p) {
    if (homeCount(p) === 52) return false;
    const down = (q) => q.tab.reduce((n, t) => n + t.filter((c) => !c.up).length, 0);
    return deadEnd(p, this, (q) => homeCount(q) * 100 - down(q), 500);
  },
  par: () => 480,
};

// ------------------------------------------------------------------ Forty Thieves
// Two decks. Ten columns of four face-up cards (the forty thieves), 64 in the draw pile. One card moves at a time:
// the last card of a column or the top of the turned pile, onto a card one higher of the same suit, or into an empty
// column (any card). Eight home piles go up by suit from ace to king. One turn through the draw pile, no more.
// (Wikipedia; KDE Patience's Forty and Eight page gives the same moves.)
const fLen = (f) => (Array.isArray(f) ? f.length : f.n);
/** Which home pile takes this card: piles 0-3 and 4-7 are spades, hearts, diamonds, clubs. -1 when none does. */
function fortyHome(p, c) {
  if (!c || hidden(c)) return -1;
  const s = SUITS.indexOf(c.s);
  for (const k of [s, s + 4]) if (fLen(p.found[k]) === val(c) - 1) return k;
  return -1;
}
const fitsSuit = (dest, c) => !dest.length || (top(dest).s === c.s && val(top(dest)) === val(c) + 1);
const fortyCount = (p) => p.found.reduce((n, f) => n + fLen(f), 0);

function fortyAuto(p) {
  let again = true;
  while (again) {
    again = false;
    for (const pile of [...p.tab, p.waste]) {
      const c = top(pile);
      if (!c) continue;
      const k = fortyHome(p, c);
      const s = SUITS.indexOf(c.s);
      // Safe when both lower cards of its suit are home already: nothing left could need it in a column.
      if (k < 0 || Math.min(p.found[s].length, p.found[s + 4].length) < val(c) - 1) continue;
      p.found[k].push(pile.pop()); again = true;
    }
  }
}

function fortyMoves(p, all = false) {
  const out = [];
  const T = p.tab;
  const w = top(p.waste);
  T.forEach((t, i) => { if (t.length && fortyHome(p, top(t)) >= 0) out.push({ score: 100, mv: { t: 'mv', from: `t${i}`, n: 1, to: 'f' } }); });
  if (w && fortyHome(p, w) >= 0) out.push({ score: 95, mv: { t: 'mv', from: 'w', n: 1, to: 'f' } });
  const firstEmpty = T.findIndex((t) => !t.length);
  T.forEach((t, i) => {
    const c = top(t);
    if (!c) return;
    const settled = t.length > 1 && t[t.length - 2].s === c.s && val(t[t.length - 2]) === val(c) + 1;
    T.forEach((d, j) => {
      if (i === j) return;
      if (!d.length) {
        if (j !== firstEmpty || t.length === 1) return; // one empty column is as good as another; a lone card stays
        if (settled && !all) return;
        out.push({ score: settled ? -2 : 8, mv: { t: 'mv', from: `t${i}`, n: 1, to: `t${j}` } });
        return;
      }
      if (!fitsSuit(d, c)) return;
      if (settled && !all) return;
      out.push({ score: settled ? -1 : t.length === 1 ? 50 : 30, mv: { t: 'mv', from: `t${i}`, n: 1, to: `t${j}` } });
    });
  });
  if (w) T.forEach((d, j) => {
    if (!d.length) { if (j === firstEmpty) out.push({ score: 6, mv: { t: 'mv', from: 'w', n: 1, to: `t${j}` } }); } else if (fitsSuit(d, w)) out.push({ score: 40, mv: { t: 'mv', from: 'w', n: 1, to: `t${j}` } });
  });
  if (count(p.stock)) out.push({ score: 1, mv: { t: 'draw' } });
  return out.sort((a, b) => b.score - a.score).map((x) => x.mv);
}

function fortyValue(p) {
  let settled = 0;
  for (const t of p.tab) for (let k = 1; k < t.length; k++) if (t[k - 1].s === t[k].s && val(t[k - 1]) === val(t[k]) + 1) settled++;
  // Cards on top of each suit's next card to go home hold everything up.
  let buried = 0;
  for (let k = 0; k < 8; k++) {
    const want = p.found[k].length + 1, s = SUITS[k % 4];
    if (want > 13) continue;
    let least = 99;
    for (const t of p.tab) { const i = t.findIndex((c) => c.s === s && val(c) === want); if (i >= 0) least = Math.min(least, t.length - 1 - i); }
    if (least < 99) buried += least;
  }
  return fortyCount(p) * 1000 + p.tab.filter((t) => !t.length).length * 150 + settled * 20 - buried * 15 - p.waste.length * 30;
}
const fortyKey = (p) => `${p.tab.map((t) => t.map((c) => c.id).join(',')).join('|')}/${p.found.map((f) => f.length).join(',')}/${p.stock.length}/${p.waste.map((c) => c.id).join(',')}`;

const fortyThieves = {
  id: 'forty-thieves',
  deal(seed) {
    const d = deck(seeded(seed), 2).map((c) => ({ ...c, up: true }));
    const tab = Array.from({ length: 10 }, () => d.splice(0, 4));
    const p = { kind: 'forty', tab, stock: d, waste: [], found: Array.from({ length: 8 }, () => []), moves: 0 };
    return p;
  },
  apply(p, mv) {
    if (mv.t === 'draw') {
      if (!p.stock.length) fail('The draw pile is empty. You only go through it once.');
      p.waste.push(p.stock.pop()); p.moves++;
      fortyAuto(p);
      return;
    }
    if (mv.t !== 'mv') fail('Unknown move.');
    if ((Number(mv.n) || 1) !== 1) fail('Only one card moves at a time.');
    let src;
    if (mv.from === 'w') src = p.waste;
    else { const m = /^t(\d)$/.exec(mv.from || ''); src = m && p.tab[Number(m[1])]; }
    if (!src) fail('Pick a column.');
    if (!src.length) fail('Nothing to move there.');
    const c = top(src);
    if (mv.to === 'f') {
      const k = fortyHome(p, c);
      if (k < 0) fail(`The ${say(c)} can't go home yet. Each home pile goes up from the ace in one suit.`);
      p.found[k].push(src.pop());
    } else {
      const dm = /^t(\d)$/.exec(mv.to || '');
      const dest = dm && p.tab[Number(dm[1])];
      if (!dest) fail('Pick a column.');
      if (dest === src) fail('Pick a different column.');
      if (!fitsSuit(dest, c)) fail('Put it on a card one higher of the same suit, or in an empty column.');
      dest.push(src.pop());
    }
    p.moves++;
    fortyAuto(p);
  },
  redact(p) {
    return {
      kind: 'forty', moves: p.moves, tab: p.tab.map((t) => t.map(face)), stock: p.stock.length, waste: p.waste.slice(-2).map(face), wasteCount: p.waste.length,
      found: p.found.map((f, k) => ({ n: f.length, s: SUITS[k % 4], top: f.length ? face(top(f)) : null })),
    };
  },
  result(p) { const h = fortyCount(p); return { solved: h === 104, prog: h, of: 104, label: `${h} of 104 home`, stuckLabel: `${h} of 104 cards home` }; },
  moves: fortyMoves,
  key: fortyKey,
  value: fortyValue,
  hint(p, seen) {
    const moves = fortyMoves(p);
    if (!seen) return moves[0] || null;
    const home = freshMove(p, this, seen, moves.filter((m) => m.to === 'f'));
    if (home) return home;
    const plan = searchHint(p, this, seen, 300, 6);
    if (plan) return plan;
    // Nothing better in reach: a new card from the draw pile, and only then a move that just shuffles.
    if (p.stock.length) return { t: 'draw' };
    return freshMove(p, this, seen, moves);
  },
  /** The draw pile is empty and no card can ever go home, whatever is moved. */
  stuck(p) {
    if (p.stock.length || fortyCount(p) === 104) return false;
    return deadEnd(p, this, fortyCount, 500);
  },
  par: () => 900,
};

// ------------------------------------------------------------------ Accordion
// The whole deck in one line. A card (with the pile under it) may move onto the card just left of it, or onto the
// third card to its left, when the two match in suit or in number. The line closes up. One pile left wins
// (Wikipedia; PySolFC gives the same move).
const matches = (a, b) => a.s === b.s || a.r === b.r;
function accordionMoves(p) {
  const out = [];
  const tp = (x) => (Array.isArray(x) ? top(x) : x.top); // a pile in the game, or what the phone sees of it
  p.piles.forEach((pile, i) => {
    for (const k of [3, 1]) if (i - k >= 0 && matches(tp(pile), tp(p.piles[i - k]))) out.push({ t: 'mv', i, k });
  });
  return out;
}
/** The fewest piles reachable from here in a short look ahead. */
function accordionBest(tops, depth, budget) {
  let best = tops.length;
  if (!depth) return best;
  for (let i = 1; i < tops.length; i++) for (const k of [3, 1]) {
    if (i - k < 0 || !matches(tops[i], tops[i - k])) continue;
    if (budget.n-- <= 0) return best;
    const next = tops.slice(); next[i - k] = tops[i]; next.splice(i, 1);
    best = Math.min(best, accordionBest(next, depth - 1, budget));
  }
  return best;
}

const accordion = {
  id: 'accordion',
  deal(seed) {
    const d = deck(seeded(seed)).map((c) => ({ ...c, up: true }));
    return { kind: 'accordion', piles: d.map((c) => [c]), moves: 0 };
  },
  apply(p, mv) {
    if (mv.t !== 'mv') fail('Unknown move.');
    const i = Math.floor(Number(mv.i)), k = Number(mv.k);
    if (k !== 1 && k !== 3) fail('A card moves one place left, or three places left.');
    const a = p.piles[i], b = p.piles[i - k];
    if (!a || !b) fail('There is no card there to move onto.');
    if (!matches(top(a), top(b))) fail(`The ${say(top(a))} and the ${say(top(b))} share no suit or number.`);
    b.push(...a); p.piles.splice(i, 1); p.moves++;
  },
  redact(p) { return { kind: 'accordion', moves: p.moves, piles: p.piles.map((x) => ({ n: x.length, top: face(top(x)) })) }; },
  result(p) {
    const n = p.piles.length;
    const text = n === 1 ? 'One pile' : `${n} piles left`;
    return { solved: n === 1, prog: 52 - n, of: 51, label: text, stuckLabel: text };
  },
  hint(p) {
    const tops = p.piles.map((x) => top(x));
    let pick = null, bestN = Infinity;
    for (const mv of accordionMoves(p)) {
      const next = tops.slice(); next[mv.i - mv.k] = tops[mv.i]; next.splice(mv.i, 1);
      const n = accordionBest(next, 5, { n: 3000 });
      if (n < bestN) { bestN = n; pick = mv; }
    }
    return pick;
  },
  stuck(p) { return p.piles.length > 1 && !accordionMoves(p).length; },
  par: () => 240,
};

/** Where a tapped card should go, for the games that move cards between columns (the tap-to-move of Klondike). */
function patienceDrop(v, from, n) {
  const ms = v.kind === 'yukon' ? yukonMoves(v, true) : v.kind === 'forty' ? fortyMoves(v, true) : v.kind === 'acesup' ? acesMoves(v) : [];
  return ms.find((m) => m.t === 'mv' && m.from === from && (m.n || 1) === n) || null;
}

return { pyrIndex, pyrRow, pyrOpen, pyramidMoves, pyramid, TP_ROWS, tpKids, tpOpen, tripeaksMoves, tripeaks, golfMoves, golf, clockSpot, clockName, clockGame, acesMoves, acesUp, yukonMoves, yukon, fortyHome, fortyMoves, fortyThieves, accordionMoves, accordion, patienceDrop };
})();

// ---- public/solo-chips.js
const __m6 = (() => {
const { SoloError, seeded } = __m3;
// Chip Stack: swipe the table and every chip slides that way. Two chips with the same number
// that bump together stack into one worth double, and you score its new value. A new 2 (or now and
// then a 4) chip lands after every swipe. Keep going until the table is full and nothing can stack.
// New chips land from the race's seed and your swipe count, so the same swipes give the same table.

const fail = (m) => { throw new SoloError(m); };
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const N = 4;

function addChip(p) {
  const empty = [];
  p.grid.forEach((v, i) => { if (!v) empty.push(i); });
  if (!empty.length) return;
  const r = seeded(p.seed * 31 + p.spawned * 7919);
  const i = empty[r.int(empty.length)];
  p.grid[i] = r() < 0.9 ? 2 : 4;
  p.ids[i] = ++p.nextId;
  p.spawned++;
  p.fresh = i;
}

/** Slide the grid one way without changing it. Returns the new grid and ids, whether anything moved,
 *  points gained, merge spots, and gone: [[idThatVanished, idItStackedInto]]. */
function shift(grid, ids, dir) {
  const [dx, dy] = DIRS[dir];
  const g = [...grid], d = [...ids];
  let moved = false, gained = 0;
  const merges = [], gone = [];
  for (let line = 0; line < N; line++) {
    const cells = [];
    for (let k = 0; k < N; k++) {
      const s = dx ? (dx > 0 ? N - 1 - k : k) : (dy > 0 ? N - 1 - k : k);
      cells.push(dx ? line * N + s : s * N + line);
    }
    const vals = cells.map((i) => [g[i], d[i]]).filter(([v]) => v);
    const out = [];
    for (let k = 0; k < vals.length; k++) {
      if (k + 1 < vals.length && vals[k][0] === vals[k + 1][0]) {
        out.push([vals[k][0] * 2, vals[k][1], true]); gone.push([vals[k + 1][1], vals[k][1]]);
        gained += vals[k][0] * 2; k++;
      } else out.push([vals[k][0], vals[k][1], false]);
    }
    cells.forEach((i, k) => {
      const [v, id, m] = out[k] || [0, 0, false];
      if (g[i] !== v || d[i] !== id) moved = true;
      g[i] = v; d[i] = id;
      if (m) merges.push(i);
    });
  }
  return { grid: g, ids: d, moved, gained, merges, gone };
}

const canMove = (grid, ids) => Object.keys(DIRS).some((k) => shift(grid, ids, k).moved);

const chips = {
  id: 'chip-stack',
  deal(seed) {
    const p = { kind: 'chip-stack', seed: seed % 1_000_000, grid: Array(N * N).fill(0), ids: Array(N * N).fill(0), nextId: 0, spawned: 0, score: 0, best: 2, moves: 0, fresh: -1, merges: [] };
    addChip(p); addChip(p);
    p.best = Math.max(...p.grid);
    return p;
  },
  apply(p, mv) {
    if (mv.t !== 'swipe' || !DIRS[mv.dir]) fail('Swipe up, down, left or right.');
    if (!canMove(p.grid, p.ids)) fail('No more moves: the table is full.');
    const r = shift(p.grid, p.ids, mv.dir);
    if (!r.moved) fail('Nothing can slide that way. Try another way.');
    p.grid = r.grid; p.ids = r.ids; p.score += r.gained; p.merges = r.merges; p.moves++;
    p.best = Math.max(p.best, ...p.grid);
    addChip(p);
  },
  redact(p) { return { kind: 'chip-stack', grid: p.grid, ids: p.ids, score: p.score, best: p.best, moves: p.moves, fresh: p.fresh, merges: p.merges, stuck: !canMove(p.grid, p.ids) }; },
  result(p) {
    // There's no finish line: the score is the race. Reaching the 2048 chip ends your run early as a win.
    const won = p.best >= 2048;
    return { solved: false, prog: p.score, of: null, label: `${p.score.toLocaleString('en-US')} points · best chip ${p.best}`, over: won || !canMove(p.grid, p.ids) };
  },
  hint(p) {
    // Keep big chips in a corner: prefer down, then left, then right, then up.
    for (const d of ['down', 'left', 'right', 'up']) if (shift(p.grid, p.ids, d).moved) return { t: 'swipe', dir: d };
    return null;
  },
  par: () => 180,
};

return { DIRS, shift, canMove, chips };
})();

// ---- public/characters.js
const __m7 = (() => {

// Player characters: original drawings that players buy and show as their picture.
// Pure data plus SVG strings, so the server (prices, ids) and the phone (drawings) share one list.
//
// Two currencies, by how you play, not by age:
//   Chips: the real currency of betting rooms. Kids bet too, under their limits, and win and lose
//     like everyone else. Characters cost chips, and only chips you've won (chips minus buy-in,
//     rebuys and gifts) can be spent, so a generous host can't hand out characters.
//   One currency: bling (public/looks.js) is bought with chips too. Just-for-fun games earn no money,
//   but they count toward borders and the emoji ladder.
// Prices are linear in buy-ins of the room it's bought in (the six starters n × CHIP_STEP, the rest
// n × BUY_STEP), so a 100-chip room and a 10,000-chip room cost the same effort.
// Six funny rares and five super rares cost more buy-ins and need a number of wins first.
// A win adds at most EARN_PER_WIN buy-ins to what you can spend, and at most EARN_PER_DAY a day,
// so a big pot at a crowded table can't buy everything at once.
// Keep line: in a room where your chips fall below KEEP buy-ins, your character is locked there.

const CHIP_STEP = 0.1; // buy-ins per step for the six starters (free as your first pick)
// After the six starters, the nth everyday character costs n × BUY_STEP buy-ins (round 10): the first
// buy is 125 coins in a 1,000-chip room, about a week of wins and puzzles, and the 30th still costs 3 buy-ins.
const BUY_STEP = 0.125;
const KEEP = { common: 0.25, funny: 0.5, rare: 0.5 }; // buy-ins
const EARN_PER_WIN = 0.25; // buy-ins a single win can add to character money
const EARN_PER_DAY = 0.5; // buy-ins a day, all rooms together

const INK = '#17181a';
let n = 0;

// A shape with a clipped shadow plane (light from the top left): shadow fill, then the base nudged up-left.
function sh(shape, base, shade, dx = -4, dy = -5) {
  const id = `chr${(n += 1)}`;
  return `<clipPath id="${id}">${shape}</clipPath><g fill="${shade}">${shape}</g><g clip-path="url(#${id})" fill="${base}"><g transform="translate(${dx} ${dy})">${shape}</g></g>`;
}
const eyes = (x1, x2, y, s = 1) => [x1, x2].map((x) => `<ellipse cx="${x}" cy="${y}" rx="${3.4 * s}" ry="${4.2 * s}" fill="${INK}"/><circle cx="${x - 1.1 * s}" cy="${y - 1.6 * s}" r="${1.25 * s}" fill="#fff"/>`).join('');
const happy = (x1, x2, y) => [x1, x2].map((x) => `<path d="M${x - 4.5} ${y + 1.5}Q${x} ${y - 4.5} ${x + 4.5} ${y + 1.5}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`).join('');
const sleepy = (x1, x2, y) => [x1, x2].map((x) => `<path d="M${x - 4.5} ${y}Q${x} ${y + 4} ${x + 4.5} ${y}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`).join('');
const smile = (x1, x2, y, d = 6, w = 2.8) => `<path d="M${x1} ${y}Q${(x1 + x2) / 2} ${y + d} ${x2} ${y}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`;
const grin = (x1, x2, y, d = 10) => `<path d="M${x1} ${y}Q${(x1 + x2) / 2} ${y + d * 1.6} ${x2} ${y}Z" fill="${INK}"/><path d="M${x1 + 3} ${y + 0.5}Q${(x1 + x2) / 2} ${y + 4} ${x2 - 3} ${y + 0.5}Z" fill="#fff"/>`;
const cheeks = (x1, x2, y, c = '#f08fa0') => `<ellipse cx="${x1}" cy="${y}" rx="5" ry="3" fill="${c}" opacity=".55"/><ellipse cx="${x2}" cy="${y}" rx="5" ry="3" fill="${c}" opacity=".55"/>`;
const shine = (x, y, rx = 7, ry = 4) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".28" transform="rotate(-30 ${x} ${y})"/>`;
const body = (base, shade) => sh('<path d="M12 124C12 98 32 88 60 88S108 98 108 124Z"/>', base, shade);
const headC = (base, shade, r = 29, cy = 56) => sh(`<circle cx="60" cy="${cy}" r="${r}"/>`, base, shade) + shine(48, cy - 14);
const SKIN = { light: ['#f3cfb1', '#dcae8c'], fair: ['#eebf9a', '#d6a27c'], tan: ['#d39a6c', '#b98053'], brown: ['#a8714a', '#8c5a37'], deep: ['#7a4e33', '#623d27'] };

const ART = {
  biscuit: () => body('#e6b980', '#cf9c62') + `<rect x="34" y="90" width="52" height="7" rx="3.5" fill="#4a78c9"/><circle cx="60" cy="101" r="5" fill="#f2cf6b"/>`
    + sh('<ellipse cx="60" cy="58" rx="30" ry="27"/>', '#ecc690', '#d4a46c') + shine(46, 42)
    + `<ellipse cx="73" cy="50" rx="9" ry="8" fill="#c48d55"/>`
    + sh('<ellipse cx="30" cy="60" rx="9" ry="18" transform="rotate(18 30 60)"/>', '#8a5a3b', '#6e452b')
    + sh('<ellipse cx="90" cy="60" rx="9" ry="18" transform="rotate(-18 90 60)"/>', '#8a5a3b', '#6e452b')
    + `<ellipse cx="60" cy="70" rx="15" ry="11" fill="#f8ecd9"/>` + eyes(48, 72, 54)
    + `<ellipse cx="60" cy="64" rx="5.5" ry="4" fill="${INK}"/><path d="M53 71Q56.5 75 60 71Q63.5 75 67 71" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><path d="M58 73h8v6a4 4 0 0 1-8 0Z" fill="#f08fa0"/>`,

  pebble: () => body('#7dbb5c', '#62a046') + `<ellipse cx="60" cy="104" rx="14" ry="9" fill="#e9f2c8"/>`
    + sh('<circle cx="42" cy="40" r="12"/>', '#8cc66a', '#6aa64c') + sh('<circle cx="78" cy="40" r="12"/>', '#8cc66a', '#6aa64c')
    + sh('<ellipse cx="60" cy="64" rx="35" ry="24"/>', '#8cc66a', '#6aa64c') + shine(42, 52, 8, 4)
    + `<circle cx="42" cy="39" r="8" fill="#fff"/><circle cx="78" cy="39" r="8" fill="#fff"/>` + eyes(43, 77, 40, 0.9)
    + `<path d="M36 66Q60 84 84 66" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M71 73q9 6 20 1" fill="none" stroke="#f08fa0" stroke-width="5" stroke-linecap="round"/><circle cx="92" cy="73" r="3.5" fill="#f08fa0"/>`
    + `<circle cx="54" cy="58" r="1.4" fill="#4f8a35"/><circle cx="66" cy="58" r="1.4" fill="#4f8a35"/>` + cheeks(34, 86, 68),

  nana: () => body('#bfb0e3', '#a593cf') + [40, 50, 60, 70, 80].map((x, i) => `<circle cx="${x}" cy="${93 + (i % 2) * 2}" r="3" fill="#fbf8f2"/>`).join('')
    + sh('<path d="M28 52C26 30 42 20 60 20S94 30 92 52C88 44 32 44 28 52Z"/>', '#e3e1e6', '#c9c6ce')
    + headC(...SKIN.light, 26, 58)
    + [[38, 26, -30], [52, 20, -8], [68, 20, 8], [82, 26, 30]].map(([x, y, r]) => `<rect x="${x - 8}" y="${y - 5}" width="16" height="10" rx="5" fill="#e6b3c8" transform="rotate(${r} ${x} ${y})"/><rect x="${x - 8}" y="${y - 1}" width="16" height="2" fill="#d58fae" transform="rotate(${r} ${x} ${y})"/>`).join('')
    + `<circle cx="49" cy="58" r="8" fill="none" stroke="#9b6a3f" stroke-width="2.4"/><circle cx="71" cy="58" r="8" fill="none" stroke="#9b6a3f" stroke-width="2.4"/><path d="M57 58h6" stroke="#9b6a3f" stroke-width="2.4"/>`
    + eyes(49, 71, 58, 0.75) + `<path d="M52 72Q60 76 68 70" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>` + cheeks(42, 78, 68),

  nibbles: () => body('#f0b77a', '#d99d5e') + `<ellipse cx="60" cy="108" rx="18" ry="14" fill="#fff3e4"/>`
    + sh('<circle cx="38" cy="32" r="9"/>', '#f0b77a', '#d99d5e') + sh('<circle cx="82" cy="32" r="9"/>', '#f0b77a', '#d99d5e')
    + `<circle cx="38" cy="32" r="4.5" fill="#f3a5b4"/><circle cx="82" cy="32" r="4.5" fill="#f3a5b4"/>`
    + headC('#f0b77a', '#d99d5e', 28, 56)
    + sh('<ellipse cx="34" cy="70" rx="16" ry="14"/>', '#fff3e4', '#ead6bd') + sh('<ellipse cx="86" cy="70" rx="16" ry="14"/>', '#fff3e4', '#ead6bd')
    + `<ellipse cx="60" cy="66" rx="10" ry="9" fill="#fff3e4"/>` + eyes(49, 71, 52, 0.9)
    + `<ellipse cx="60" cy="62" rx="3.4" ry="2.6" fill="#e07a8f"/><path d="M57 66Q60 69 63 66" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><rect x="57" y="68" width="6" height="6" rx="1.5" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` + cheeks(30, 90, 66),

  quackers: () => sh('<ellipse cx="60" cy="112" rx="34" ry="18"/>', '#f7d553', '#e2bd3a')
    + `<ellipse cx="60" cy="104" rx="48" ry="15" fill="#e8735f"/>${[-36, -12, 12, 36].map((x) => `<path d="M${60 + x - 6} 90h12l2 28h-16Z" fill="#fff"/>`).join('')}<ellipse cx="60" cy="101" rx="28" ry="7" fill="#f7d553"/>`
    + headC('#f7d553', '#e2bd3a', 27, 58)
    + `<path d="M33 46Q60 36 87 46" fill="none" stroke="#4a78c9" stroke-width="3.5"/><circle cx="48" cy="42" r="7.5" fill="#9dd8e8" stroke="#4a78c9" stroke-width="3"/><circle cx="72" cy="42" r="7.5" fill="#9dd8e8" stroke="#4a78c9" stroke-width="3"/>`
    + eyes(49, 71, 58, 0.85) + sh('<ellipse cx="60" cy="72" rx="15" ry="7"/>', '#f29a3f', '#d97f28') + `<path d="M46 72Q60 76 74 72" fill="none" stroke="#b4651c" stroke-width="1.6"/>` + cheeks(40, 80, 66)
    + `<path d="M58 30q2-8 8-9q-2 6 1 10" fill="#e2bd3a"/>`,

  truffle: () => body('#f3b3c0', '#e0939f')
    + sh('<path d="M34 42L30 18L52 32Z"/>', '#f3b3c0', '#e0939f') + sh('<path d="M86 42L90 18L68 32Z"/>', '#f3b3c0', '#e0939f')
    + headC('#f3b3c0', '#e0939f', 29, 58)
    + sh('<ellipse cx="60" cy="68" rx="13" ry="10"/>', '#ec9aab', '#d97f92') + `<ellipse cx="55" cy="68" rx="2.6" ry="3.6" fill="#a8586a"/><ellipse cx="65" cy="68" rx="2.6" ry="3.6" fill="#a8586a"/>`
    + happy(46, 74, 52) + `<path d="M54 82Q60 86 66 82" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` + cheeks(38, 82, 64)
    + [0, 72, 144, 216, 288].map((a) => `<ellipse cx="84" cy="24" rx="4.5" ry="7" fill="#fff" transform="rotate(${a} 84 31)"/>`).join('') + `<circle cx="84" cy="31" r="4" fill="#f2cf6b"/>`,

  lento: () => body('#a58b6c', '#8a7154') + `<g transform="translate(78 92)"><rect x="0" y="0" width="22" height="22" rx="4" fill="#fbf8f2"/><path d="M22 6q8 0 8 6t-8 6" fill="none" stroke="#fbf8f2" stroke-width="3"/><rect x="0" y="4" width="22" height="4" fill="#86c9bb"/><path d="M6-4q-3-5 0-9M14-4q-3-5 0-9" fill="none" stroke="#fbf8f2" stroke-width="2" stroke-linecap="round" opacity=".8"/></g>`
    + headC('#a58b6c', '#8a7154', 29, 56)
    + sh('<ellipse cx="60" cy="60" rx="24" ry="19"/>', '#eddcc2', '#d9c4a5')
    + `<ellipse cx="47" cy="56" rx="10" ry="6" fill="#5b4636" transform="rotate(20 47 56)"/><ellipse cx="73" cy="56" rx="10" ry="6" fill="#5b4636" transform="rotate(-20 73 56)"/>`
    + `<path d="M43 56q4 3 8 0M69 56q4 3 8 0" fill="none" stroke="#f3e7d4" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="60" cy="64" rx="5" ry="3.4" fill="#3b2d23"/>` + smile(53, 67, 70, 5, 2.4)
    + `<path d="M42 32q18-10 36 0" fill="none" stroke="#8a7154" stroke-width="4" stroke-linecap="round"/>`,

  gus: () => body('#fbf8f2', '#e5e1d8') + `<circle cx="52" cy="104" r="2.6" fill="#c9c6ce"/><circle cx="68" cy="104" r="2.6" fill="#c9c6ce"/><path d="M44 90L60 100L76 90L72 98L60 106L48 98Z" fill="#e8735f"/>`
    + headC(...SKIN.tan, 26, 62)
    + sh('<path d="M36 42C30 22 46 10 58 18C64 6 84 10 84 26C96 26 96 44 84 46L84 52H36Z"/>', '#ffffff', '#e5e1d8') + `<rect x="36" y="44" width="48" height="9" rx="2" fill="#efece6"/>`
    + eyes(50, 70, 62, 0.85) + `<path d="M60 70c-6-2-14 0-17 6c5-2 9-1 12 1c2-1 4-3 5-7c1 4 3 6 5 7c3-2 7-3 12-1c-3-6-11-8-17-6Z" fill="#3b2a20"/>` + cheeks(42, 78, 70)
    + `<path d="M56 82q4 3 8 0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,

  waddles: () => body('#2b2f3a', '#1d2029') + `<path d="M36 124C36 104 46 96 60 96S84 104 84 124Z" fill="#f4f4f1"/><path d="M50 92L60 98L70 92L70 104L60 98L50 104Z" fill="#e8735f"/>`
    + headC('#2b2f3a', '#1d2029', 29, 56)
    + `<path d="M60 44C52 34 34 40 36 56C37 70 48 78 60 78C72 78 83 70 84 56C86 40 68 34 60 44Z" fill="#f4f4f1"/>`
    + eyes(49, 71, 56, 0.85) + `<circle cx="71" cy="56" r="8" fill="none" stroke="#e9b949" stroke-width="2.4"/><path d="M78 60q6 10 2 24" fill="none" stroke="#e9b949" stroke-width="1.6"/>`
    + `<path d="M54 64L66 64L60 72Z" fill="#f0a15b"/>` + cheeks(42, 80, 68)
    + `<g transform="rotate(-12 60 24)"><rect x="40" y="25" width="40" height="5" rx="2" fill="${INK}"/><rect x="46" y="4" width="28" height="23" rx="3" fill="${INK}"/><rect x="46" y="20" width="28" height="4" fill="#bfb0e3"/></g>`,

  grumbles: () => body('#e9a66b', '#c98446')
    + sh('<path d="M32 44L30 16L54 32Z"/>', '#e9a66b', '#c98446') + sh('<path d="M88 44L90 16L66 32Z"/>', '#e9a66b', '#c98446')
    + `<path d="M35 38L34 24L47 32Z" fill="#f3a5b4"/><path d="M85 38L86 24L73 32Z" fill="#f3a5b4"/>`
    + headC('#e9a66b', '#c98446', 29, 58)
    + `<path d="M52 32l2 10M60 30v11M68 32l-2 10" stroke="#c98446" stroke-width="3" stroke-linecap="round"/>`
    + `<ellipse cx="60" cy="70" rx="14" ry="10" fill="#fbf0e2"/>`
    + `<path d="M42 54h12M66 54h12" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M41 47l13 3M79 47l-13 3" stroke="#8a5a2e" stroke-width="2.6" stroke-linecap="round"/>`
    + `<path d="M57 65h6l-3 3.5Z" fill="#e07a8f"/><path d="M53 76Q60 71 67 76" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`
    + `<path d="M44 68L26 65M44 72L26 74M76 68L94 65M76 72L94 74" stroke="#fbf0e2" stroke-width="1.6" stroke-linecap="round"/>`,

  kai: () => body('#86c9bb', '#6db3a4') + [[38, 104], [78, 100], [58, 116], [92, 116]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-4" rx="3" ry="4.5" fill="#fbf8f2" transform="rotate(${a})"/>`).join('')}<circle r="2" fill="#f2cf6b"/></g>`).join('')
    + `<path d="M44 90q16 8 32 0" fill="none" stroke="#fbf8f2" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/>`
    + sh('<path d="M28 70C22 38 36 22 60 22S98 34 94 70C90 58 88 50 84 46C74 40 46 40 36 48C32 54 30 62 28 70Z"/>', '#f0d27a', '#d9b558')
    + headC(...SKIN.tan, 26, 58)
    + sh('<path d="M32 50C36 30 56 24 70 30C80 26 92 36 88 50C80 40 70 38 64 42C56 36 42 38 32 50Z"/>', '#f0d27a', '#d9b558')
    + `<path d="M36 54h48v4c0 6-4 9-10 9h-4c-5 0-7-3-8-6h-4c-1 3-3 6-8 6h-4c-6 0-10-3-10-9Z" fill="${INK}"/><path d="M42 56h10M68 56h10" stroke="#86c9bb" stroke-width="3" stroke-linecap="round"/>`
    + grin(48, 72, 72, 7),

  hoot: () => body('#9c7351', '#7f5b3e') + `<path d="M44 100q16 8 32 0M46 110q14 7 28 0" fill="none" stroke="#c9a57f" stroke-width="2.4" stroke-linecap="round"/>`
    + sh('<path d="M30 48L28 24L46 36Z"/>', '#9c7351', '#7f5b3e') + sh('<path d="M90 48L92 24L74 36Z"/>', '#9c7351', '#7f5b3e')
    + headC('#9c7351', '#7f5b3e', 31, 60)
    + `<circle cx="47" cy="60" r="14" fill="#efdcbf"/><circle cx="73" cy="60" r="14" fill="#efdcbf"/><circle cx="47" cy="60" r="8" fill="#f2cf6b"/><circle cx="73" cy="60" r="8" fill="#f2cf6b"/>` + eyes(47, 73, 60, 1)
    + `<circle cx="47" cy="60" r="11" fill="none" stroke="${INK}" stroke-width="2.2"/><circle cx="73" cy="60" r="11" fill="none" stroke="${INK}" stroke-width="2.2"/><path d="M58 59h4" stroke="${INK}" stroke-width="2.2"/>`
    + `<path d="M55 72h10l-5 8Z" fill="#e3a04f"/>`
    + `<path d="M30 30L60 18L90 30L60 42Z" fill="#2b2f3a"/><rect x="48" y="30" width="24" height="9" fill="#2b2f3a"/><path d="M60 30L84 34v14" fill="none" stroke="#e9b949" stroke-width="2"/><circle cx="84" cy="50" r="3" fill="#e9b949"/>`,

  lulu: () => sh('<path d="M42 124V84h36v40Z"/>', '#f3ead9', '#dfd2bb') + `<path d="M14 124c0-14 10-22 28-24h36c18 2 28 10 28 24Z" fill="#e8735f"/><path d="M16 114h88M18 106h84" stroke="#f2cf6b" stroke-width="4"/><path d="M22 120h76" stroke="#86c9bb" stroke-width="4"/>`
    + sh('<path d="M40 36C34 20 36 8 42 8S48 22 48 34Z"/>', '#f3ead9', '#dfd2bb') + sh('<path d="M80 36C86 20 84 8 78 8S72 22 72 34Z"/>', '#f3ead9', '#dfd2bb')
    + `<circle cx="42" cy="10" r="4" fill="#e6b3c8"/><circle cx="78" cy="10" r="4" fill="#86c9bb"/>`
    + sh('<ellipse cx="60" cy="58" rx="22" ry="30"/>', '#f3ead9', '#dfd2bb')
    + [44, 52, 60, 68, 76].map((x, i) => `<circle cx="${x}" cy="${32 + (i % 2) * -3}" r="8" fill="#fbf6ec"/>`).join('')
    + eyes(50, 70, 50, 0.85) + `<path d="M45 45l-3-3M47 44l-1-4M75 45l3-3M73 44l1-4" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`
    + `<ellipse cx="60" cy="74" rx="13" ry="10" fill="#ece0ca"/><path d="M55 68q5 3 10 0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/><path d="M52 76Q60 82 68 76" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><rect x="56" y="78" width="8" height="5" rx="1" fill="#fff" stroke="${INK}" stroke-width="1"/>` + cheeks(44, 76, 62),

  bandit: () => body('#a39486', '#88796c') + `<path d="M44 92q16 10 32 0" fill="none" stroke="#e2d9cf" stroke-width="5" stroke-linecap="round"/>`
    + sh('<path d="M32 44L30 20L52 32Z"/>', '#a39486', '#88796c') + sh('<path d="M88 44L90 20L68 32Z"/>', '#a39486', '#88796c')
    + `<path d="M36 38L35 27L45 33Z" fill="#3b3330"/><path d="M84 38L85 27L75 33Z" fill="#3b3330"/>`
    + headC('#a39486', '#88796c', 29, 58)
    + `<path d="M30 54C40 44 50 50 60 56C70 50 80 44 90 54C86 64 76 66 60 62C44 66 34 64 30 54Z" fill="#2b2622"/>`
    + `<circle cx="47" cy="55" r="5.5" fill="#fff"/><circle cx="73" cy="55" r="5.5" fill="#fff"/>` + eyes(47, 73, 55, 0.7)
    + `<path d="M44 68C50 62 70 62 76 68C74 80 46 80 44 68Z" fill="#f1ebe4"/><ellipse cx="60" cy="67" rx="5" ry="3.6" fill="${INK}"/><path d="M55 75q5 3 10 0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`
    + `<g transform="rotate(-18 76 80)"><rect x="66" y="70" width="18" height="24" rx="2.5" fill="#fff" stroke="#d9d6cf" stroke-width="1"/><path d="M75 80c-3-4-7 0-3 4l3 3l3-3c4-4 0-8-3-4Z" fill="#e8735f"/></g>`,

  pops: () => body('#d6c3a0', '#bfa983') + [36, 52, 68, 84].map((x) => `<path d="M${x} 98l6 8l-6 8l-6-8Z" fill="#9b6a3f" opacity=".55"/>`).join('') + `<path d="M48 88l12 10l12-10" fill="#fbf8f2"/>`
    + headC(...SKIN.fair, 28, 56)
    + `<ellipse cx="30" cy="56" rx="5" ry="7" fill="#e6b796"/><ellipse cx="90" cy="56" rx="5" ry="7" fill="#e6b796"/>`
    + sh('<path d="M28 52c-4-12 6-18 12-14c-6 4-6 10-4 16Z"/>', '#f4f4f1', '#d9d9d4') + sh('<path d="M92 52c4-12-6-18-12-14c6 4 6 10 4 16Z"/>', '#f4f4f1', '#d9d9d4')
    + `<circle cx="48" cy="54" r="10" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="72" cy="54" r="10" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M58 54h4" stroke="${INK}" stroke-width="3"/>` + eyes(48, 72, 54, 1.25)
    + `<path d="M42 70c6-6 12-4 18 0c6-4 12-6 18 0c-2 8-10 10-18 4c-8 6-16 4-18-4Z" fill="#f4f4f1"/><path d="M42 70c6-6 12-4 18 0c6-4 12-6 18 0" fill="none" stroke="#d9d9d4" stroke-width="1.4"/>`
    + `<ellipse cx="60" cy="63" rx="5" ry="4" fill="#d6a27c"/>` + `<path d="M40 40q8-6 14-2M80 40q-8-6-14-2" stroke="#f4f4f1" stroke-width="4" fill="none" stroke-linecap="round"/>`,

  inky: () => [[18, 112, 34, 92], [36, 118, 46, 96], [60, 120, 60, 96], [84, 118, 74, 96], [102, 112, 86, 92]].map(([x, y, cx, cy]) => `<path d="M${cx - 6} ${cy}Q${(x + cx) / 2 - 10} ${y + 6} ${x} ${y}q4-6 0-10" fill="none" stroke="#9a6bbd" stroke-width="12" stroke-linecap="round"/>`).join('')
    + sh('<path d="M24 66C22 28 40 14 60 14S98 28 96 66C96 82 82 94 60 94S24 82 24 66Z"/>', '#b98ad8', '#9a6bbd') + shine(44, 30, 9, 5)
    + `<circle cx="78" cy="34" r="4" fill="#9a6bbd"/><circle cx="86" cy="46" r="2.6" fill="#9a6bbd"/><circle cx="40" cy="38" r="3" fill="#9a6bbd"/>`
    + `<circle cx="48" cy="60" r="8" fill="#fff"/><circle cx="72" cy="60" r="8" fill="#fff"/>` + eyes(49, 71, 61, 0.9) + smile(52, 68, 76, 6) + cheeks(38, 82, 72)
    + [[-16, '#e8735f', '♥'], [0, INK, '♠'], [16, '#e8735f', '♦']].map(([r, c, s]) => `<g transform="rotate(${r} 98 118)"><rect x="90" y="84" width="17" height="24" rx="2.5" fill="#fff" stroke="#d9d6cf"/><text x="98.5" y="101" font-size="12" text-anchor="middle" fill="${c}" font-family="sans-serif">${s}</text></g>`).join(''),

  dusty: () => body('#9dbbe8', '#829fcd') + `<path d="M40 88L60 104L80 88L72 96L60 112L48 96Z" fill="#e8735f"/><circle cx="56" cy="96" r="1.4" fill="#fff"/><circle cx="64" cy="98" r="1.4" fill="#fff"/>`
    + `<path d="M34 60v32" stroke="#5a3a26" stroke-width="9" stroke-linecap="round"/><path d="M86 60v32" stroke="#5a3a26" stroke-width="9" stroke-linecap="round"/><circle cx="34" cy="94" r="4" fill="#f2cf6b"/><circle cx="86" cy="94" r="4" fill="#f2cf6b"/>`
    + headC(...SKIN.brown, 26, 62)
    + `<path d="M36 52c4-10 14-14 24-14s20 4 24 14c-8-4-40-4-48 0Z" fill="#5a3a26"/>`
    + eyes(50, 70, 62, 0.85) + `<g fill="#6e452b"><circle cx="45" cy="70" r="1"/><circle cx="49" cy="72" r="1"/><circle cx="71" cy="72" r="1"/><circle cx="75" cy="70" r="1"/></g>` + grin(51, 69, 74, 5)
    + sh('<path d="M10 46C22 52 98 52 110 46C106 54 96 58 60 58S14 54 10 46Z"/>', '#b7804c', '#9b6a3f')
    + sh('<path d="M36 48C34 26 44 16 52 20C56 16 64 16 68 20C76 16 86 26 84 48Z"/>', '#b7804c', '#9b6a3f') + `<rect x="36" y="40" width="48" height="6" fill="#6e452b"/><path d="M60 36l2 4h4l-3 3l1 4l-4-2l-4 2l1-4l-3-3h4Z" fill="#f2cf6b"/>`,

  gumleaf: () => body('#b9b2aa', '#9f978e') + `<ellipse cx="60" cy="108" rx="16" ry="12" fill="#e9e4de"/>`
    + sh('<circle cx="30" cy="40" r="17"/>', '#b9b2aa', '#9f978e') + sh('<circle cx="90" cy="40" r="17"/>', '#b9b2aa', '#9f978e')
    + `<circle cx="30" cy="42" r="10" fill="#efe9e2"/><circle cx="90" cy="42" r="10" fill="#efe9e2"/>`
    + headC('#b9b2aa', '#9f978e', 29, 58)
    + `<path d="M24 46C24 18 96 18 96 46" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><rect x="16" y="40" width="14" height="22" rx="6" fill="#e8735f"/><rect x="90" y="40" width="14" height="22" rx="6" fill="#e8735f"/>`
    + eyes(48, 72, 56, 0.8) + sh('<ellipse cx="60" cy="66" rx="9" ry="12"/>', '#4a423e', '#35302d') + `<path d="M54 82Q60 86 66 82" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`
    + `<path d="M66 84q14 0 22 8q-12 4-22-8Z" fill="#7dbb5c"/><path d="M66 84l20 8" stroke="#62a046" stroke-width="1.2"/>`,

  barnacle: () => body('#2b2f3a', '#1d2029') + `<path d="M44 88l16 14l16-14" fill="#fbf8f2"/><circle cx="60" cy="110" r="3" fill="#e9b949"/>`
    + headC(...SKIN.fair, 26, 58)
    + sh('<path d="M32 60C32 92 46 102 60 102S88 92 88 60C82 70 76 74 60 74S38 70 32 60Z"/>', '#c4622d', '#a54e20')
    + `<path d="M48 78q12-6 24 0q-12 4-24 0Z" fill="#a54e20"/>` + smile(52, 68, 82, 4, 2.4)
    + `<circle cx="70" cy="56" r="3.6" fill="${INK}"/><circle cx="68.9" cy="54.4" r="1.2" fill="#fff"/><path d="M28 44L84 60" stroke="${INK}" stroke-width="2.4"/><ellipse cx="50" cy="56" rx="8" ry="7" fill="${INK}"/>`
    + `<circle cx="88" cy="66" r="3.4" fill="none" stroke="#e9b949" stroke-width="2"/>`
    + sh('<path d="M14 40C30 46 90 46 106 40C100 24 84 16 60 16S20 24 14 40Z"/>', '#2b2f3a', '#1d2029') + `<path d="M18 40C30 44 90 44 102 40" stroke="#e9b949" stroke-width="2.4" fill="none"/><circle cx="60" cy="30" r="6" fill="#e9b949"/><circle cx="60" cy="30" r="3" fill="#c99a2e"/>`,

  disco: () => body('#f0a15b', '#d8873f') + `<path d="M36 88L60 104L84 88L80 112L60 104L40 112Z" fill="#fbf8f2"/>` + [44, 54, 66, 76].map((x, i) => `<circle cx="${x}" cy="${116 - (i % 2) * 4}" r="2" fill="#fff" opacity=".8"/>`).join('')
    + sh('<circle cx="60" cy="44" r="40"/>', '#2b1d16', '#1d130e') + [30, 44, 60, 76, 90].map((x, i) => `<circle cx="${x}" cy="${22 + (i % 2) * 6}" r="2" fill="#4a3428"/>`).join('')
    + headC(...SKIN.deep, 25, 62)
    + [48, 72].map((x) => `<path d="M${x} 50l3.5 7l7.5 1l-5.5 5l1.5 7.5l-7-3.5l-7 3.5l1.5-7.5l-5.5-5l7.5-1Z" fill="#e9b949" stroke="#c99a2e" stroke-width="1.2"/>`).join('') + `<path d="M56 60h8" stroke="#c99a2e" stroke-width="2.4"/>`
    + grin(49, 71, 72, 7),

  bruno: () => body('#9dbbe8', '#829fcd') + `<path d="M60 90v34" stroke="#829fcd" stroke-width="2"/>`
    + sh('<circle cx="34" cy="34" r="11"/>', '#8a5a3b', '#6e452b') + sh('<circle cx="86" cy="34" r="11"/>', '#8a5a3b', '#6e452b') + `<circle cx="34" cy="34" r="5.5" fill="#c99a78"/><circle cx="86" cy="34" r="5.5" fill="#c99a78"/>`
    + headC('#8a5a3b', '#6e452b', 30, 58)
    + sh('<path d="M32 44C32 20 88 20 88 44Z"/>', '#4a78c9', '#3a63ad') + `<path d="M20 44h26c4 0 4 6 0 6H22c-4 0-6-6-2-6Z" fill="#3a63ad"/><circle cx="60" cy="25" r="3" fill="#3a63ad"/>`
    + eyes(48, 72, 56, 0.85) + `<ellipse cx="60" cy="72" rx="14" ry="11" fill="#c99a78"/><ellipse cx="60" cy="67" rx="6" ry="4.2" fill="${INK}"/>` + smile(54, 66, 75, 5, 2.4),

  riff: () => body('#2b2f3a', '#1d2029') + `<path d="M60 90v34" stroke="#9b9ea4" stroke-width="2"/><path d="M44 90l10 14M76 90l-10 14" stroke="#4a4f5c" stroke-width="5"/>`
    + headC(...SKIN.light, 27, 60)
    + sh('<path d="M50 38L44 6L56 30L58 2L64 30L72 6L70 38Z"/>', '#d65a9b', '#b9447f')
    + `<path d="M34 50c2-10 10-16 14-16l-2 14Z" fill="#4a3428"/><path d="M86 50c-2-10-10-16-14-16l2 14Z" fill="#4a3428"/>`
    + eyes(49, 71, 60, 0.85) + `<path d="M66 44l6 6l-5 1l7 8l-10-7l5-1Z" fill="#e9b949"/><path d="M43 52l10 2M67 54l10-2" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`
    + `<path d="M50 74q10 6 20-2" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><circle cx="33" cy="66" r="3" fill="none" stroke="#e9b949" stroke-width="2"/>`,

  shadow: () => body('#2b2f3a', '#1d2029') + `<path d="M40 88q20 14 40 0" fill="none" stroke="#3b4150" stroke-width="5"/>`
    + headC('#2b2f3a', '#1d2029', 29, 58)
    + `<rect x="34" y="50" width="52" height="14" rx="7" fill="${SKIN.tan[0]}"/>`
    + `<path d="M40 52l14 4M80 52l-14 4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` + eyes(48, 72, 58, 0.75)
    + `<rect x="30" y="36" width="60" height="9" rx="4" fill="#e8735f"/><path d="M88 40q14-4 22 6q-12-2-22 0Z" fill="#e8735f"/><path d="M88 42q10 6 14 18q-8-8-16-10Z" fill="#d0604d"/><circle cx="60" cy="40.5" r="3" fill="#f4f4f1"/>`,

  cosmo: () => body('#f4f4f1', '#d9d9d4') + `<rect x="46" y="98" width="28" height="16" rx="4" fill="#c9c6ce"/><circle cx="52" cy="106" r="3" fill="#e8735f"/><circle cx="60" cy="106" r="3" fill="#86c9bb"/><circle cx="68" cy="106" r="3" fill="#f2cf6b"/><circle cx="88" cy="100" r="7" fill="#9dbbe8"/><path d="M85 100l3-4l3 4l-3 4Z" fill="#fff"/>`
    + sh('<circle cx="60" cy="54" r="36"/>', '#f4f4f1', '#d0d0ca') + `<rect x="18" y="48" width="8" height="16" rx="3" fill="#c9c6ce"/><rect x="94" y="48" width="8" height="16" rx="3" fill="#c9c6ce"/>`
    + `<path d="M60 18V6" stroke="#c9c6ce" stroke-width="3"/><circle cx="60" cy="6" r="4" fill="#e8735f"/>`
    + `<rect x="32" y="34" width="56" height="42" rx="20" fill="#1f2a44"/><rect x="38" y="40" width="44" height="30" rx="14" fill="#2c3b5e"/>`
    + `<path d="M40 50q4-10 16-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/><circle cx="74" cy="62" r="2" fill="#fff" opacity=".7"/><circle cx="66" cy="48" r="1.2" fill="#fff" opacity=".6"/>`
    + `<ellipse cx="52" cy="58" rx="2.6" ry="3.4" fill="#9dd8e8"/><ellipse cx="68" cy="58" rx="2.6" ry="3.4" fill="#9dd8e8"/>`,

  rook: () => body('#3b2a20', '#2a1d16') + `<path d="M40 88L60 106L80 88L84 100L60 112L36 100Z" fill="#5a3f2f"/>`
    + sh('<path d="M30 46L28 10L54 32Z"/>', '#e8823d', '#c96a2b') + sh('<path d="M90 46L92 10L66 32Z"/>', '#e8823d', '#c96a2b') + `<path d="M29 20L28 10L37 17Z" fill="${INK}"/><path d="M91 20L92 10L83 17Z" fill="${INK}"/>`
    + sh('<path d="M26 50C26 30 42 24 60 24S94 30 94 50C94 66 76 86 60 88C44 86 26 66 26 50Z"/>', '#e8823d', '#c96a2b') + shine(44, 38)
    + `<path d="M26 54C34 62 46 66 60 88C44 86 28 72 26 54Z" fill="#fbf0e2"/><path d="M94 54C86 62 74 66 60 88C76 86 92 72 94 54Z" fill="#fbf0e2"/>`
    + `<path d="M34 50h52v3c0 7-5 11-11 11h-3c-6 0-8-4-9-7h-6c-1 3-3 7-9 7h-3c-6 0-11-4-11-11Z" fill="${INK}" stroke="#e9b949" stroke-width="2"/><path d="M40 54l8-1M68 54l8-1" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/>`
    + `<ellipse cx="60" cy="78" rx="4.6" ry="3.4" fill="${INK}"/><path d="M54 84q6 2 12-2" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,

  bolt: () => body('#86c9bb', '#6db3a4') + `<rect x="44" y="98" width="32" height="14" rx="4" fill="#4a8f80"/><circle cx="52" cy="105" r="2.6" fill="#d8ef5f"/><circle cx="60" cy="105" r="2.6" fill="#f2cf6b"/><circle cx="68" cy="105" r="2.6" fill="#e8735f"/><rect x="52" y="82" width="16" height="10" fill="#6db3a4"/>`
    + `<path d="M60 26V10" stroke="#4a8f80" stroke-width="3"/><circle cx="60" cy="9" r="5" fill="#e8735f"/>`
    + sh('<rect x="28" y="24" width="64" height="58" rx="14"/>', '#f2cf6b', '#d9b347') + `<circle cx="26" cy="52" r="6" fill="#d9b347"/><circle cx="94" cy="52" r="6" fill="#d9b347"/>`
    + `<rect x="36" y="34" width="48" height="38" rx="9" fill="#1f2a2c"/><rect x="42" y="44" width="10" height="10" rx="3" fill="#7fe0d0"/><rect x="68" y="44" width="10" height="10" rx="3" fill="#7fe0d0"/><path d="M48 62q12 7 24 0" fill="none" stroke="#7fe0d0" stroke-width="3" stroke-linecap="round"/>`
    + [[33, 29], [87, 29], [33, 77], [87, 77]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#c99a2e"/>`).join(''),

  merla: () => body('#6a4fb0', '#58409a') + `<path d="M60 88v36" stroke="#e9b949" stroke-width="2"/>`
    + sh('<path d="M30 56C26 84 34 104 44 108L46 66ZM90 56C94 84 86 104 76 108L74 66Z"/>', '#f4f4f1', '#d9d9d4')
    + headC(...SKIN.light, 25, 64)
    + sh('<path d="M16 50C30 56 90 56 104 50C96 44 82 42 60 42S24 44 16 50Z"/>', '#6a4fb0', '#58409a')
    + sh('<path d="M34 48L56 2C60 -2 66 4 70 12L86 48Z"/>', '#6a4fb0', '#58409a')
    + `<path d="M55 18l2 4h4l-3 3l1 4l-4-2l-4 2l1-4l-3-3h4Z" fill="#e9b949"/><circle cx="70" cy="34" r="2" fill="#e9b949"/><path d="M48 38a6 6 0 1 0 6-7a5 5 0 1 1-6 7Z" fill="#f2cf6b"/>`
    + eyes(51, 69, 64, 0.75) + `<path d="M44 66h14M62 66h14" stroke="#e9b949" stroke-width="2"/><path d="M44 66a7 5 0 0 0 14 0M62 66a7 5 0 0 0 14 0" fill="none" stroke="#e9b949" stroke-width="2"/>`
    + smile(54, 66, 76, 4, 2.4) + `<path d="M92 120L104 82" stroke="#7a4e33" stroke-width="4" stroke-linecap="round"/><path d="M104 74l2 5l5 1l-4 3l1 5l-4-3l-4 3l1-5l-4-3l5-1Z" fill="#f2cf6b"/>`,

  finn: () => body('#2b2f3a', '#1d2029') + `<path d="M46 88L60 110L74 88Z" fill="#fbf8f2"/><path d="M56 92h8l-2 4l3 14l-5 4l-5-4l3-14l-2-4Z" fill="#e8735f"/>`
    + sh('<path d="M60 10L74 34H48Z"/>', '#7d9ab5', '#62809c')
    + sh('<path d="M24 58C24 36 40 26 60 26S96 36 96 58C96 76 80 88 60 88S24 76 24 58Z"/>', '#7d9ab5', '#62809c') + shine(42, 40)
    + `<path d="M34 64C40 82 80 82 86 64C80 70 40 70 34 64Z" fill="#eef1f4"/>`
    + `<path d="M38 66C48 80 72 80 82 66Z" fill="${INK}"/><path d="M40 67l3 5l3-4l3 5l3-5l3 5l3-5l3 5l3-5l3 5l3-5l3 5l3-4l3 4" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>`
    + `<path d="M40 56l12-2M80 56l-12-2" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>` + eyes(47, 73, 52, 0.8)
    + `<path d="M28 44C40 34 80 34 92 44L88 50C76 42 44 42 32 50Z" fill="#5fae8a" opacity=".92"/><path d="M30 44C42 32 78 32 90 44" fill="none" stroke="#3f8a69" stroke-width="2"/>`,

  blaze: () => body('#fbf8f2', '#e5e1d8') + `<path d="M40 92q20 16 40 0" fill="none" stroke="#e9b949" stroke-width="4"/><circle cx="60" cy="102" r="5" fill="#e9b949"/>`
    + sh('<circle cx="34" cy="32" r="11"/>', '#f08a3c', '#d4712a') + sh('<circle cx="86" cy="32" r="11"/>', '#f08a3c', '#d4712a') + `<circle cx="34" cy="32" r="5" fill="#fbf0e2"/><circle cx="86" cy="32" r="5" fill="#fbf0e2"/>`
    + headC('#f08a3c', '#d4712a', 31, 58)
    + `<path d="M52 28l4 10M60 27v12M68 28l-4 10M30 50l10 3M30 60l9 0M90 50l-10 3M90 60l-9 0" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M36 66C44 60 54 62 60 68C66 62 76 60 84 66C82 82 70 88 60 88S38 82 36 66Z" fill="#fbf0e2"/>`
    + `<path d="M42 54q6-4 12 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` + eyes(73, 73, 54, 0.85) + `<path d="M66 44l14-2" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`
    + `<path d="M55 66h10l-5 5Z" fill="#e07a8f"/><path d="M50 76q10 6 20 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,

  ember: () => body('#5fb39b', '#3f9480') + `<path d="M48 92h24l-4 32H52Z" fill="#cfe9d6"/><path d="M50 100h20M51 108h18M52 116h16" stroke="#9fd0b2" stroke-width="2"/>`
    + sh('<path d="M14 98C4 78 16 66 26 72C28 82 30 90 34 94Z"/>', '#4aa086', '#3f9480') + sh('<path d="M106 98C116 78 104 66 94 72C92 82 90 90 86 94Z"/>', '#4aa086', '#3f9480')
    + sh('<path d="M40 30C34 18 36 10 40 6C44 14 48 20 50 28Z"/>', '#f3ead9', '#dfd2bb') + sh('<path d="M80 30C86 18 84 10 80 6C76 14 72 20 70 28Z"/>', '#f3ead9', '#dfd2bb')
    + sh('<path d="M28 56C28 34 42 24 60 24S92 34 92 56C92 76 78 86 60 86S28 76 28 56Z"/>', '#5fb39b', '#3f9480') + shine(44, 38)
    + `<path d="M44 30l4 6l4-8l4 8l4-10l4 10l4-8l4 8l4-6l-2 10H46Z" fill="#e9b949"/><circle cx="60" cy="33" r="2" fill="#e8735f"/>`
    + `<circle cx="47" cy="54" r="7" fill="#fff"/><circle cx="73" cy="54" r="7" fill="#fff"/>` + eyes(48, 72, 55, 0.8)
    + `<ellipse cx="60" cy="70" rx="16" ry="10" fill="#7cc4ad"/><circle cx="54" cy="68" r="1.8" fill="#2f6f5f"/><circle cx="66" cy="68" r="1.8" fill="#2f6f5f"/>`
    + `<path d="M50 76q10 6 20 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M64 77l2 5l2-4" fill="#fff" stroke="${INK}" stroke-width="1"/>`
    + `<circle cx="86" cy="64" r="5" fill="#d9d9d4" opacity=".9"/><circle cx="94" cy="58" r="4" fill="#d9d9d4" opacity=".7"/><circle cx="100" cy="51" r="3" fill="#d9d9d4" opacity=".5"/>` + cheeks(40, 80, 64),
  basic: () => `<circle cx="60" cy="48" r="20" fill="#9b9ea4"/><path d="M22 124C22 96 38 80 60 80S98 96 98 124Z" fill="#9b9ea4"/>`,

  solara: () => [[-1, '#e8735f'], [1, '#e8735f']].map(([d]) => `<path d="M${60 + d * 20} 92C${60 + d * 50} 92 ${60 + d * 58} 64 ${60 + d * 56} 40C${60 + d * 48} 58 ${60 + d * 40} 62 ${60 + d * 34} 62C${60 + d * 44} 70 ${60 + d * 44} 80 ${60 + d * 20} 82Z" fill="#f0a15b"/><path d="M${60 + d * 20} 92C${60 + d * 42} 92 ${60 + d * 50} 76 ${60 + d * 50} 60C${60 + d * 42} 72 ${60 + d * 34} 76 ${60 + d * 22} 80Z" fill="#f2cf6b"/>`).join('')
    + sh('<path d="M36 124C36 100 46 90 60 90S84 100 84 124Z"/>', '#e8735f', '#c9573f')
    + sh('<path d="M60 14C64 24 72 22 76 14C78 26 72 32 70 34C78 32 82 26 84 22C86 34 80 42 76 44L44 44C40 42 34 34 36 22C38 26 42 32 50 34C48 32 42 26 44 14C48 22 56 24 60 14Z"/>', '#f2cf6b', '#e9a43b')
    + sh('<ellipse cx="60" cy="60" rx="22" ry="24"/>', '#f0844f', '#d4673a') + shine(50, 46)
    + `<path d="M48 54l9 2M72 54l-9 2" stroke="#7a2e1f" stroke-width="2.4" stroke-linecap="round"/><circle cx="51" cy="60" r="4.5" fill="#fff6d6"/><circle cx="69" cy="60" r="4.5" fill="#fff6d6"/><circle cx="51" cy="60" r="2.4" fill="${INK}"/><circle cx="69" cy="60" r="2.4" fill="${INK}"/>`
    + `<path d="M52 68L68 68L60 82Z" fill="#e9b949"/><path d="M52 68L68 68L60 73Z" fill="#c99a2e"/>`
    + [[30, 30], [92, 26], [22, 74], [98, 70], [60, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#f2cf6b"/>`).join(''),

  prism: () => sh('<path d="M34 124C34 100 44 88 60 88S86 100 86 124Z"/>', '#fbf8f2', '#e5e1d8')
    + ['#e6b3c8', '#f2cf6b', '#86c9bb', '#9dbbe8', '#bfb0e3'].map((c, i) => `<path d="M${78 - i * 3} ${30 + i * 2}C${96 + i * 3} ${44 + i * 8} ${92 + i * 2} ${80 + i * 6} ${100 - i * 2} ${110 - i}C${84 - i} ${100 - i * 3} ${78 - i * 2} ${76 - i * 6} ${70 - i * 2} ${44 + i * 4}Z" fill="${c}"/>`).join('')
    + sh('<path d="M40 40C40 26 50 20 62 20C78 20 84 34 82 50L80 76C80 88 72 94 60 94C48 94 40 88 40 78Z"/>', '#fbf8f2', '#e5e1d8') + shine(50, 32)
    + sh('<path d="M44 26L40 10L54 20Z"/>', '#fbf8f2', '#e5e1d8')
    + `<path d="M58 22L66 -2L70 22Z" fill="#e9b949"/><path d="M60 16l8-2M61 10l6-2M63 4l4-1" stroke="#c99a2e" stroke-width="1.6"/>`
    + ['#e6b3c8', '#f2cf6b', '#86c9bb', '#9dbbe8'].map((c, i) => `<circle cx="${50 + i * 7}" cy="${24 - (i % 2) * 3}" r="7" fill="${c}"/>`).join('')
    + eyes(52, 72, 52, 0.9) + `<path d="M46 47l-3-3M78 47l3-3" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`
    + `<ellipse cx="60" cy="80" rx="15" ry="11" fill="#f3d9e3"/><ellipse cx="55" cy="78" rx="2" ry="2.6" fill="#c98aa3"/><ellipse cx="65" cy="78" rx="2" ry="2.6" fill="#c98aa3"/>` + smile(55, 65, 86, 3, 2.2) + cheeks(44, 78, 64)
    + [[22, 28], [26, 90], [104, 22]].map(([x, y]) => `<path d="M${x} ${y - 5}l1.5 3.5l3.5 1.5l-3.5 1.5l-1.5 3.5l-1.5-3.5l-3.5-1.5l3.5-1.5Z" fill="#f2cf6b"/>`).join(''),

  abyss: () => [[6, 120, 30, 86], [20, 66, 34, 78], [114, 120, 90, 86], [100, 66, 86, 78], [40, 124, 48, 92], [80, 124, 72, 92]].map(([x, y, cx, cy]) => `<path d="M${cx} ${cy}Q${(x + cx) / 2} ${(y + cy) / 2 + 14} ${x} ${y}" fill="none" stroke="#2f6f78" stroke-width="11" stroke-linecap="round"/><path d="M${cx} ${cy}Q${(x + cx) / 2} ${(y + cy) / 2 + 14} ${x} ${y}" fill="none" stroke="#7fe0d0" stroke-width="2" stroke-dasharray="0 7" stroke-linecap="round"/>`).join('')
    + sh('<path d="M26 64C24 30 40 12 60 12S96 30 94 64C94 82 80 92 60 92S26 82 26 64Z"/>', '#3d8a92', '#2f6f78') + shine(44, 28, 9, 5)
    + `<circle cx="74" cy="28" r="4" fill="#2f6f78"/><circle cx="84" cy="40" r="2.6" fill="#2f6f78"/><circle cx="40" cy="34" r="3" fill="#2f6f78"/>`
    + `<path d="M38 22l6-14l6 12l10-16l10 16l6-12l6 14Z" fill="#e9b949"/><circle cx="60" cy="14" r="3" fill="#e8735f"/>`
    + `<ellipse cx="47" cy="58" rx="9" ry="7" fill="#d8ef5f"/><ellipse cx="73" cy="58" rx="9" ry="7" fill="#d8ef5f"/><rect x="45.5" y="52" width="3" height="12" rx="1.5" fill="${INK}"/><rect x="71.5" y="52" width="3" height="12" rx="1.5" fill="${INK}"/>`
    + `<path d="M38 48l16 4M82 48l-16 4" stroke="#1d4a50" stroke-width="3" stroke-linecap="round"/>` + `<path d="M50 76q10 6 20 0" fill="none" stroke="#1d4a50" stroke-width="2.8" stroke-linecap="round"/>`,

  nova: () => sh('<path d="M14 124C14 98 34 88 60 88S106 98 106 124Z"/>', '#2c3b5e', '#1f2a44')
    + [[30, 106], [44, 116], [76, 110], [92, 118], [62, 102]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#f2cf6b"/>`).join('')
    + `<ellipse cx="60" cy="22" rx="30" ry="7" fill="none" stroke="#e9b949" stroke-width="3"/>`
    + sh('<path d="M30 60C24 30 42 16 60 16S98 30 90 60C96 70 92 84 84 88C84 72 80 54 60 50C40 54 36 72 36 88C28 84 24 70 30 60Z"/>', '#bfb0e3', '#9d8bd0')
    + headC('#5d4fa0', '#4a3e86', 26, 60)
    + `<path d="M36 52C40 34 80 34 84 52C76 42 44 42 36 52Z" fill="#bfb0e3"/>`
    + [[44, 70], [76, 70], [52, 44], [70, 46], [60, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#f2cf6b"/>`).join('')
    + `<ellipse cx="50" cy="60" rx="4.5" ry="5.5" fill="#d8f6ff"/><ellipse cx="70" cy="60" rx="4.5" ry="5.5" fill="#d8f6ff"/><circle cx="50" cy="60" r="2" fill="#9dbbe8"/><circle cx="70" cy="60" r="2" fill="#9dbbe8"/>`
    + smile(53, 67, 72, 5, 2.4) + `<path d="M60 34l2.4 5l5.6.8l-4 3.9l1 5.5l-5-2.6l-5 2.6l1-5.5l-4-3.9l5.6-.8Z" fill="#f2cf6b"/>`,

  aurum: () => body('#9c3f3f', '#7f3030') + `<path d="M40 88L60 104L80 88" fill="none" stroke="#e9b949" stroke-width="4"/><circle cx="60" cy="104" r="5" fill="#e9b949"/>`
    + sh('<path d="M60 8C70 14 80 10 86 18C96 18 100 28 98 36C108 42 106 54 100 60C108 68 102 80 94 82C94 94 82 98 74 96C68 104 52 104 46 96C38 98 26 94 26 82C18 80 12 68 20 60C14 54 12 42 22 36C20 28 24 18 34 18C40 10 50 14 60 8Z"/>', '#d9a032', '#b9821f')
    + headC('#f2cf6b', '#d9b347', 25, 60)
    + `<path d="M40 30l6 10l6-12l8 10l8-10l6 12l6-10l-2 16H42Z" fill="#e9b949" stroke="#b9821f" stroke-width="1.5"/><circle cx="60" cy="36" r="2.6" fill="#e8735f"/><circle cx="48" cy="40" r="1.8" fill="#86c9bb"/><circle cx="72" cy="40" r="1.8" fill="#86c9bb"/>`
    + `<path d="M44 56q6-4 12 0M64 56q6-4 12 0" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`
    + `<path d="M44 66C50 62 56 64 60 68C64 64 70 62 76 66C74 80 66 84 60 84S46 80 44 66Z" fill="#fbf0d6"/><path d="M55 66h10l-5 5Z" fill="#7a4e33"/><path d="M52 76q8 5 16 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,

  // Funny rares
  toasty: () => body('#9aa3ad', '#7d8791')
    + sh('<rect x="26" y="40" width="68" height="56" rx="14"/>', '#c9ced4', '#a9b0b8') + shine(40, 50, 8, 4)
    + sh('<rect x="36" y="14" width="22" height="34" rx="8"/>', '#e8b26a', '#c98f45') + sh('<rect x="62" y="18" width="22" height="30" rx="8"/>', '#e8b26a', '#c98f45')
    + `<rect x="40" y="18" width="14" height="26" rx="5" fill="#f3d9a6"/><rect x="66" y="22" width="14" height="22" rx="5" fill="#f3d9a6"/>`
    + `<rect x="34" y="38" width="52" height="5" rx="2" fill="#6b6e74"/><rect x="94" y="56" width="10" height="5" rx="2.5" fill="#6b6e74"/>`
    + eyes(48, 72, 62) + `<path d="M44 52l10 3M76 52l-10 3" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>` + grin(48, 72, 74, 7)
    + `<path d="M22 66l-10-20l6-2" fill="none" stroke="#e9b949" stroke-width="4" stroke-linecap="round"/><path d="M8 40l10 4" stroke="#b9821f" stroke-width="4" stroke-linecap="round"/>`,

  pickle: () => body('#2f4f7a', '#243e61') + `<path d="M48 90l12 10l12-10" fill="none" stroke="#e9b949" stroke-width="3"/>`
    + sh('<ellipse cx="60" cy="62" rx="24" ry="36"/>', '#7fae4a', '#5f8f33') + shine(48, 44, 6, 10)
    + [[50, 44], [72, 56], [46, 76], [70, 84], [58, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#5f8f33"/>`).join('')
    + sh('<path d="M30 30Q60 12 90 30L86 36H34Z"/>', '#fbf8f2', '#dcd8cf') + `<rect x="32" y="34" width="56" height="6" rx="3" fill="${INK}"/><circle cx="60" cy="26" r="4" fill="#e9b949"/>`
    + `<circle cx="70" cy="56" r="9" fill="none" stroke="#e9b949" stroke-width="2.2"/><path d="M79 56l6 20" stroke="#e9b949" stroke-width="1.6"/>`
    + eyes(50, 70, 56, 0.9) + `<path d="M48 74q4-2 8 0q4 2 8 0q4-2 8 0" fill="none" stroke="#3d5a20" stroke-width="3" stroke-linecap="round"/>` + smile(50, 70, 80, 5),

  honk: () => body('#fbf8f2', '#e2ddd2')
    + sh('<path d="M44 96C40 70 46 40 60 34C74 40 80 70 76 96Z"/>', '#fbf8f2', '#e2ddd2')
    + headC('#fbf8f2', '#e2ddd2', 22, 40)
    + `<path d="M66 44L96 48L66 54Z" fill="#f0a15b"/><path d="M66 50L94 49" stroke="#c97a35" stroke-width="1.5"/>`
    + `<g transform="rotate(14 92 56)"><rect x="80" y="44" width="20" height="28" rx="3" fill="#fff" stroke="#c9c6ce" stroke-width="1.5"/><path d="M90 52c-3 3-5 5-5 7a2.5 2.5 0 0 0 5 1a2.5 2.5 0 0 0 5-1c0-2-2-4-5-7Z" fill="#e8735f"/><text x="83" y="70" font-size="7" font-family="Inter,sans-serif" font-weight="700" fill="#e8735f">A</text></g>`
    + `<ellipse cx="58" cy="36" rx="3.4" ry="4.2" fill="${INK}"/><circle cx="57" cy="34.4" r="1.2" fill="#fff"/><path d="M52 28l10 3" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`
    + `<path d="M30 112q10-8 16 0M74 112q10-8 16 0" fill="none" stroke="#f0a15b" stroke-width="5" stroke-linecap="round"/>`,

  lint: () => sh('<path d="M40 18H76V70C76 70 96 74 98 92C100 108 86 116 70 112L46 106C36 104 40 90 40 80Z"/>', '#e8735f', '#cc5a47') + shine(52, 34, 5, 9)
    + [30, 42, 54].map((y) => `<rect x="40" y="${y}" width="36" height="5" fill="#fbf8f2"/>`).join('')
    + `<rect x="38" y="14" width="40" height="8" rx="4" fill="#fbf8f2"/>`
    + `<circle cx="52" cy="76" r="9" fill="#fff"/><circle cx="70" cy="80" r="7" fill="#fff"/><circle cx="54" cy="79" r="4" fill="${INK}"/><circle cx="67" cy="78" r="3.4" fill="${INK}"/>`
    + `<ellipse cx="66" cy="98" rx="7" ry="5" fill="${INK}"/><ellipse cx="66" cy="100" rx="4" ry="2" fill="#f08fa0"/>`
    + `<circle cx="88" cy="104" r="2" fill="#c9c6ce"/><circle cx="94" cy="96" r="1.5" fill="#c9c6ce"/><circle cx="30" cy="100" r="2" fill="#c9c6ce"/>`,

  spud: () => sh('<rect x="10" y="84" width="100" height="40" rx="14"/>', '#86c9bb', '#6aae9f') + `<rect x="18" y="80" width="84" height="12" rx="6" fill="#9fd6ca"/>`
    + sh('<ellipse cx="60" cy="66" rx="32" ry="28"/>', '#c9955b', '#a87842') + shine(46, 50)
    + [[44, 78], [78, 74], [70, 48], [42, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#8c6436"/>`).join('')
    + sleepy(50, 70, 60) + `<path d="M50 74q10 4 20 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`
    + `<g transform="rotate(-20 92 78)"><rect x="84" y="62" width="14" height="30" rx="4" fill="#3a3b3e"/><circle cx="91" cy="68" r="2.4" fill="#e8735f"/><rect x="88" y="74" width="6" height="2" fill="#9b9ea4"/><rect x="88" y="79" width="6" height="2" fill="#9b9ea4"/></g>`
    + `<path d="M30 30l6 6M36 30l-6 6" stroke="${INK}" stroke-width="2" opacity=".5"/><text x="74" y="30" font-size="12" font-family="Inter,sans-serif" font-weight="700" fill="${INK}" opacity=".5">z z</text>`,

  prickles: () => `<ellipse cx="60" cy="112" rx="26" ry="10" fill="#d6c3a0"/>` + sh('<path d="M38 100h44l-4 20H42Z"/>', '#e8735f', '#cc5a47')
    + sh('<path d="M34 70C20 70 16 56 18 44C20 36 30 38 30 48V58H40Z"/>', '#7dbb5c', '#62a046')
    + sh('<path d="M86 70C100 70 104 56 102 44C100 36 90 38 90 48V58H80Z"/>', '#7dbb5c', '#62a046')
    + sh('<rect x="38" y="24" width="44" height="80" rx="22"/>', '#8cc66a', '#6aa64c') + shine(50, 38, 5, 9)
    + [[44, 42], [76, 46], [42, 80], [78, 84], [60, 96], [22, 48], [98, 48]].map(([x, y]) => `<path d="M${x} ${y}l-3-4M${x} ${y}l3-4" stroke="#fbf8f2" stroke-width="1.6" stroke-linecap="round"/>`).join('')
    + `<circle cx="60" cy="22" r="6" fill="#f08fa0"/><circle cx="60" cy="22" r="2.4" fill="#f2cf6b"/>`
    + eyes(51, 69, 54, 0.95) + cheeks(46, 74, 64) + `<path d="M54 66Q60 74 66 66" fill="${INK}"/>`
};

// ---------- Holiday skins (Dave, Dec 5 2026) ----------
// Won, never bought: each one can only be earned while its season is on (public/season.js), by playing in
// that season. Once won it's yours for good, in every room, with no keep line. They can be things, not only
// characters: a candy cane, a gingerbread man, a snowman, an ornament.
const face = (x1, x2, y, s = 0.8) => eyes(x1, x2, y, s) + smile(x1 + 3, x2 - 3, y + 9, 5, 2.4);
const HART = {
  // Christmas
  candycane: () => `<g transform="rotate(-14 60 64)"><path d="M70 108V46a14 14 0 0 0-28 0v6" fill="none" stroke="#f7f3ec" stroke-width="16" stroke-linecap="round"/><path d="M70 108V46a14 14 0 0 0-28 0v6" fill="none" stroke="#d9473e" stroke-width="16" stroke-linecap="round" stroke-dasharray="7 8"/><path d="M64 38a10 10 0 0 0-12-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>`
    + `<path d="M50 74l-14-8 2 18Z M50 74l14-8-2 18Z" fill="#4fb07a"/><circle cx="50" cy="75" r="5" fill="#3d9466"/>`,
  ornament: () => `<rect x="52" y="14" width="16" height="12" rx="3" fill="#e9b949"/><path d="M60 14q-6-10 0-10q6 0 0 10" fill="none" stroke="#b9821f" stroke-width="2.4"/>`
    + sh('<circle cx="60" cy="68" r="40"/>', '#d9473e', '#b8352e') + `<path d="M22 58h76M21 78h78" stroke="#f2cf6b" stroke-width="6"/>`
    + [36, 52, 68, 84].map((x) => `<path d="M${x} 68l4-6l4 6l-4 6Z" fill="#f7f3ec"/>`).join('') + shine(42, 46, 10, 6),
  gingerbread: () => sh('<path d="M60 14a18 18 0 0 1 14 29h18a10 10 0 0 1 0 20H80l8 34a10 10 0 0 1-18 8l-10-20l-10 20a10 10 0 0 1-18-8l8-34H28a10 10 0 0 1 0-20h18A18 18 0 0 1 60 14Z"/>', '#c9824a', '#a8673a')
    + `<path d="M24 50q4 4 8 0M88 50q4 4 8 0M40 104q4 3 8 0M72 104q4 3 8 0" fill="none" stroke="#fbf6ec" stroke-width="2.6" stroke-linecap="round"/>`
    + eyes(53, 67, 30, 0.65) + smile(54, 66, 37, 4, 2.2).replace(INK, '#fbf6ec') + cheeks(48, 72, 36)
    + `<circle cx="60" cy="58" r="3.4" fill="#d9473e"/><circle cx="60" cy="70" r="3.4" fill="#4fb07a"/><circle cx="60" cy="82" r="3.4" fill="#f7f3ec"/><path d="M52 47l8 4l8-4l-2 6l-6-2l-6 2Z" fill="#d9473e"/>`,
  snowman: () => sh('<circle cx="60" cy="96" r="30"/>', '#ffffff', '#dfe6ee') + sh('<circle cx="60" cy="54" r="24"/>', '#ffffff', '#dfe6ee')
    + `<path d="M36 70q24 12 48 0l-2 8q-22 10-44 0Z" fill="#d9473e"/><path d="M70 74l6 22l8-2l-6-20Z" fill="#b8352e"/>`
    + `<rect x="38" y="28" width="44" height="6" rx="3" fill="#2b2f3a"/><rect x="45" y="4" width="30" height="26" rx="3" fill="#2b2f3a"/><rect x="45" y="22" width="30" height="5" fill="#4fb07a"/><circle cx="72" cy="24" r="3" fill="#d9473e"/>`
    + eyes(52, 68, 50, 0.65) + `<path d="M60 56l16 4l-16 3Z" fill="#f0a15b"/>` + [50, 55, 60, 65, 70].map((x, i) => `<circle cx="${x}" cy="${66 - Math.abs(i - 2) * 1.5}" r="1.6" fill="${INK}"/>`).join('') + cheeks(44, 76, 58)
    + `<circle cx="60" cy="90" r="3" fill="${INK}"/><circle cx="60" cy="102" r="3" fill="${INK}"/>`,
  // Halloween
  candycorn: () => sh('<path d="M60 12C70 12 98 86 98 98Q98 110 60 110Q22 110 22 98C22 86 50 12 60 12Z"/>', '#f7f3ec', '#e2dccf')
    + `<clipPath id="hcc"><path d="M60 12C70 12 98 86 98 98Q98 110 60 110Q22 110 22 98C22 86 50 12 60 12Z"/></clipPath><g clip-path="url(#hcc)"><rect x="0" y="80" width="120" height="40" fill="#f2c94c"/><rect x="0" y="44" width="120" height="36" fill="#f0a15b"/></g>`
    + face(50, 70, 62) + shine(48, 30, 4, 9),
  pumpkin: () => `<path d="M60 26q-2-12 8-16" fill="none" stroke="#5f8f33" stroke-width="6" stroke-linecap="round"/><path d="M66 22q12-10 20-2q-10 2-14 8" fill="#7dbb5c"/>`
    + sh('<ellipse cx="38" cy="70" rx="22" ry="38"/>', '#f08a3c', '#d8712a') + sh('<ellipse cx="82" cy="70" rx="22" ry="38"/>', '#f08a3c', '#d8712a') + sh('<ellipse cx="60" cy="70" rx="24" ry="40"/>', '#f49a4c', '#de7d34')
    + `<path d="M40 58l10-8l6 10Z M80 58l-10-8l-6 10Z" fill="#3a2410"/><path d="M36 76q24 22 48 0l-6 4l-4-4l-6 6l-6-6l-6 6l-6-6l-4 4Z" fill="#3a2410"/>`,
  ghost: () => sh('<path d="M24 112V58a36 36 0 0 1 72 0v54l-12-10l-12 10l-12-10l-12 10l-12-10Z"/>', '#ffffff', '#e4e1ea') + shine(42, 40, 8, 5)
    + `<ellipse cx="48" cy="58" rx="6" ry="8" fill="${INK}"/><ellipse cx="72" cy="58" rx="6" ry="8" fill="${INK}"/><circle cx="46" cy="55" r="2" fill="#fff"/><circle cx="70" cy="55" r="2" fill="#fff"/><ellipse cx="60" cy="78" rx="6" ry="7" fill="${INK}"/>` + cheeks(38, 82, 70),
  blackcat: () => body('#2b2f3a', '#1d2029') + sh('<path d="M34 46L30 20L52 34Z"/>', '#2b2f3a', '#1d2029') + sh('<path d="M86 46L90 20L68 34Z"/>', '#2b2f3a', '#1d2029') + headC('#343846', '#232631', 29, 60)
    + `<ellipse cx="48" cy="58" rx="7" ry="8" fill="#c7e86a"/><ellipse cx="72" cy="58" rx="7" ry="8" fill="#c7e86a"/><ellipse cx="48" cy="58" rx="2" ry="6" fill="${INK}"/><ellipse cx="72" cy="58" rx="2" ry="6" fill="${INK}"/><path d="M57 68h6l-3 3Z" fill="#f08fa0"/><path d="M54 74q3 3 6 0q3 3 6 0" fill="none" stroke="#9b9ea4" stroke-width="2" stroke-linecap="round"/>`
    + `<path d="M28 28L60 22L92 28L80 32H40Z" fill="#7a5bbf"/><path d="M44 30L58 -2L76 30Z" fill="#7a5bbf"/><rect x="44" y="24" width="32" height="5" fill="#f2cf6b"/>`,
  // Thanksgiving
  corn: () => `<g transform="rotate(-20 60 60)">${sh('<ellipse cx="60" cy="54" rx="20" ry="40"/>', '#f2cf6b', '#d9b347')}${[0, 1, 2, 3, 4, 5, 6].map((r) => [-10, 0, 10].map((dx) => `<circle cx="${60 + dx}" cy="${26 + r * 9}" r="3.6" fill="#f7dc7e" opacity=".9"/>`).join('')).join('')}`
    + `<path d="M58 112C30 100 30 66 40 50C44 76 52 90 60 96Z" fill="#7dbb5c"/><path d="M62 112C90 100 90 66 80 50C76 76 68 90 60 96Z" fill="#62a046"/></g>`,
  piepie: () => sh('<path d="M14 66h92l-8 32H22Z"/>', '#c98a44', '#a8702f') + sh('<path d="M14 66C14 48 34 36 60 36S106 48 106 66Z"/>', '#e8a75a', '#cf8d40')
    + `<path d="M14 66q8-8 16 0q8-8 16 0q8-8 14 0q8-8 16 0q8-8 14 0q8-8 16 0" fill="none" stroke="#a8702f" stroke-width="4"/>`
    + `<ellipse cx="60" cy="34" rx="16" ry="9" fill="#fbf6ec"/><path d="M60 22q4 4 0 8" stroke="#fbf6ec" stroke-width="6" stroke-linecap="round"/>` + face(48, 72, 78, 0.7),
  acorn: () => sh('<path d="M30 54h60c0 34-14 54-30 58C44 108 30 88 30 54Z"/>', '#c9955b', '#a87842') + shine(44, 70, 5, 9)
    + sh('<path d="M24 56C24 36 40 26 60 26S96 36 96 56Z"/>', '#8a5a3b', '#6e452b') + `<path d="M34 46h52M30 54h60" stroke="#6e452b" stroke-width="2" stroke-dasharray="4 4"/><path d="M60 26q0-12 10-14" fill="none" stroke="#6e452b" stroke-width="5" stroke-linecap="round"/>`
    + face(50, 70, 76, 0.7) + cheeks(42, 78, 84),
  turkey: () => [['#d9473e', -60], ['#f0a15b', -30], ['#f2cf6b', 0], ['#f0a15b', 30], ['#d9473e', 60]].map(([c, a]) => `<ellipse cx="60" cy="30" rx="11" ry="30" fill="${c}" transform="rotate(${a} 60 72)"/>`).join('')
    + sh('<ellipse cx="60" cy="86" rx="28" ry="26"/>', '#8a5a3b', '#6e452b') + sh('<circle cx="60" cy="56" r="18"/>', '#9c6a45', '#7a4f31')
    + eyes(53, 67, 52, 0.6) + `<path d="M55 58h10l-5 7Z" fill="#f2cf6b"/><path d="M62 62q4 8 0 12q-4-4 0-12" fill="#d9473e"/>`,
  // Valentine's
  candyheart: () => sh('<path d="M60 108S14 80 14 48a22 22 0 0 1 46-10a22 22 0 0 1 46 10c0 32-46 60-46 60Z"/>', '#f6b5c4', '#e897aa') + shine(36, 40, 8, 5)
    + `<text x="60" y="70" font-size="18" font-family="Inter,sans-serif" font-weight="800" text-anchor="middle" fill="#c9506a">BE MINE</text>`,
  loveletter: () => sh('<rect x="14" y="34" width="92" height="64" rx="8"/>', '#fbf6ec', '#e7dfd0') + `<path d="M14 40l46 34l46-34" fill="none" stroke="#e7dfd0" stroke-width="4"/>`
    + `<path d="M60 86s-14-8-14-17a7 7 0 0 1 14-3a7 7 0 0 1 14 3c0 9-14 17-14 17Z" fill="#e8607a"/>`,
  rose: () => `<path d="M60 112V58" stroke="#4f8a35" stroke-width="6" stroke-linecap="round"/><path d="M60 88q-20-6-24-22q16 2 24 16Z" fill="#7dbb5c"/><path d="M60 96q20-4 26-18q-16 0-26 12Z" fill="#62a046"/>`
    + sh('<path d="M60 64C34 64 30 40 36 24C44 32 52 26 60 16C68 26 76 32 84 24C90 40 86 64 60 64Z"/>', '#e8607a', '#c9465f') + `<path d="M48 38q12-10 24 0q-6 10-12 4q-6 6-12-4Z" fill="#c9465f"/>`,
  cupidbear: () => body('#c99a6b', '#a87d52') + `<path d="M60 112s-12-7-12-15a6 6 0 0 1 12-3a6 6 0 0 1 12 3c0 8-12 15-12 15Z" fill="#e8607a"/>`
    + sh('<circle cx="36" cy="34" r="11"/>', '#c99a6b', '#a87d52') + sh('<circle cx="84" cy="34" r="11"/>', '#c99a6b', '#a87d52') + headC('#c99a6b', '#a87d52', 29, 58)
    + `<ellipse cx="60" cy="70" rx="13" ry="10" fill="#efdcbf"/><ellipse cx="60" cy="66" rx="5" ry="3.6" fill="${INK}"/>` + eyes(48, 72, 54, 0.8) + smile(54, 66, 72, 4, 2.2) + cheeks(40, 80, 66)
    + `<path d="M84 18l-6 6M84 18h-6M84 18v6" stroke="#f2cf6b" stroke-width="2.4" stroke-linecap="round"/><path d="M40 10q-8 12 4 14" fill="none" stroke="#fbf6ec" stroke-width="4" stroke-linecap="round"/>`,
  // Spring
  tulip: () => `<path d="M60 112V64" stroke="#4f8a35" stroke-width="6" stroke-linecap="round"/><path d="M60 100q-26-4-30-30q22 4 30 22Z" fill="#7dbb5c"/>`
    + sh('<path d="M34 30l13 10l13-18l13 18l13-10v24a26 26 0 0 1-52 0Z"/>', '#f08fa0', '#d9708a') + face(50, 70, 50, 0.65),
  paintedegg: () => sh('<ellipse cx="60" cy="64" rx="34" ry="44"/>', '#bfb0e3', '#a593cf') + `<path d="M27 56l8-6l8 6l8-6l8 6l8-6l8 6l8-6l8 6" stroke="#f2cf6b" stroke-width="5" fill="none"/><path d="M28 80h64" stroke="#86c9bb" stroke-width="6"/>`
    + [40, 60, 80].map((x) => `<circle cx="${x}" cy="94" r="3.4" fill="#f7f3ec"/>`).join('') + shine(46, 34, 6, 10),
  chick: () => sh('<ellipse cx="60" cy="68" rx="36" ry="38"/>', '#f7d553', '#e2bd3a') + `<path d="M56 30q0-12 6-14q-2 6 2 12" fill="#e2bd3a"/>`
    + eyes(48, 72, 60, 0.8) + `<path d="M54 68h12l-6 8Z" fill="#f0a15b"/>` + cheeks(40, 80, 72)
    + `<path d="M24 92l12-8l8 10l10-8l8 10l10-8l8 10l10-8l8 8v24H24Z" fill="#fbf6ec"/><path d="M24 92l12-8l8 10l10-8l8 10l10-8l8 10l10-8l8 8" fill="none" stroke="#e2dccf" stroke-width="2"/>`,
  bunny: () => body('#f3ead9', '#dfd2bb') + sh('<ellipse cx="46" cy="26" rx="9" ry="24"/>', '#f3ead9', '#dfd2bb') + sh('<ellipse cx="74" cy="26" rx="9" ry="24"/>', '#f3ead9', '#dfd2bb')
    + `<ellipse cx="46" cy="28" rx="4" ry="16" fill="#f3b3c0"/><ellipse cx="74" cy="28" rx="4" ry="16" fill="#f3b3c0"/>` + headC('#f7f0e3', '#e3d6c0', 28, 62)
    + eyes(49, 71, 60, 0.8) + `<path d="M56 68h8l-4 4Z" fill="#f08fa0"/><path d="M60 72v4M54 78q6 4 12 0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>` + cheeks(40, 80, 70)
    + `<path d="M36 100l8 6l8-6" fill="none" stroke="#a98be0" stroke-width="4"/>`,
  // Summer
  watermelon: () => sh('<path d="M10 44h100a50 50 0 0 1-100 0Z"/>', '#4fb07a', '#3d9466') + `<path d="M18 44h84a42 42 0 0 1-84 0Z" fill="#fbf6ec"/><path d="M22 44h76a38 38 0 0 1-76 0Z" fill="#f0708a"/>`
    + [[40, 54], [80, 54], [50, 72], [70, 72], [60, 58]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="3.4" fill="${INK}"/>`).join('') + happy(46, 74, 48).replace(/stroke-width="2.8"/g, 'stroke-width="2.4"'),
  beachball: () => `<clipPath id="hbb"><circle cx="60" cy="62" r="44"/></clipPath><g clip-path="url(#hbb)"><rect width="120" height="120" fill="#f7f3ec"/>`
    + [['#e8574c', -60], ['#f2cf6b', 0], ['#3fb8c8', 60]].map(([c, a]) => `<path d="M60 62L46 14Q60 8 74 14Z" fill="${c}" transform="rotate(${a} 60 62) scale(1)" />`).join('')
    + [['#e8574c', 120], ['#f2cf6b', 180], ['#3fb8c8', 240]].map(([c, a]) => `<path d="M60 62L46 14Q60 8 74 14Z" fill="${c}" transform="rotate(${a} 60 62)" opacity=".85"/>`).join('')
    + `<ellipse cx="60" cy="96" rx="60" ry="20" fill="#000" opacity=".06"/></g><circle cx="60" cy="62" r="7" fill="#fff"/>` + shine(40, 40, 9, 5),
  icepop: () => `<rect x="54" y="86" width="12" height="28" rx="5" fill="#e3c9a1"/>` + sh('<path d="M32 40a28 28 0 0 1 56 0v46a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6Z"/>', '#f0708a', '#d9576f')
    + `<path d="M32 58h56v14H32Z" fill="#f2cf6b"/><path d="M32 72h56v14a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6Z" fill="#3fb8c8"/>` + face(50, 70, 38, 0.7) + shine(42, 26, 4, 8),
  crab: () => sh('<path d="M18 46a10 10 0 0 1 16-10l-4 10l10 2a10 10 0 0 1-22-2Z"/>', '#e8574c', '#c9453b') + sh('<path d="M102 46a10 10 0 0 0-16-10l4 10l-10 2a10 10 0 0 0 22-2Z"/>', '#e8574c', '#c9453b')
    + `<path d="M30 52l10 18M90 52l-10 18M26 92l-12 10M28 100l-8 14M94 92l12 10M92 100l8 14" stroke="#c9453b" stroke-width="5" stroke-linecap="round"/>`
    + sh('<ellipse cx="60" cy="84" rx="38" ry="26"/>', '#e8574c', '#c9453b') + `<path d="M50 60v-12M70 60v-12" stroke="#c9453b" stroke-width="4"/><circle cx="50" cy="46" r="7" fill="#fff"/><circle cx="70" cy="46" r="7" fill="#fff"/>`
    + eyes(50, 70, 47, 0.7) + smile(52, 68, 84, 6, 2.6) + cheeks(36, 84, 82),
};
Object.assign(ART, HART);

// [id, name, season, background, line, goal]. Goals: play N games, win N games, or play on N different days,
// all counted from when the season came on. Kept small so a 5-year-old gets one in a day or two.
const GOALS = { play3: { kind: 'play', n: 3 }, win3: { kind: 'win', n: 3 }, days5: { kind: 'days', n: 5 }, win10: { kind: 'win', n: 10 } };
const HOLI = [
  ['candycane', 'Candy Cane', 'christmas', '#d7ecdf', 'Sweet, striped and a little bit sticky.', 'play3'],
  ['ornament', 'Ornament', 'christmas', '#dfe6f2', 'Hangs out on the best branch.', 'win3'],
  ['gingerbread', 'Gingerbread Man', 'christmas', '#f1e2cc', 'Run, run, as fast as you can.', 'days5'],
  ['snowman', 'Snowman', 'christmas', '#dbe7f1', 'Cool under pressure. Very cool.', 'win10'],
  ['candycorn', 'Candy Corn', 'halloween', '#ece4f3', 'Three colors of trouble.', 'play3'],
  ['pumpkin', 'Jack', 'halloween', '#e6e0ef', 'Grinning since sundown.', 'win3'],
  ['ghost', 'Boo', 'halloween', '#e2e6ee', 'Shy until the last card.', 'days5'],
  ['blackcat', 'Midnight', 'halloween', '#ece6d3', 'Crosses your path. Takes your pot.', 'win10'],
  ['corn', 'Corn Cob', 'thanksgiving', '#e9ecd9', 'All ears at the table.', 'play3'],
  ['piepie', 'Pumpkin Pie', 'thanksgiving', '#f1e6d4', 'Saves room for one more round.', 'win3'],
  ['acorn', 'Acorn', 'thanksgiving', '#e8ead8', 'Small now. Mighty later.', 'days5'],
  ['turkey', 'Gobbles', 'thanksgiving', '#efe5d6', 'Thankful for every win.', 'win10'],
  ['candyheart', 'Candy Heart', 'valentines', '#f4e4e8', 'Says it all in two words.', 'play3'],
  ['loveletter', 'Love Letter', 'valentines', '#efdde3', 'Sealed with a winning hand.', 'win3'],
  ['rose', 'Rose', 'valentines', '#e7ecdf', 'Sweet, with a few thorns.', 'days5'],
  ['cupidbear', 'Cupid Bear', 'valentines', '#f2e3e7', 'Never misses.', 'win10'],
  ['tulip', 'Tulip', 'spring', '#e5eedf', 'First up every spring.', 'play3'],
  ['paintedegg', 'Painted Egg', 'spring', '#f1ecd8', 'Hidden somewhere good.', 'win3'],
  ['chick', 'Peep', 'spring', '#e2ebf0', 'Just hatched. Already winning.', 'days5'],
  ['bunny', 'Hoppy', 'spring', '#e8e4f1', 'Hops straight to the front.', 'win10'],
  ['watermelon', 'Watermelon', 'summer', '#e3eee6', 'One slice of summer.', 'play3'],
  ['beachball', 'Beach Ball', 'summer', '#e0edf1', 'Always up for a game.', 'win3'],
  ['icepop', 'Ice Pop', 'summer', '#f2eadb', 'Keeps cool on hot streaks.', 'days5'],
  ['crab', 'Pinch', 'summer', '#e1ecf0', 'Walks sideways into first place.', 'win10'],
];

// Order is price order. [id, name, kind, vibe, background, line]
const LIST = [
  ['biscuit', 'Biscuit', 'animal', 'funny', '#f2cf6b', 'Thinks every card is a treat.'],
  ['pebble', 'Pebble', 'animal', 'funny', '#9dbbe8', 'Catches flies between turns.'],
  ['nana', 'Nana Rollers', 'person', 'funny', '#e6b3c8', 'Sweet as pie. Will take your chips.'],
  ['nibbles', 'Nibbles', 'animal', 'funny', '#b5cf9a', 'Stores spare chips in her cheeks.'],
  ['quackers', 'Quackers', 'animal', 'funny', '#9dbbe8', 'Always ready for a pool party.'],
  ['truffle', 'Truffle', 'animal', 'funny', '#86c9bb', 'Happiest pig at the table.'],
  ['lento', 'Lento', 'animal', 'funny', '#b5cf9a', 'Takes his turn. Eventually.'],
  ['gus', 'Chef Gus', 'person', 'funny', '#e3c9a1', 'Cooks up a winning hand.'],
  ['waddles', 'Sir Waddles', 'animal', 'funny', '#9dbbe8', 'Plays only in formal wear.'],
  ['grumbles', 'Grumbles', 'animal', 'funny', '#bfb0e3', 'Has never once been impressed.'],
  ['kai', 'Kai', 'person', 'cool', '#9dbbe8', 'Rides every winning streak.'],
  ['hoot', 'Professor Hoot', 'animal', 'cool', '#e3c9a1', 'Has read every rule book twice.'],
  ['lulu', 'Lulu', 'animal', 'funny', '#e6b3c8', 'Fabulous fringe, fierce player.'],
  ['bandit', 'Bandit', 'animal', 'cool', '#f2cf6b', 'Where did that ace come from?'],
  ['pops', 'Pops', 'person', 'funny', '#b5cf9a', 'Back in my day we played for buttons.'],
  ['inky', 'Inky', 'animal', 'funny', '#bfb0e3', 'Eight arms, three hands of cards.'],
  ['dusty', 'Dusty', 'person', 'cool', '#d6c3a0', 'Fastest draw in the family.'],
  ['gumleaf', 'Gumleaf', 'animal', 'cool', '#86c9bb', 'Plays with headphones on.'],
  ['barnacle', 'Captain Barnacle', 'person', 'funny', '#9dbbe8', 'Buries his winnings. Forgets where.'],
  ['disco', 'Disco Dee', 'person', 'cool', '#bfb0e3', 'Dances after every win.'],
  ['bruno', 'Bruno', 'animal', 'cool', '#f2cf6b', 'Big bear, big bets.'],
  ['riff', 'Riff', 'person', 'cool', '#e6b3c8', 'Turns every round up to eleven.'],
  ['shadow', 'Shadow', 'person', 'cool', '#86c9bb', 'You never see the winning card coming.'],
  ['cosmo', 'Cosmo', 'person', 'cool', '#bfb0e3', 'Plays from orbit.'],
  ['rook', 'Rook', 'animal', 'cool', '#f2cf6b', 'Too cool to show his cards.'],
  ['bolt', 'Bolt', 'person', 'cool', '#e6b3c8', 'Calculates the odds. Out loud.'],
  ['merla', 'Merla', 'person', 'cool', '#bfb0e3', 'A little magic in every deal.'],
  ['finn', 'Finn', 'animal', 'cool', '#9dbbe8', 'The original card shark.'],
  ['blaze', 'Blaze', 'animal', 'cool', '#f2cf6b', 'Never blinks first.'],
  ['ember', 'Ember', 'animal', 'cool', '#e6b3c8', 'Rules the table. Wears the crown.'],
];

// Funny rares, between Ember and the super rares. [id, name, kind, background, line, buy-ins, wins needed]
const FUNNY = [
  ['toasty', 'Sir Toasty', 'thing', '#f2cf6b', 'Pops up with a winning hand.', 3.5, 10],
  ['pickle', 'Captain Pickle', 'thing', '#9dbbe8', 'In a bit of a pickle. Every round.', 3.5, 15],
  ['honk', 'Honk', 'animal', '#86c9bb', 'Stole your ace. Not sorry.', 3.5, 20],
  ['lint', 'Lint', 'thing', '#bfb0e3', 'The sock the dryer ate.', 3.5, 25],
  ['spud', 'Spud', 'thing', '#f2cf6b', 'Wins without leaving the couch.', 3.5, 30],
  ['prickles', 'Prickles', 'thing', '#e6b3c8', 'Just wants a hug. Please.', 3.5, 40],
];

// [id, name, kind, background, line, buy-ins, wins needed]
const RARE = [
  ['solara', 'Solara', 'animal', '#2b1d16', 'Rises from every losing streak.', 4, 25],
  ['prism', 'Prism', 'animal', '#2c3b5e', 'Seen once a decade. Maybe.', 5, 50],
  ['abyss', 'Abyss', 'animal', '#12333a', 'Pulls every pot down to the deep.', 6, 100],
  ['nova', 'Nova', 'person', '#121a33', 'Born in a supernova. Shuffles light.', 7, 150],
  ['aurum', 'Aurum', 'animal', '#3a1d1d', 'The crown of the whole house.', 8, 250],
];

// Backgrounds sit behind the drawing, so they stay quiet (Dave, Dec 5 2026: "too vivid, they take away from
// the character"). Each list color keeps its hue but loses most of its saturation and moves toward a soft
// light ground; the dark super-rare grounds stay dark and lose some saturation.
function softBg(hex) {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b); const min = Math.min(r, g, b);
  let l = (max + min) / 2; const d = max - min;
  let s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let hue = 0;
  if (d) hue = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  hue = (hue * 60 + 360) % 360;
  if (l > 0.4) { s *= 0.42; l += (0.9 - l) * 0.55; } else s *= 0.55;
  const c = (1 - Math.abs(2 * l - 1)) * s; const x = c * (1 - Math.abs(((hue / 60) % 2) - 1)); const m = l - c / 2;
  const [R, G, B] = hue < 60 ? [c, x, 0] : hue < 120 ? [x, c, 0] : hue < 180 ? [0, c, x] : hue < 240 ? [0, x, c] : hue < 300 ? [x, 0, c] : [c, 0, x];
  return `#${[R, G, B].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('')}`;
}

const BASIC = { id: 'basic', name: 'Player', kind: 'person', vibe: 'basic', tier: 'basic', bg: '#e8e8e4', line: 'Everyone starts here.', buyIns: 0, wins: 0 };
const CHARACTERS = [
  BASIC,
  ...LIST.map(([id, name, kind, vibe, bg, line], i) => ({ id, name, kind, vibe, bg: softBg(bg), line, tier: 'common', buyIns: i < 6 ? (i + 1) * CHIP_STEP : (i - 5) * BUY_STEP, wins: 0 })),
  ...FUNNY.map(([id, name, kind, bg, line, buyIns, wins]) => ({ id, name, kind, vibe: 'funny', bg: softBg(bg), line, tier: 'funny', buyIns, wins })),
  ...RARE.map(([id, name, kind, bg, line, buyIns, wins]) => ({ id, name, kind, vibe: 'rare', bg: softBg(bg), line, tier: 'rare', buyIns, wins })),
];
/** Holiday skins: won while their season is on, never bought. Not in CHARACTERS (the store's buy list). */
const HOLIDAY_SKINS = HOLI.map(([id, name, season, bg, line, goal]) => ({ id, name, kind: 'thing', vibe: 'holiday', tier: 'holiday', season, bg, line, goal: { id: goal, ...GOALS[goal] }, buyIns: 0, wins: 0 }));
const holidaySkinsFor = (seasonId) => HOLIDAY_SKINS.filter((h) => h.season === seasonId);
/** "Play 3 games", "Win 10 games", "Play on 5 days". */
const goalText = (g) => (g.kind === 'days' ? `Play on ${g.n} different days` : `${g.kind === 'win' ? 'Win' : 'Play'} ${g.n} games`);
const ALL = [...CHARACTERS, ...HOLIDAY_SKINS];
const CHARACTER_IDS = new Set(ALL.map((c) => c.id));
// One lookup table, not a walk through the list: every avatar on every paint asks this.
const BY_ID = new Map(ALL.map((c) => [c.id, c]));
// Block characters (the themed sets of 50, public/blocks.js) answer through this, so the 66 here and the
// blocks share one characterById without this file knowing a single block.
let blockSource = null;
function setBlockSource(src) { blockSource = src; }
const characterById = (id) => BY_ID.get(id) || (blockSource ? blockSource.byId(id) : null) || null;
/** Chip price in a room: buy-ins × that room's buy-in, rounded to 10. */
const chipPrice = (c, buyIn) => Math.round((c.buyIns * buyIn) / 10) * 10;
/** Chips you must keep in a room to show a bought character there. */
const keepLine = (c, buyIn) => (KEEP[c.tier] ? Math.round((KEEP[c.tier] * buyIn) / 10) * 10 : 0);

/** The drawing alone: an SVG on a transparent ground, cropped by whatever holds it. */
function characterSVG(id, size = 120) {
  const c = characterById(id);
  if (!c) return '';
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true" focusable="false">${characterArt(id)}</svg>`;
}
/** The inside of the drawing (no <svg> wrapper), for layering things behind and in front of it. */
function characterArt(id) {
  if (ART[id]) return ART[id]();
  return blockSource ? blockSource.art(id) : '';
}

/** Room badges worn on top of the picture: the leader's crown and last place's runny poop hat. */
const BADGES = {
  // The sleepyhead nightcap (Dave, Dec 5): anyone who hasn't bet today. A floppy striped cap with a pom and a z.
  sleepy: `<svg viewBox="0 0 56 44" aria-hidden="true"><path d="M8 36C10 20 22 8 38 8c6 0 10 4 11 10-6-3-10 0-12 6l-2 12Z" fill="#9dbbe8"/><path d="M16 22c6-2 12-2 18 0M12 29c8-2 16-2 24 0M24 12c4 0 8 1 11 3" fill="none" stroke="#f4f4f1" stroke-width="3" stroke-linecap="round"/><path d="M8 36C10 20 22 8 38 8c6 0 10 4 11 10-6-3-10 0-12 6l-2 12Z" fill="none" stroke="#5f7fb0" stroke-width="2" stroke-linejoin="round"/><rect x="4" y="33" width="34" height="7" rx="3.5" fill="#f4f4f1" stroke="#5f7fb0" stroke-width="2"/><circle cx="48" cy="21" r="5" fill="#f4f4f1" stroke="#5f7fb0" stroke-width="2"/><text x="44" y="9" font-family="sans-serif" font-weight="700" font-size="10" fill="#5f7fb0">z</text></svg>`,
  crown: `<svg viewBox="0 0 48 32" aria-hidden="true"><path d="M4 28L2 8l12 10L24 2l10 16L46 8l-2 20Z" fill="#e9b949"/><path d="M4 28L2 8l12 10L24 2l10 16L46 8l-2 20Z" fill="none" stroke="#b9821f" stroke-width="2" stroke-linejoin="round"/><rect x="4" y="24" width="40" height="5" rx="2" fill="#c99a2e"/><circle cx="24" cy="16" r="3" fill="#e8735f"/><circle cx="12" cy="20" r="2" fill="#86c9bb"/><circle cx="36" cy="20" r="2" fill="#86c9bb"/></svg>`,
  // A runny poop hat, worn on the head (the crown's opposite), dripping down over it.
  poop: `<svg viewBox="0 0 56 48" aria-hidden="true"><path d="M7 30c0 7-1 10 1 12s4-1 3-6c0-3 1-5 2-6Z" fill="#7a4a2c"/><path d="M44 30c1 5 0 11 2 13s4 0 3-5c-1-3 0-6-1-8Z" fill="#7a4a2c"/><path d="M25 34c0 3-1 6 1 7s3-1 2-3c0-2 1-3 1-4Z" fill="#7a4a2c"/><path d="M34 34c0 2 0 4 1 4s2-1 1-2c0-1 1-2 1-2Z" fill="#7a4a2c"/><path d="M4 31c-3-6 3-10 9-10h30c6 0 12 4 9 10c-1 3-6 4-10 4H14c-4 0-9-1-10-4Z" fill="#8a5a3b"/><path d="M11 22c-2-6 4-9 9-9h16c5 0 11 3 9 9c-1 2-5 3-8 3H19c-3 0-7-1-8-3Z" fill="#9c6a45"/><path d="M18 13c-1-5 4-7 8-7h4c5 0 9 3 7 7c-1 2-4 2-6 2h-8c-2 0-4 0-5-0Z" fill="#a8774f"/><path d="M27 7c-2-4 2-7 5-5c-3 0-3 2-2 4Z" fill="#a8774f"/><path d="M10 26c4 1 8 1 12 1M16 17c3 1 6 1 9 1M22 10c2 0 4 0 6 0" fill="none" stroke="#c99a78" stroke-width="2" stroke-linecap="round"/><ellipse cx="40" cy="24" rx="2.2" ry="1.4" fill="#c99a78"/><circle cx="9.5" cy="41.5" r="2.6" fill="#7a4a2c"/><circle cx="47.5" cy="42.5" r="2.8" fill="#7a4a2c"/><circle cx="27" cy="40.5" r="1.9" fill="#7a4a2c"/><circle cx="8.8" cy="40.6" r=".9" fill="#c99a78"/><circle cx="46.7" cy="41.5" r="1" fill="#c99a78"/><g opacity=".85"><ellipse cx="50" cy="8" rx="2.6" ry="1.6" fill="#fbf8f2" transform="rotate(-25 50 8)"/><ellipse cx="53" cy="8" rx="2.6" ry="1.6" fill="#fbf8f2" transform="rotate(25 53 8)"/><circle cx="51.5" cy="10" r="1.8" fill="#17181a"/></g><path d="M44 12q2 -3 4 -1" fill="none" stroke="#17181a" stroke-width="1" stroke-dasharray="1.5 1.5" opacity=".5"/></svg>`,
};

return { CHIP_STEP, BUY_STEP, KEEP, EARN_PER_WIN, EARN_PER_DAY, softBg, BASIC, CHARACTERS, HOLIDAY_SKINS, holidaySkinsFor, goalText, CHARACTER_IDS, setBlockSource, characterById, chipPrice, keepLine, characterSVG, characterArt, BADGES };
})();

// ---- public/wheel-scenes.js
const __m9 = (() => {

// Word Wheel's scenes, apart from the rules so the phone can draw them without the word bank.
// Ten levels to a scene. Each scene has its own sky, ground and shape on the board's backdrop, and its own
// tile color: found words, the letters you join and the line you draw all take it (white letters on it read clearly).
const SCENES = [
  { id: 'meadow', name: 'Meadow', sky: '#cfe8d0', ground: '#86c9bb', shape: 'hills', tile: '#2e7d5b' },
  { id: 'shore', name: 'Seashore', sky: '#cfe0f5', ground: '#9dbbe8', shape: 'waves', tile: '#2f63a8' },
  { id: 'canyon', name: 'Canyon', sky: '#f6dcc0', ground: '#e3a77a', shape: 'mesas', tile: '#b5532a' },
  { id: 'forest', name: 'Pine Forest', sky: '#d4e6d2', ground: '#5f9e7a', shape: 'pines', tile: '#2d6a4a' },
  { id: 'snow', name: 'Snowfield', sky: '#e4eef7', ground: '#cddcea', shape: 'peaks', tile: '#3f66a3' },
  { id: 'night', name: 'Night Sky', sky: '#2c3557', ground: '#1e2540', shape: 'stars', tile: '#6b5bd2' },
  { id: 'desert', name: 'Desert', sky: '#f7e7bd', ground: '#e6c27a', shape: 'dunes', tile: '#8f5d0f' },
  { id: 'harbor', name: 'Harbor', sky: '#d9e4ee', ground: '#6f97c4', shape: 'boats', tile: '#2a5c8c' },
  { id: 'garden', name: 'Flower Garden', sky: '#f4dbe6', ground: '#a9d18e', shape: 'flowers', tile: '#b03f6e' },
  { id: 'aurora', name: 'Northern Lights', sky: '#1f3b48', ground: '#16303a', shape: 'aurora', tile: '#23866f' },
];

return { SCENES };
})();

// ---- public/wheel-view.js
const __m8 = (() => {
const { SCENES } = __m9;
// Word Wheel on the phone: the scene with its little crossword, the word you're spelling, and the
// letter wheel. Drag across the letters and let go to send the word; or tap letters one by one and
// tap ✓ in the middle. Keyboards type too (letters, Enter, Backspace, space to shuffle).
// Mounted by solo-view.js, which owns the clock, the race bar and the overlays.

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PRAISE = ['', '', '', 'Nice!', 'Great!', 'Super!', 'Amazing!', 'Brilliant!'];

let A = null;          // { act, live, reduce, toast, confetti }
let host = null, gridEl, wordEl, wheelEl, svg, sceneEl;
let key = '', order = [], path = [], tapMode = false, drag = null, sent = null, seenN = 0, picking = false;
let shown = new Map(); // "x,y" -> letter already on the board (to spot new ones)
let V = null, geom = null;

// Feel: each letter you join plays the next note up a scale and gives a tiny buzz (phones that can).
function ping() {
  A.sfx?.('note', { arg: path.length - 1, gap: 25 });
  try { navigator.vibrate?.(6); } catch {}
}

/** Draw (or refresh) the puzzle in board. api gives the actions and helpers solo-view owns. */
function drawWheel(board, v, api, seed) {
  A = api; V = v;
  const k = `${seed}`;
  if (!host || host.parentNode !== board || key !== k) {
    if (key !== k) order = v.letters.map((_, i) => i);
    // A freshly built board starts clean, even for the same puzzle (the scorekeeper hands one puzzle to each player in turn).
    { path = []; tapMode = false; sent = null; seenN = v.last?.n || 0; picking = false; shown = new Map(v.cells.filter((c) => c.ch).map((c) => [`${c.x},${c.y}`, c.ch])); }
    key = k;
    board.innerHTML = '';
    host = document.createElement('div');
    host.className = 'ww';
    host.innerHTML = '<div class="ww-scene"></div><div class="ww-grid"></div><div class="ww-bot"><div class="ww-word" aria-live="polite"></div><div class="ww-play"><div class="ww-side l"></div><div class="ww-wheel"><svg class="ww-trail" aria-hidden="true"></svg></div><div class="ww-side r"></div></div></div>';
    board.appendChild(host);
    sceneEl = host.querySelector('.ww-scene'); gridEl = host.querySelector('.ww-grid'); wordEl = host.querySelector('.ww-word');
    wheelEl = host.querySelector('.ww-wheel'); svg = host.querySelector('.ww-trail');
    wheelEl.addEventListener('pointerdown', down);
    wheelEl.addEventListener('pointermove', move);
    wheelEl.addEventListener('pointerup', up);
    wheelEl.addEventListener('pointercancel', cancel);
    gridEl.addEventListener('click', gridClick);
    host.querySelector('.ww-play').addEventListener('click', sideClick);
  }
  if (order.length !== v.letters.length) order = v.letters.map((_, i) => i);
  const scene = SCENES.find((s) => s.id === v.scene) || SCENES[0];
  host.dataset.scene = scene.id;
  host.style.setProperty('--ww-acc', scene.tile || '#e0782e');
  host.classList.toggle('dark', ['night', 'aurora'].includes(scene.id));
  host.classList.toggle('picking', picking);
  layoutGeom(board);
  // Redraw only what changed: the app may redraw the table often, and rebuilding the scene and
  // the board each time made them flicker and cut the letters' flight short.
  const sk = `${scene.id}:${geom.W}x${geom.H}`;
  if (sceneEl._k !== sk) { sceneEl._k = sk; sceneEl.innerHTML = sceneSVG(scene, geom.W, geom.H); }
  drawGrid(v);
  if (!msgOn) drawWord();
  drawLetters();
  drawSides(v);
  react(v);
}

function shuffleWheel() {
  if (!V) return;
  const was = order.join();
  for (let n = 0; n < 6 && order.join() === was; n++) {
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  }
  path = []; tapMode = false;
  A?.sfx?.('flip');
  drawLetters(true); drawWord();
}

/** Keyboard: letters, Enter, Backspace, Escape, space. True when the key was used. */
function wheelKey(e) {
  if (!V || !A.live()) return false;
  if (e.key === 'Enter') { submit(); return true; }
  if (e.key === 'Backspace') { path.pop(); tapMode = path.length > 0; drawLetters(); drawWord(); return true; }
  if (e.key === 'Escape') { path = []; tapMode = false; drawLetters(); drawWord(); return true; }
  if (e.key === ' ') { shuffleWheel(); return true; }
  const ch = e.key.length === 1 ? e.key.toLowerCase() : '';
  if (!/^[a-z]$/.test(ch)) return false;
  const i = order.map((o) => o).find((li) => V.letters[li] === ch && !path.includes(li));
  if (i == null) { A.bump(wordEl, 'shake'); A.sfx?.('nope'); return true; }
  path.push(i); tapMode = true; ping(); drawLetters(); drawWord();
  return true;
}

// ------------------------------------------------------------------ sizes
function layoutGeom(board) {
  const W = board.clientWidth || 360, H = board.clientHeight || 600;
  const wide = W > H * 1.15 && W >= 640;
  // Wheel: as big as fits, but never bigger than a hand can sweep.
  // Phones keep the jar and hints in a column each side of the wheel (64 px each).
  const short = !wide && H < 480;
  const D = Math.round(Math.max(140, Math.min(wide ? H * 0.66 : H * (short ? 0.38 : 0.42), wide ? W * 0.36 : W - 2 * 64 - 2 * 8 - 16, 320)));
  const n = V.letters.length;
  const r = Math.round(Math.min(34, Math.max(22, D * (n >= 7 ? 0.13 : n === 6 ? 0.145 : 0.16))));
  geom = { W, H, wide, short, D, R: D / 2 - r - 8, r, n };
  host.classList.toggle('short', short);
  host.classList.toggle('wide', wide);
  host.style.setProperty('--ww-d', `${D}px`);
  host.style.setProperty('--ww-r', `${r * 2}px`);
}

// ------------------------------------------------------------------ the crossword
function drawGrid(v) {
  const g = geom;
  const areaW = g.wide ? g.W - g.D - 2 * 64 - 48 - 64 : g.W - 32;
  // Phones: the word floats just above the wheel (over the board's bottom edge), so the board gets the room.
  const botH = Math.max(g.D, g.short ? 3 * 44 + 2 * 8 : 3 * 52 + 2 * 8); // the hints column can be taller than a small wheel
  const areaH = g.wide ? g.H - 32 - 32 - (v.level ? 24 : 0) : g.H - botH - 8 - 16 - 8 - (v.level ? 28 : 0);
  const cs = Math.max(18, Math.floor(Math.min(56, (areaW - (v.w - 1) * 4) / v.w, (areaH - (v.h - 1) * 4) / v.h)));
  const gap = cs >= 36 ? 4 : 3;
  gridEl.style.setProperty('--cs', `${cs}px`);
  gridEl.style.width = `${v.w * cs + (v.w - 1) * gap}px`;
  gridEl.style.height = `${v.h * cs + (v.h - 1) * gap}px`;
  gridEl.style.setProperty('--gap', `${gap}px`);
  const sig = `${cs}:${gap}:${v.level}:${v.cells.map((c) => `${c.ch}${c.found ? 1 : 0}${c.missed ? 1 : 0}`).join(',')}`;
  if (gridEl._sig === sig) { gridEl._fresh = new Set(); return; }
  gridEl._sig = sig;
  const fresh = new Set();
  for (const c of v.cells) if (c.ch && !shown.has(`${c.x},${c.y}`)) fresh.add(`${c.x},${c.y}`);
  gridEl.innerHTML = v.cells.map((c) => {
    const k = `${c.x},${c.y}`;
    const cls = ['wc', c.ch ? 'on' : '', c.found ? 'found' : c.ch ? 'hinted' : '', c.missed ? 'missed' : '', fresh.has(k) ? 'new' : ''].filter(Boolean).join(' ');
    return `<button class="${cls}" data-x="${c.x}" data-y="${c.y}" style="left:${c.x * (cs + gap)}px;top:${c.y * (cs + gap)}px" tabindex="-1" aria-label="${c.ch ? esc(c.ch.toUpperCase()) : 'empty square'}">${c.ch ? esc(c.ch.toUpperCase()) : ''}</button>`;
  }).join('') + (v.level ? lvlHTML(v) : '');
  gridEl._fresh = fresh;
  shown = new Map(v.cells.filter((c) => c.ch).map((c) => [`${c.x},${c.y}`, c.ch]));
  // After the race: the everyday words nobody needed, to learn from (in the word's place).
  host.classList.toggle('over', !!v.missed);
}

/** "Level 45 · Snowfield" and ten dots: the scene's levels you've done, this one, and those to come. */
function lvlHTML(v) {
  const at = (v.level - 1) % 10;
  const pips = Array.from({ length: 10 }, (_, i) => `<i class="${i < at ? 'd' : i === at ? 'c' : ''}"></i>`).join('');
  return `<div class="ww-lvl" aria-label="Level ${v.level}, ${at + 1} of 10 in this scene">Level <b class="mono">${v.level}</b> · ${esc((SCENES.find((s) => s.id === v.scene) || SCENES[0]).name)}<span class="pips" aria-hidden="true">${pips}</span></div>`;
}

function gridClick(e) {
  const b = e.target.closest('.wc');
  if (!b || !picking || !A.live()) return;
  if (b.classList.contains('on')) { say('Pick an empty square'); return; }
  picking = false; host.classList.remove('picking');
  A.act({ t: 'hint', k: 'pick', x: Number(b.dataset.x), y: Number(b.dataset.y) });
  drawSides(V);
}

// ------------------------------------------------------------------ the jar and the hints, beside the wheel
function drawSides(v) {
  const sk = JSON.stringify([v.free, v.jar, v.jarSize, A.live(), v.words.every((w) => w.found), picking, v.cost]);
  if (host._sides === sk) return;
  host._sides = sk;
  const free = v.free || 0;
  const live = A.live();
  const allFound = v.words.every((w) => w.found);
  const off = !live || allFound ? 'disabled' : '';
  const cost = (k, sec) => (free >= (k === 'word' ? 3 : 1) ? '<i class="free">free</i>' : `<i class="mono">+${sec} s</i>`);
  const fill = Math.round((100 * (v.jar || 0)) / (v.jarSize || 5));
  host.querySelector('.ww-side.l').innerHTML = `
    <div class="ww-jar ${free ? 'has' : ''}" role="img" aria-label="Bonus jar: ${v.jar} of ${v.jarSize}${free ? `, ${free} free ${free === 1 ? 'hint' : 'hints'}` : ''}"><span class="jar"><span class="lvl" style="height:${fill}%"></span>${free ? `<b class="fh mono">${free}</b>` : ''}</span><span class="jt mono">${v.jar}/${v.jarSize}</span></div>`;
  // One shuffle (round 13): the 🔀 in the middle of the wheel. The side "Mix" button was a second one.
  host.querySelector('.ww-side.r').innerHTML = `
    <button class="ww-tool" data-w="letter" ${off} aria-label="Show a letter"><span class="ic">💡</span>${cost('letter', v.cost.letter)}</button>
    <button class="ww-tool ${picking ? 'on' : ''}" data-w="pick" ${off} aria-label="Show a square you pick"><span class="ic">🎯</span>${picking ? '<i>Tap one</i>' : cost('pick', v.cost.pick)}</button>
    <button class="ww-tool" data-w="word" ${off} aria-label="Show a whole word"><span class="ic">🔍</span>${cost('word', v.cost.word)}</button>`;
}
function sideClick(e) {
  const b = e.target.closest('[data-w]');
  if (!b || b.disabled || !A.live()) return;
  const k = b.dataset.w;
  if (k === 'pick') {
    picking = !picking; host.classList.toggle('picking', picking); drawSides(V);
    if (picking) say('Tap a pink square', 'attn');
    return;
  }
  picking = false; host.classList.remove('picking');
  A.act({ t: 'hint', k });
}

// ------------------------------------------------------------------ the word you're spelling
function drawWord(state) {
  if (path.length) { clearTimeout(msgT); msgOn = false; }
  if (V?.missed) {
    wordEl.className = 'ww-word on more';
    wordEl.innerHTML = V.missed.length ? `<span><b>Also on the wheel</b> ${V.missed.map((w) => esc(w.toUpperCase())).join(' · ')}</span>` : '';
    return;
  }
  const w = path.map((i) => V.letters[i]).join('').toUpperCase();
  const txt = w || (sent ? sent.toUpperCase() : '');
  wordEl.className = `ww-word ${txt ? 'on' : ''} ${state || ''}`;
  wordEl.innerHTML = txt ? `<span>${esc(txt)}</span>` : '';
}

// ------------------------------------------------------------------ the wheel
function spot(slot) {
  const a = -Math.PI / 2 + (slot * 2 * Math.PI) / geom.n;
  return [geom.D / 2 + Math.cos(a) * geom.R, geom.D / 2 + Math.sin(a) * geom.R];
}
function drawLetters(spin) {
  const g = geom;
  let ring = wheelEl.querySelector('.ww-ring');
  if (!ring) {
    ring = document.createElement('div'); ring.className = 'ww-ring'; wheelEl.prepend(ring);
    const mid = document.createElement('button'); mid.className = 'ww-mid'; mid.type = 'button'; wheelEl.appendChild(mid);
    mid.addEventListener('pointerdown', (e) => e.stopPropagation());
    mid.addEventListener('click', () => { if (!A.live()) return; if (path.length) submit(); else shuffleWheel(); });
  }
  const mid = wheelEl.querySelector('.ww-mid');
  mid.innerHTML = tapMode && path.length ? '✓' : '🔀';
  mid.setAttribute('aria-label', tapMode && path.length ? 'Send the word' : 'Shuffle the letters');
  mid.classList.toggle('go', !!(tapMode && path.length));
  const have = new Map([...wheelEl.querySelectorAll('.wl')].map((el) => [Number(el.dataset.i), el]));
  order.forEach((li, slot) => {
    let el = have.get(li);
    if (!el) { el = document.createElement('div'); el.className = 'wl'; el.dataset.i = li; wheelEl.appendChild(el); }
    have.delete(li);
    const [x, y] = spot(slot);
    el.textContent = V.letters[li].toUpperCase();
    el.classList.toggle('sel', path.includes(li));
    el.style.transform = `translate(${x - g.r}px, ${y - g.r}px)`;
    if (spin && !A.reduce()) { el.classList.remove('spin'); void el.offsetWidth; el.classList.add('spin'); }
  });
  for (const el of have.values()) el.remove();
  if (spin && !A.reduce()) { ring.classList.remove('spin'); void ring.offsetWidth; ring.classList.add('spin'); }
  trail();
}
function trail(fx, fy) {
  if (fx == null && drag?.at) [fx, fy] = drag.at;
  svg.setAttribute('viewBox', `0 0 ${geom.D} ${geom.D}`);
  const pts = path.map((li) => spot(order.indexOf(li)));
  if (fx != null && pts.length) pts.push([fx, fy]);
  svg.innerHTML = pts.length > 1 ? `<polyline points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" />` : '';
}
function hit(x, y) {
  for (let slot = 0; slot < geom.n; slot++) {
    const [sx, sy] = spot(slot);
    if (Math.hypot(sx - x, sy - y) <= geom.r * 1.05) return order[slot];
  }
  return null;
}
const local = (e) => { const b = wheelEl.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };

function down(e) {
  if (!A.live() || e.target.closest('.ww-mid')) return;
  const [x, y] = local(e);
  const li = hit(x, y);
  if (li == null) return;
  e.preventDefault();
  try { wheelEl.setPointerCapture(e.pointerId); } catch {}
  if (picking) { picking = false; host.classList.remove('picking'); drawSides(V); }
  sent = null;
  if (tapMode && path.length) {
    // Tapping along: the last letter again takes it back; a new one adds on.
    drag = { id: e.pointerId, moved: false, start: li, tap: true };
    return;
  }
  path = [li]; tapMode = false;
  drag = { id: e.pointerId, moved: false, start: li };
  ping();
  drawLetters(); drawWord();
}
function move(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const [x, y] = local(e);
  const li = hit(x, y);
  drag.at = [x, y];
  if (drag.tap) {
    if (li != null && li !== drag.start) { drag.tap = false; drag.moved = true; if (!path.includes(drag.start)) { path.push(drag.start); ping(); } }
    else return;
  }
  if (li != null) {
    if (!path.includes(li)) { path.push(li); drag.moved = true; ping(); drawLetters(); drawWord(); }
    else if (path.length > 1 && path[path.length - 2] === li) { path.pop(); drawLetters(); drawWord(); }
  }
  trail(x, y);
}
function up(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null;
  if (d.tap) {
    // A tap while tapping along.
    if (path[path.length - 1] === d.start) path.pop();
    else if (!path.includes(d.start)) { path.push(d.start); ping(); }
    tapMode = path.length > 0;
    drawLetters(); drawWord();
    return;
  }
  if (!d.moved) { tapMode = true; drawLetters(); drawWord(); return; }
  submit();
}
function cancel() { drag = null; path = []; tapMode = false; drawLetters(); drawWord(); }

function submit() {
  const w = path.map((i) => V.letters[i]).join('');
  path = []; tapMode = false;
  if (w.length < 3) { drawLetters(); drawWord(); if (w.length) say('3 letters or more'); return; }
  sent = w;
  drawLetters(); drawWord('wait');
  A.act({ t: 'word', w });
  // Never leave a word hanging if the answer is slow.
  setTimeout(() => { if (sent === w) { sent = null; drawWord(); } }, 2500);
}

/** A short word of feedback where the word was ("Super!", "Bonus! 2/5"), until you spell again. */
let msgT = 0, msgOn = false;
function say(text, tone = '') {
  clearTimeout(msgT);
  msgOn = true;
  wordEl.className = `ww-word on msg ${tone}`;
  wordEl.innerHTML = `<span>${esc(text)}</span>`;
  if (!A.reduce()) A.bump(wordEl, 'pop');
  msgT = setTimeout(() => { msgOn = false; if (!path.length && !sent) drawWord(); }, 1400);
}

// ------------------------------------------------------------------ what just happened
function react(v) {
  const L = v.last;
  if (!L || L.n === seenN) { if (!sent && !msgOn) drawWord(); return; }
  seenN = L.n;
  const word = (L.w || '').toUpperCase();
  sent = null;
  const fresh = gridEl._fresh || new Set();
  if (L.k === 'found') {
    const wd = v.words[L.i];
    flyTo(word, wd, fresh);
    A.sfx?.('chime', { arg: word.length });
    say(word.length === v.letters.length ? `${PRAISE[Math.min(7, word.length)]} Longest word!` : PRAISE[Math.min(7, word.length)] || 'Nice!', 'good');
    if (v.words.every((x) => x.found)) { A.confetti?.(); A.sfx?.('win', { delay: 450 }); }
    else if (word.length === v.letters.length) burst();
  } else if (L.k === 'dup') {
    const wd = v.words[L.i];
    for (const el of cellsFor(wd)) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
    say('Already found');
    A.sfx?.('pop');
  } else if (L.k === 'bonus' || L.k === 'jar') {
    toJar(word);
    A.sfx?.('coin');
    say(L.k === 'jar' ? 'Jar full: free hint!' : `Bonus word! ${v.jar}/${v.jarSize}`, 'gold');
  } else if (L.k === 'dupbonus') {
    say('Already in the jar');
    A.sfx?.('pop');
  } else if (L.k === 'miss') {
    wordEl.innerHTML = `<span>${esc(word)}</span>`; wordEl.className = 'ww-word on miss';
    A.bump(wordEl, 'shake');
    A.sfx?.('nope');
    setTimeout(() => { if (!path.length && !sent) drawWord(); }, 700);
    return;
  } else if (L.k === 'hint') {
    A.sfx?.('pop');
    for (const k of L.at || []) { const el = gridEl.querySelector(`.wc[data-x="${k.split(',')[0]}"][data-y="${k.split(',')[1]}"]`); if (el) el.classList.add('hintpop'); }
  }
  if (!['found', 'dup', 'bonus', 'jar', 'dupbonus'].includes(L.k)) drawWord();
}

function cellsFor(wd) {
  return [...Array(wd.len).keys()].map((i) => gridEl.querySelector(`.wc[data-x="${wd.x + (wd.d === 'a' ? i : 0)}"][data-y="${wd.y + (wd.d === 'a' ? 0 : i)}"]`)).filter(Boolean);
}

/** The letters of a found word fly from the bubble into their squares. */
function flyTo(word, wd, fresh) {
  const cells = cellsFor(wd);
  if (A.reduce() || !cells.length) return;
  const hb = host.getBoundingClientRect();
  const from = wordEl.getBoundingClientRect();
  const fx = from.left + from.width / 2 - hb.left, fy = from.top + from.height / 2 - hb.top;
  cells.forEach((el, i) => {
    if (!fresh.has(`${el.dataset.x},${el.dataset.y}`)) { el.classList.add('flash'); return; }
    const t = el.getBoundingClientRect();
    const f = document.createElement('div');
    f.className = 'ww-fly'; f.textContent = word[i] || '';
    f.style.width = `${t.width}px`; f.style.height = `${t.height}px`;
    f.style.transform = `translate(${fx - t.width / 2 + (i - word.length / 2) * 14}px, ${fy - t.height / 2}px) scale(.8)`;
    host.appendChild(f);
    el.classList.add('wait');
    setTimeout(() => {
      f.style.transitionDelay = `${i * 45}ms`;
      f.style.transform = `translate(${t.left - hb.left}px, ${t.top - hb.top}px) scale(1)`;
    }, 16);
    setTimeout(() => { f.remove(); el.classList.remove('wait'); el.classList.add('land'); }, 380 + i * 45);
  });
}

function toJar(word) {
  const jar = document.querySelector('.ww-jar');
  if (A.reduce() || !jar) { if (jar) A.bump(jar); return; }
  const hb = host.getBoundingClientRect(), jb = jar.getBoundingClientRect(), fb = wordEl.getBoundingClientRect();
  const f = document.createElement('div');
  f.className = 'ww-flyword'; f.textContent = word;
  f.style.transform = `translate(${fb.left - hb.left + fb.width / 2}px, ${fb.top - hb.top + fb.height / 2}px) translate(-50%,-50%)`;
  host.appendChild(f);
  setTimeout(() => { f.style.transform = `translate(${jb.left - hb.left + jb.width / 2}px, ${jb.top - hb.top + jb.height / 2}px) translate(-50%,-50%) scale(.2)`; f.style.opacity = '0.3'; }, 16);
  setTimeout(() => { f.remove(); A.bump(jar); }, 460);
}

function burst() {
  if (A.reduce()) return;
  const b = document.createElement('div');
  b.className = 'ww-burst';
  b.innerHTML = Array.from({ length: 10 }, (_, i) => `<i style="--a:${i * 36}deg"></i>`).join('');
  wordEl.appendChild(b);
  setTimeout(() => b.remove(), 700);
}

// ------------------------------------------------------------------ scenes (flat shapes, no photos)
function sceneSVG(s, W, H) {
  const h = H, base = Math.round(h * 0.62);
  const g = s.ground;
  const shapes = {
    hills: `<path d="M0 ${base}Q${W * 0.25} ${base - 70} ${W * 0.5} ${base}T${W} ${base - 20}V${h}H0z" fill="${g}"/><path d="M0 ${base + 40}Q${W * 0.3} ${base - 10} ${W * 0.65} ${base + 30}T${W} ${base + 20}V${h}H0z" fill="#6fb3a3"/>`,
    waves: `<circle cx="${W * 0.78}" cy="${base - 90}" r="34" fill="#f2cf6b"/><path d="M0 ${base}${Array.from({ length: 12 }, (_, i) => `Q${(i + 0.5) * W / 12} ${base - 12} ${(i + 1) * W / 12} ${base}`).join('')}V${h}H0z" fill="${g}"/><path d="M0 ${base + 60}H${W}V${h}H0z" fill="#e9d8b0"/>`,
    mesas: `<path d="M0 ${base}H${W * 0.08}V${base - 80}H${W * 0.3}V${base}H${W * 0.55}V${base - 120}H${W * 0.7}V${base - 50}H${W * 0.85}V${base}H${W}V${h}H0z" fill="${g}"/><circle cx="${W * 0.2}" cy="${base - 150}" r="26" fill="#f2cf6b"/>`,
    pines: `${Array.from({ length: 9 }, (_, i) => { const x = (i + 0.5) * W / 9, t = base - 70 - (i % 3) * 24; return `<path d="M${x} ${t}L${x + 30} ${base + 10}H${x - 30}z" fill="${g}"/>`; }).join('')}<path d="M0 ${base + 10}H${W}V${h}H0z" fill="#4c8a68"/>`,
    peaks: `<path d="M0 ${base}L${W * 0.22} ${base - 130}L${W * 0.42} ${base - 40}L${W * 0.62} ${base - 160}L${W * 0.86} ${base - 50}L${W} ${base - 90}V${h}H0z" fill="#b8cde0"/><path d="M${W * 0.22} ${base - 130}L${W * 0.27} ${base - 108}L${W * 0.17} ${base - 108}zM${W * 0.62} ${base - 160}L${W * 0.68} ${base - 132}L${W * 0.56} ${base - 132}z" fill="#fff"/><path d="M0 ${base + 20}H${W}V${h}H0z" fill="${g}"/>`,
    stars: `${Array.from({ length: 28 }, (_, i) => `<circle cx="${(i * 97) % W}" cy="${(i * 53) % (base - 20)}" r="${i % 4 ? 1.5 : 2.5}" fill="#fff" opacity="${0.5 + (i % 3) * 0.2}"/>`).join('')}<circle cx="${W * 0.8}" cy="${base * 0.3}" r="26" fill="#f4ecdc"/><circle cx="${W * 0.8 + 10}" cy="${base * 0.3 - 6}" r="22" fill="${s.sky}"/><path d="M0 ${base}Q${W * 0.4} ${base - 50} ${W} ${base + 10}V${h}H0z" fill="${g}"/>`,
    dunes: `<circle cx="${W * 0.75}" cy="${base - 110}" r="40" fill="#f6b26b"/><path d="M0 ${base}Q${W * 0.3} ${base - 60} ${W * 0.6} ${base}T${W} ${base - 10}V${h}H0z" fill="${g}"/><path d="M0 ${base + 50}Q${W * 0.5} ${base} ${W} ${base + 40}V${h}H0z" fill="#d9ad5f"/>`,
    boats: `<path d="M${W * 0.2} ${base - 8}h70l-12 18h-46zM${W * 0.25 + 30} ${base - 70}v60h-34z" fill="#fff"/><path d="M${W * 0.68} ${base - 6}h52l-10 14h-34zM${W * 0.68 + 24} ${base - 50}v44h-26z" fill="#f2cf6b"/><path d="M0 ${base}H${W}V${h}H0z" fill="${g}"/>`,
    flowers: `<path d="M0 ${base}H${W}V${h}H0z" fill="${g}"/>${Array.from({ length: 12 }, (_, i) => { const x = (i + 0.5) * W / 12, y = base + 18 + (i % 3) * 22; const c = ['#e8735f', '#f2cf6b', '#bfb0e3', '#fff'][i % 4]; return `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/><circle cx="${x}" cy="${y}" r="3" fill="#f2a23a"/>`; }).join('')}`,
    aurora: `<path d="M0 ${base * 0.35}Q${W * 0.3} ${base * 0.15} ${W * 0.6} ${base * 0.4}T${W} ${base * 0.3}V${base * 0.45}Q${W * 0.6} ${base * 0.6} ${W * 0.3} ${base * 0.42}T0 ${base * 0.5}z" fill="#5fd3a8" opacity=".55"/><path d="M0 ${base * 0.5}Q${W * 0.4} ${base * 0.3} ${W} ${base * 0.55}V${base * 0.62}Q${W * 0.4} ${base * 0.45} 0 ${base * 0.6}z" fill="#9b8be3" opacity=".45"/><path d="M0 ${base}L${W * 0.3} ${base - 60}L${W * 0.55} ${base - 10}L${W * 0.8} ${base - 80}L${W} ${base - 20}V${h}H0z" fill="${g}"/>`,
  };
  return `<svg viewBox="0 0 ${W} ${h}" preserveAspectRatio="none" aria-hidden="true"><rect width="${W}" height="${h}" fill="${s.sky}"/>${shapes[s.shape] || ''}</svg>`;
}

return { drawWheel, shuffleWheel, wheelKey };
})();

// ---- public/solo-view.js
const __m1 = (() => {
const { cardHTML } = __m2;
const { clock } = __m3;
const { bestDrop, cardMoves, maxRun, val } = __m4;
const { patienceDrop, pyrOpen, pyrIndex, pyrRow, tpOpen, acesMoves, accordionMoves, clockSpot, clockName } = __m5;
const { shift, canMove } = __m6;
const { characterSVG, characterById } = __m7;
const { drawWheel, wheelKey } = __m8;
// Solo puzzles on the phone: draws your puzzle, runs the race clock and sends one move at a time.
// The board lives outside the normal re-render (like Saucer Shootout's sky), so pieces keep their
// elements between updates and glide to their new spots instead of jumping.

const reduce = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICON = { klondike: '♠', freecell: '♦', spider: '🕷', pyramid: '🔺', tripeaks: '⛰', 'golf-solitaire': '⛳', clock: '🕰', 'aces-up': '🂡', yukon: '♥', 'forty-thieves': '♣', accordion: '🪗', 'hive-hunt': '🐝', 'number-place': '#', 'slide-puzzle': '▦', 'chip-stack': '◎', 'word-wheel': '🔤' };

let root = null, topEl, board, tools, over, C = null, send = null, offset = 0, timer = 0, gameKey = '';
let els = new Map();      // key -> element (cards, chips, tiles)
let pending = null;       // a dropped drag waiting for the server
let lastTap = -1;         // last tapped spot (for ripples and shakes)
let hiveMode = 'dig', npSel = -1, pencil = false, notes = {}, seenFlash = 0, cheered = false, local = null;
let ro = null;
let pick = null;         // a card tapped first, waiting for its partner (Pyramid) or its landing spot (Accordion)
const TABLEAU = ['klondike', 'freecell', 'spider', 'yukon', 'forty'];
const PATIENCE = ['pyramid', 'tripeaks', 'golf', 'clock', 'acesup', 'accordion'];

/** Put the puzzle into host (an empty div from the table screen) and keep it in step with c. */
function mountSolo(host, c, sendAction, extra = {}) {
  send = sendAction;
  if (!root) build();
  if (root.parentNode !== host) host.appendChild(root);
  // Only a fresh view says what time it is on the server: a re-render of an old one (a hint, a sheet)
  // would set the clock back and bring the countdown back (round 10, on Mia's hint).
  const o = c.serverNow - Date.now();
  if (!C || C.seed !== c.seed || (c.serverNow !== C.serverNow && (o > offset || Math.abs(o - offset) > 5000))) offset = o;
  const key = `${c.game}:${c.seed}`;
  if (key !== gameKey) {
    gameKey = key; board.innerHTML = ''; els.clear(); pick = null; npSel = -1; pencil = false; hiveMode = 'dig'; cheered = false; local = null; seenFlash = c.flash?.n || 0;
    try { notes = JSON.parse(localStorage.getItem(`hr.notes.${c.seed}`) || '{}'); } catch { notes = {}; }
    root.className = `solo g-${c.game}`;
  }
  // A new position from the server drops a half-made pick; a repaint of the same one (a hint) keeps it.
  if (!C || C.mine?.moves !== c.mine?.moves) pick = null;
  C = { ...c, extra };
  pending = null;
  local = null;
  draw();
  if (!timer) timer = setInterval(tickClock, 250);
}

function unmountSolo() { if (timer) clearInterval(timer); timer = 0; gameKey = ''; }

function build() {
  root = document.createElement('div');
  root.className = 'solo';
  root.innerHTML = '<div class="solo-top"></div><div class="solo-board"></div><div class="solo-tools"></div><div class="solo-over" hidden></div>';
  topEl = root.querySelector('.solo-top');
  board = root.querySelector('.solo-board');
  tools = root.querySelector('.solo-tools');
  over = root.querySelector('.solo-over');
  board.addEventListener('pointerdown', down);
  tools.addEventListener('click', toolClick);
  topEl.addEventListener('click', toolClick);
  over.addEventListener('click', toolClick);
  document.addEventListener('keydown', key);
  if (typeof ResizeObserver === 'function') { ro = new ResizeObserver(() => C && drawBoard()); ro.observe(board); }
}

const now = () => Date.now() + offset;
const elapsed = () => (C?.startAt ? Math.max(0, Math.min(C.limit, (now() - C.startAt) / 1000)) : 0);
const live = () => C && C.phase === 'play' && C.mine && !C.done && now() >= C.startAt;
// A timed race counts down to zero (round 18, Grandma: "4:25" under "5 minute clock" counted up), amber in the last
// minute. A finished puzzle shows its time taken; No clock counts up quietly.
const shownTime = () => {
  if (C.res?.solved) return C.res.secs;
  if (C.done) return C.res?.secs ?? elapsed();
  return C.relaxed ? elapsed() : Math.max(0, C.limit - elapsed());
};
const act = (m) => { if (live()) send({ type: 'move', m }); };

// ------------------------------------------------------------------ header, tools, overlays
function tickClock() {
  if (!C || !root.isConnected) return;
  const cl = topEl.querySelector('.solo-clock');
  if (cl) {
    cl.textContent = clock(shownTime());
    cl.classList.toggle('low', !C.relaxed && C.phase === 'play' && !C.done && C.limit - elapsed() <= 60);
  }
  const cd = over.querySelector('.count');
  if (cd) {
    const left = Math.ceil((C.startAt - now()) / 1000);
    if (left <= 0) draw(); else if (cd.textContent !== String(left)) { cd.textContent = String(left); bump(cd); }
  }
}

function bump(el, cls = 'bump') {
  if (reduce()) return;
  el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
}

function drawTop() {
  const c = C;
  const race = (c.race || []).map((r) => `<div class="rc ${r.done ? 'done' : ''} ${r.solved ? 'won' : ''}" title="${esc(r.name)}">
      <span class="av">${esc((r.name || '?')[0].toUpperCase())}</span>
      <span class="rt"><b>${esc(r.name)}</b><i class="mono">${r.solved ? clock(r.secs) : esc(r.label || '')}</i></span>
      ${r.pct != null ? `<span class="bar"><span style="width:${Math.max(4, r.pct)}%"></span></span>` : ''}</div>`).join('');
  const pen = c.res?.penalty ? `<span class="pen mono">+${c.res.penalty} s</span>` : '';
  // No rush (Word Wheel's usual): how far you've got is the big line, the time a small quiet one.
  topEl.innerHTML = c.relaxed
    ? `<div class="me calm"><div class="solo-big">${esc(c.res?.label || 'No rush')}</div>
      <div class="prog"><span class="solo-clock calm mono">${clock(shownTime())}</span> ${pen}</div></div>`
    : `<div class="me"><div class="solo-clock mono">${clock(shownTime())}</div>
      <div class="prog">${esc(c.res?.label || (c.phase === 'ready' ? `${Math.round(c.limit / 60)} minute limit` : ''))} ${pen}</div></div>
    <div class="solo-race">${race}</div>
    ${live() ? '<button class="solo-stop" data-t="stop">Stop</button>' : ''}`;
}

function drawTools() {
  const v = C.mine;
  let h = '';
  if (!v || !live()) { tools.innerHTML = ''; return; }
  if (C.game === 'hive-hunt') {
    h = `<div class="seg" role="group" aria-label="Tap to"><button data-t="dig" class="${hiveMode === 'dig' ? 'on' : ''}">⛏️ Open</button><button data-t="flag" class="${hiveMode === 'flag' ? 'on' : ''}">🚩 Flag</button></div>
      <span class="mono cnt">🐝 ${v.hives - v.flags - v.stung} left</span>`;
  } else if (C.game === 'number-place') {
    const left = (k) => v.cells.filter((x) => x === k).length < v.n;
    h = `<div class="solo-pad n${v.n}">${Array.from({ length: v.n }, (_, i) => `<button data-t="num" data-v="${i + 1}" ${left(i + 1) ? '' : 'class="used"'}>${i + 1}</button>`).join('')}
      <button data-t="pencil" class="tool ${pencil ? 'on' : ''}" aria-label="Pencil marks">✏️</button><button data-t="num" data-v="0" class="tool" aria-label="Erase">⌫</button></div>`;
  } else if (C.game === 'klondike' && v.done) {
    h = '<button class="btn gold" data-t="auto">Send every card home</button>';
  } else if (C.game === 'freecell') {
    h = `<span class="cnt">Move up to ${v.max} ${v.max === 1 ? 'card' : 'cards'} at once</span>`;
  } else if (C.game === 'pyramid') {
    h = `<span class="cnt">${v.passes > 1 ? `Turn ${v.pass} of ${v.passes} · ` : ''}Pairs that make 13</span>`;
  } else if (C.game === 'tripeaks') {
    h = `<span class="cnt mono">${v.score} ${Math.abs(v.score) === 1 ? 'point' : 'points'}${v.streak > 1 ? ` · ${v.streak} in a row` : ''}</span>`;
  } else if (C.game === 'golf-solitaire') {
    h = `<span class="cnt">${v.wrap ? 'King and ace touch' : 'Nothing goes on a king'}</span>`;
  } else if (C.game === 'clock') {
    h = `<span class="cnt">Kings out: ${v.up[12].length} of 4</span>`;
  } else if (C.game === 'aces-up') {
    h = `<span class="cnt">${v.stock ? `${v.stock / 4} ${v.stock === 4 ? 'deal' : 'deals'} left` : 'Last cards: clear what you can'}</span>`;
  } else if (C.game === 'forty-thieves') {
    h = `<span class="cnt">One card at a time · ${v.stock} to turn</span>`;
  } else if (C.game === 'accordion') {
    h = '<span class="cnt">Same suit or number · one or three back</span>';
  } else if (C.game === 'slide-puzzle' && v.pic) {
    // Picture boards: the finished picture, small, so a little one knows what to make.
    h = `<span class="slgoal"><span class="gpic" style="background:${picBg()}">${picSVG()}</span>Make the picture!</span>`;
  } else if (C.game === 'chip-stack') {
    h = '<span class="cnt">Swipe the table · arrow keys work too</span>';
  }
  tools.innerHTML = h;
}

function drawOver() {
  const c = C;
  if (c.phase === 'ready' || (c.phase === 'play' && now() < c.startAt)) {
    const counting = c.phase === 'play';
    over.hidden = false;
    over.innerHTML = `<div class="card-ov"><div class="gi">${c.game === 'slide-puzzle' && (c.mine?.pic || c.extra?.picture) ? `<span class="gpic" style="background:${picBg()}">${picSVG()}</span>` : ICON[c.game] || '★'}</div>${counting
      ? `<div class="count mono">${Math.max(1, Math.ceil((c.startAt - now()) / 1000))}</div><div class="s">Get ready…</div>`
      : `<div class="t">${(c.race || []).length ? 'Same puzzle for everyone' : c.relaxed ? 'Take your time' : 'Just you and the clock'}</div><div class="s">${c.day ? `Today's, the same for the family · ${esc(/^\d{4}-\d\d-\d\d$/.test(c.day) ? new Date(`${c.day}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) : c.day)}` : 'A new one'}${c.relaxed ? '' : ` · ${Math.round(c.limit / 60)} min`}</div>`}</div>`;
    return;
  }
  const board2 = (c.extra?.daily?.rows || []);
  // Once the whole table is over, the app's result screen is the one result (round 10: two layers
  // collided on Mia's SE, and the buttons under this card looked dimmed). This card is for a race
  // you finished while the others still play.
  if (c.phase === 'over' || c.extra?.simple) {
    over.hidden = true; over.innerHTML = '';
    if (c.done && c.res?.solved && !cheered) { cheered = true; confetti(); }
    return;
  }
  if (c.done && c.res) {
    over.hidden = false;
    const won = c.res.solved;
    const rows = board2.length ? `<div class="daily"><div class="dh">Today's ${esc(c.extra?.title || 'board')} · best first</div>${board2.slice(0, 5).map((r, i) => `<div class="dr"><span class="mono">${i + 1}</span><b>${esc(r.name)}</b><span class="mono">${r.solved ? clock(r.secs) : esc(r.label)}</span></div>`).join('')}</div>` : '';
    over.innerHTML = `<div class="card-ov small ${won ? 'won' : ''}"><div class="t">${won ? `Finished in <span class="mono">${clock(c.res.secs)}</span>` : esc(c.res.over && c.game === 'hive-hunt' ? 'A hive got you' : c.res.label)}</div>
      <div class="s">${won ? `${c.game === 'word-wheel' ? `${c.mine?.bonus?.length ?? 0} bonus ${c.mine?.bonus?.length === 1 ? 'word' : 'words'}` : `${c.mine?.moves ?? 0} moves`}${c.res.penalty ? ` · includes +${c.res.penalty} s` : ''}` : c.game === 'chip-stack' ? 'Highest score wins' : 'Furthest along wins if nobody finishes'}</div>${rows}
      <button class="btn ghost sm" data-t="peek">See the board</button></div>`;
    if (won && !cheered) { cheered = true; confetti(); }
    return;
  }
  over.hidden = true; over.innerHTML = '';
}

function toolClick(e) {
  const b = e.target.closest('[data-t]');
  if (!b) return;
  const t = b.dataset.t;
  if (t === 'peek') { over.hidden = true; return; }
  if (t === 'stop') {
    if (b.classList.contains('armed')) send({ type: 'done' });
    else { b.classList.add('armed'); b.textContent = 'Stop? Tap again'; setTimeout(() => { if (b.isConnected) { b.classList.remove('armed'); b.textContent = 'Stop'; } }, 2500); }
    return;
  }
  if (t === 'dig' || t === 'flag') { hiveMode = t; drawTools(); return; }
  if (t === 'auto') return act({ t: 'auto' });
  if (t === 'pencil') { pencil = !pencil; drawTools(); return; }
  if (t === 'num') {
    const v = Number(b.dataset.v);
    if (npSel < 0 || !C.mine || C.mine.given[npSel]) { bump(b, 'shake'); return; }
    if (pencil && v) {
      const set = new Set(notes[npSel] || []);
      if (set.has(v)) set.delete(v); else set.add(v);
      notes[npSel] = [...set].sort();
      saveNotes(); drawBoard(); return;
    }
    lastTap = npSel;
    if (v === 0 && notes[npSel]?.length && !C.mine.cells[npSel]) { delete notes[npSel]; saveNotes(); drawBoard(); return; }
    act({ t: 'put', i: npSel, v });
  }
}
function saveNotes() { try { localStorage.setItem(`hr.notes.${C.seed}`, JSON.stringify(notes)); } catch {} }

function draw() {
  drawTop();
  drawTools();
  drawBoard();
  drawOver();
  // A wrong number (Number Place) bounces: shake the square and say why.
  if (C.flash && C.flash.n !== seenFlash) {
    seenFlash = C.flash.n;
    const cell = board.querySelector(`[data-i="${C.flash.at}"]`);
    if (cell) bump(cell, 'shake');
    toastIn(C.flash.text);
  } else if (!C.flash) seenFlash = 0; // a good move clears it, so the next wrong one (numbered 1 again) still shows
}

function toastIn(text) {
  let t = root.querySelector('.solo-toast');
  if (!t) { t = document.createElement('div'); t.className = 'solo-toast'; root.appendChild(t); }
  t.textContent = text; t.classList.add('on');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200);
}

function drawBoard() {
  const v = local || C.mine;
  if (!v) { board.innerHTML = ''; els.clear(); return; }
  if (TABLEAU.includes(v.kind)) return drawCards(v);
  if (PATIENCE.includes(v.kind)) return drawPatience(v);
  if (v.kind === 'hive-hunt') return drawHive(v);
  if (v.kind === 'number-place') return drawNumbers(v);
  if (v.kind === 'slide-puzzle') return drawSlide(v);
  if (v.kind === 'chip-stack') return drawChips(v);
  if (v.kind === 'word-wheel') return drawWheel(board, v, wheelApi, C.seed);
}
const wheelApi = { act: (m) => act(m), live: () => live(), reduce: () => reduce(), toast: (t) => toastIn(t), bump: (el, c) => bump(el, c), sfx: (n, o) => C?.extra?.sfx?.(n, o) }; // the app's sounds (the scorekeeper passes none)

// ------------------------------------------------------------------ keyed pieces that glide
function piece(key, html, cls) {
  let el = els.get(key);
  const fresh = !el;
  if (!el) { el = document.createElement('div'); el.dataset.k = key; board.appendChild(el); els.set(key, el); }
  if (el._html !== html) { el.innerHTML = html; el._html = html; }
  if (cls !== undefined && el.className !== cls) el.className = cls;
  return [el, fresh];
}
function place(el, x, y, z, from) {
  if (from && !reduce()) {
    el.style.transition = 'none';
    el.style.transform = `translate(${from[0]}px,${from[1]}px)`;
    void el.offsetWidth;
    el.style.transition = '';
  }
  // A card that moves rides above everything on its way (round 17, Grandma: a card going home or from the draw pile
  // slid under the columns, so the move looked like a snap), then settles at its own height.
  const was = el._pos;
  const moving = !reduce() && !from && was && Math.hypot(was[0] - x, was[1] - y) > 4 && el.style.transition !== 'none';
  el.style.transform = `translate(${x}px,${y}px)`;
  clearTimeout(el._zt);
  if (moving) {
    el.style.zIndex = 950 + (z % 50); el.classList.add('moving');
    el._zt = setTimeout(() => { el.style.zIndex = z; el.classList.remove('moving'); }, 340);
  } else { el.style.zIndex = z; el.classList.remove('moving'); }
  el._pos = [x, y];
}
function sweep(keep) {
  for (const [k, el] of els) if (!keep.has(k)) {
    els.delete(k);
    if (reduce()) el.remove(); else { el.style.zIndex = 0; setTimeout(() => el.remove(), 320); }
  }
}

// ------------------------------------------------------------------ cards
/** Draws one card as a keyed piece: it keeps its element between updates and glides to its new place. */
function putter(keep) {
  return (key, card, x, y, z, extra = {}) => {
    keep.add(key);
    const face = card.back ? cardHTML(null, { emb: false }) : cardHTML(card);
    const [el, fresh] = piece(key, face, `sp ${card.back ? 'down' : 'up'} ${extra.cls || ''}`);
    el.dataset.from = extra.from || ''; el.dataset.n = extra.n || ''; el.dataset.tap = extra.tap || '';
    // A card bigger or smaller than the rest of the board (the draw pile under a pyramid).
    if (extra.size) { el.style.setProperty('--card-w', `${extra.size[0]}px`); el.style.setProperty('--card-h', `${extra.size[1]}px`); el.style.setProperty('--cs', `${extra.size[0] / 64}`); } else if (el.style.getPropertyValue('--card-w')) { el.style.removeProperty('--card-w'); el.style.removeProperty('--card-h'); el.style.removeProperty('--cs'); }
    if (pending?.keys.includes(key)) return el;
    place(el, x, y, z, fresh ? extra.start : null);
    if (fresh && !card.back && extra.flip && !reduce()) bump(el, 'flipin');
    return el;
  };
}
let geo = null;
function cardGeo(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 560;
  const n = v.tab.length;
  const gap = Math.max(3, Math.min(10, Math.round(W * 0.012)));
  // At least 10 px from each screen edge (playtest Dec 5: Klondike's 7th column touched the iPhone's right edge).
  const edge = Math.max(gap, 10);
  // Ten Spider columns on a 320 px phone need 26 px cards: a floor of 30 pushed the outer two off both edges.
  const fit = Math.floor((W - gap * (n - 1)) / n);
  const cw = Math.min(fit, Math.max(30, Math.min(92, Math.floor((W - edge * 2 - gap * (n - 1)) / n))));
  const ch = Math.round(cw * 1.4);
  const ox = Math.round((W - (cw * n + gap * (n - 1))) / 2);
  return { W, H, n, gap, cw, ch, ox, x: (i) => ox + i * (cw + gap), top: gap, y0: gap + ch + Math.max(8, gap * 2) };
}

function drawCards(v) {
  const g = geo = cardGeo(v);
  board.style.setProperty('--card-w', `${g.cw}px`);
  board.style.setProperty('--card-h', `${g.ch}px`);
  board.style.setProperty('--cs', `${g.cw / 64}`);
  const keep = new Set();
  const slots = [];
  const stockXY = [g.x(0), g.top];
  const put = putter(keep);
  // Top row.
  if (v.kind === 'yukon') {
    ['S', 'H', 'D', 'C'].forEach((s, i) => foundation(v, s, g.x(3 + i), put, slots));
  } else if (v.kind === 'forty') {
    // Ten columns leave narrow cards, so the draw pile and the turned-up pile sit below at thumb size (they are
    // tapped 64 times a game); the eight home piles go across the top.
    const bw = pileW(), bh = Math.round(bw * 1.4), py = g.H - bh - 8;
    const sx = Math.round(g.W / 2 - bw - 7), wx = Math.round(g.W / 2 + 7);
    g.foot = bh + 20;
    slots.push(`<div class="slot stock" data-slot="stock" style="transform:translate(${sx}px,${py}px);width:${bw}px;height:${bh}px"></div>`);
    for (let k = 0; k < Math.min(3, v.stock); k++) put(`s:${k}`, { back: true }, sx + k * 2, py - k * 2, 10 + k, { cls: 'stock', size: [bw, bh] });
    if (v.stock) slots.push(`<div class="slot-n mono" style="transform:translate(${sx - 34}px,${py + bh / 2 - 8}px);width:30px;text-align:right">${v.stock}</div>`);
    slots.push(`<div class="slot" style="transform:translate(${wx}px,${py}px);width:${bw}px;height:${bh}px"></div>`);
    v.waste.forEach((c, i) => put(`c:${c.id}`, c, wx, py, 20 + i, { from: i === v.waste.length - 1 ? 'w' : '', n: 1, start: [sx, py], flip: true, size: [bw, bh], cls: i === v.waste.length - 1 ? 'tap' : '' }));
    v.found.forEach((f, k) => {
      slots.push(slot(g.x(1 + k), g.top, { S: '♠', H: '♥', D: '♦', C: '♣' }[f.s], `home s-${f.s}`));
      if (f.top) put(`c:${f.top.id}`, f.top, g.x(1 + k), g.top, 30 + f.n, { cls: 'home' });
    });
  } else if (v.kind === 'klondike') {
    slots.push(slot(g.x(0), g.top, v.stock ? '' : '↻', 'stock'));
    for (let k = 0; k < Math.min(3, v.stock); k++) put(`s:${k}`, { back: true }, g.x(0) + k * 2, g.top - k * 2, 10 + k, { cls: 'stock' });
    const w = v.draw === 3 ? v.waste : v.waste.slice(-2);
    w.forEach((c, i) => {
      put(`c:${c.id}`, c, g.x(1) + (v.draw === 3 ? i * Math.round(g.cw * 0.3) : 0), g.top, 20 + i, { from: i === w.length - 1 ? 'w' : '', n: 1, start: stockXY, flip: true, cls: i === w.length - 1 ? 'tap' : '' });
    });
    ['S', 'H', 'D', 'C'].forEach((s, i) => foundation(v, s, g.x(3 + i), put, slots));
  } else if (v.kind === 'freecell') {
    v.cells.forEach((c, i) => { slots.push(slot(g.x(i), g.top, '', 'cell')); if (c) put(`c:${c.id}`, c, g.x(i), g.top, 20, { from: `c${i}`, n: 1, cls: 'tap' }); });
    ['S', 'H', 'D', 'C'].forEach((s, i) => foundation(v, s, g.x(4 + i), put, slots));
  } else {
    slots.push(slot(g.x(0), g.top, v.stock ? '' : '', 'stock'));
    for (let k = 0; k < v.stock; k++) put(`s:${k}`, { back: true }, g.x(0) + k * 4, g.top, 10 + k, { cls: 'stock' });
    if (v.stock) slots.push(`<div class="slot-n mono" style="transform:translate(${g.x(0) + g.cw + 4 * v.stock}px,${g.top + g.ch / 2 - 10}px)">${v.stock}×</div>`);
    for (let k = 0; k < 8; k++) {
      const s = v.sets[k];
      if (!s) slots.push(slot(g.x(2 + k), g.top, '', 'set'));
      else put(`set:${k}`, { r: 'K', s, id: `set${k}` }, g.x(2 + k), g.top, 10 + k, { cls: 'done' });
    }
  }
  // Columns.
  const avail = g.H - g.y0 - 4 - (g.foot || 0);
  v.tab.forEach((t, i) => {
    slots.push(slot(g.x(i), g.y0, v.kind === 'klondike' || v.kind === 'yukon' ? 'K' : '', 'col'));
    const downs = t.filter((c) => c.back).length, ups = t.length - downs;
    const dOff = Math.max(5, Math.round(g.ch * 0.13));
    // Spread a column to use the room there is: roomy when short, squeezed (never below 16%) when long.
    let uOff = Math.round(g.ch * 0.38);
    if (ups > 1) uOff = Math.max(Math.round(g.ch * 0.16), Math.min(uOff, Math.floor((avail - g.ch - downs * dOff) / (ups - 1))));
    let y = g.y0;
    t.forEach((c, k) => {
      const key = c.back ? `d:${i}:${k}` : `c:${c.id}`;
      const run = !c.back;
      const dealt = v.kind === 'spider' && k === t.length - 1 && !els.has(key);
      put(key, c, g.x(i), y, 100 + k, { from: run ? `t${i}` : '', n: run ? t.length - k : '', start: dealt ? stockXY : null, flip: true, cls: run ? 'tap' : '' });
      y += c.back ? dOff : uOff;
    });
  });
  let layer = board.querySelector('.slots');
  if (!layer) { layer = document.createElement('div'); layer.className = 'slots'; board.prepend(layer); }
  layer.innerHTML = slots.join('');
  sweep(keep);
}
function slot(x, y, label, kind) { return `<div class="slot ${kind}" data-slot="${kind}" style="transform:translate(${x}px,${y}px)">${label}</div>`; }
function foundation(v, s, x, put, slots) {
  const f = v.found[s];
  slots.push(slot(x, geo.top, { S: '♠', H: '♥', D: '♦', C: '♣' }[s], `home s-${s}`));
  if (f.top) put(`c:${f.top.id}`, f.top, x, geo.top, 30 + f.n, { cls: 'home' });
}

// ------------------------------------------------------------------ Pyramid, TriPeaks, Golf, Clock, Aces Up, Accordion
// These are tap games: no dragging. Every card is a keyed piece, so a played card glides to its pile, and a card
// that leaves the table slides to the "gone" corner and fades.
const top = (a) => a[a.length - 1];
function layer(cls) {
  let el = board.querySelector(`.${cls}`);
  if (!el) { el = document.createElement('div'); el.className = cls; if (cls === 'slots') board.prepend(el); else board.appendChild(el); }
  return el;
}
/** The biggest card that fits: cols across, and tall cards-high (plus px of other things) down. */
function fitCard(cols, tall, px, o = {}) {
  const W = board.clientWidth || 360, H = board.clientHeight || 560;
  const gap = o.gap ?? Math.max(2, Math.min(10, Math.round(W * 0.012)));
  const edge = o.edge ?? Math.max(gap, 10);
  const ratio = o.ratio || 1.4;
  let cw = Math.min(o.max || 92, Math.floor((W - edge * 2 - gap * (cols - 1)) / cols));
  cw = Math.max(o.min || 22, Math.min(cw, Math.floor((H - px) / (tall * ratio))));
  const ch = Math.round(cw * ratio);
  board.style.setProperty('--card-w', `${cw}px`);
  board.style.setProperty('--card-h', `${ch}px`);
  board.style.setProperty('--cs', `${cw / 64}`);
  return { W, H, gap, edge, cw, ch, ox: Math.round((W - (cw * cols + gap * (cols - 1))) / 2) };
}
/** The draw pile's card width: thumb-sized, a little smaller on a short board. */
const pileW = () => { const W = board.clientWidth || 360, H = board.clientHeight || 560; return Math.max(H < 400 ? 44 : 46, Math.min(72, Math.floor(W / 6))); };
const sized = (x, y, w, h, html, cls, tap = '') => `<div class="slot ${cls}" ${tap ? `data-tap="${tap}"` : ''} style="transform:translate(${x}px,${y}px);width:${w}px;height:${h}px">${html}</div>`;
/** Cards that left the table slide to xy and fade; everything else goes the usual way. */
function sweepTo(keep, xy) {
  for (const [k, el] of els) if (!keep.has(k)) {
    els.delete(k);
    if (reduce() || !xy || !k.startsWith('c:')) { if (reduce()) el.remove(); else { el.style.zIndex = 0; setTimeout(() => el.remove(), 320); } continue; }
    el.classList.add('gone'); el.style.zIndex = 940;
    el.style.transform = `translate(${xy[0]}px,${xy[1]}px)`;
    setTimeout(() => el.remove(), 340);
  }
}

function drawPatience(v) {
  if (v.kind === 'pyramid') return drawPyramid(v);
  if (v.kind === 'tripeaks') return drawPeaks(v);
  if (v.kind === 'golf') return drawGolf(v);
  if (v.kind === 'clock') return drawClock(v);
  if (v.kind === 'acesup') return drawAces(v);
  if (v.kind === 'accordion') return drawAccordion(v);
}

/** The draw pile and the turned-up pile under the table, drawn big enough for a thumb. */
function drawPiles(v, g, y, put, slots, o = {}) {
  const bw = pileW(), bh = Math.round(bw * 1.4);
  const mid = o.button ? 56 : 14;
  const sx = Math.round(g.W / 2 - bw - mid / 2), wx = Math.round(g.W / 2 + mid / 2);
  const size = [bw, bh];
  slots.push(sized(sx, y, bw, bh, v.stock ? '' : o.again ? '↻' : '', 'stock', 'draw'));
  if (o.faceUp) {
    // Pyramid: the top card of the draw pile is face up and can be paired.
    if (v.stock > 1) put('s:0', { back: true }, sx - 2, y - 2, 10, { size, cls: 'stock' });
    if (v.stockTop) put(`c:${v.stockTop.id}`, v.stockTop, sx, y, 20, { size, tap: 'p:s', cls: `tap ${pick === 's' ? 'lift' : ''}` });
  } else for (let k = 0; k < Math.min(3, v.stock); k++) put(`s:${k}`, { back: true }, sx + k * 2, y - k * 2, 10 + k, { size, cls: 'stock', tap: 'draw' });
  slots.push(`<div class="slot-n mono" style="transform:translate(${sx - 34}px,${y + bh / 2 - 8}px);width:30px;text-align:right">${v.stock || ''}</div>`);
  if (!o.faceUp || !v.waste.length) slots.push(sized(wx, y, bw, bh, '', 'pile'));
  v.waste.forEach((c, i) => {
    const last = i === v.waste.length - 1;
    put(`c:${c.id}`, c, wx, y, 30 + i, { size, start: o.faceUp ? null : [sx, y], flip: !o.faceUp, tap: last && o.faceUp ? 'p:w' : '', cls: last && o.faceUp ? `tap ${pick === 'w' ? 'lift' : ''}` : '' });
  });
  if (o.button) slots.push(`<button class="solo-next" data-tap="draw" style="transform:translate(${Math.round(g.W / 2 - 22)}px,${y + Math.round(bh / 2) - 22}px)" aria-label="Next card" ${o.can ? '' : 'disabled'}>${v.stock ? '▸' : '↻'}</button>`);
  return { sx, wx, bw, bh };
}

function drawPyramid(v) {
  const step = 0.5;
  const bh0 = Math.round(pileW() * 1.4);
  const g = fitCard(7, 1 + 6 * step, bh0 + 36, { max: 72 });
  const keep = new Set(), slots = [], put = putter(keep);
  const y0 = 6, dy = Math.round(g.ch * step);
  for (let i = 0; i < 28; i++) {
    const c = v.pyr[i];
    if (!c) continue;
    const r = pyrRow(i), k = i - pyrIndex(r, 0);
    const open = pyrOpen(v.pyr, i);
    put(`c:${c.id}`, c, Math.round(g.ox + (k - r / 2 + 3) * (g.cw + g.gap)), y0 + r * dy, 100 + r * 10 + k, { tap: open ? `p:p${i}` : '', cls: open ? `tap ${pick === `p${i}` ? 'lift' : ''}` : 'shut' });
  }
  const py = y0 + 6 * dy + g.ch + 16;
  const canTurn = v.stock > 0 || (v.wasteCount > 0 && v.pass < v.passes);
  const b = drawPiles(v, g, py, put, slots, { faceUp: true, button: true, can: canTurn, again: v.pass < v.passes });
  layer('slots').innerHTML = slots.join('');
  sweepTo(keep, [g.W - b.bw - 8, py]);
}

function drawPeaks(v) {
  const step = 0.55;
  const narrow = (board.clientWidth || 360) < 520;
  const bh0 = Math.round(pileW() * 1.4);
  const g = fitCard(10, 1 + 3 * step, bh0 + 40, { max: 64, gap: narrow ? 2 : undefined, edge: narrow ? 4 : undefined, ratio: (board.clientWidth || 360) < 350 ? 1.5 : 1.4 });
  const keep = new Set(), slots = [], put = putter(keep);
  const y0 = 6, dy = Math.round(g.ch * step), u = g.cw + g.gap;
  const xOf = (i) => {
    if (i < 3) return i * 3 + 1.5;
    if (i < 9) { const j = i - 3; return Math.floor(j / 2) * 3 + (j % 2) + 1; }
    if (i < 18) return i - 9 + 0.5;
    return i - 18;
  };
  const rowOf = (i) => (i < 3 ? 0 : i < 9 ? 1 : i < 18 ? 2 : 3);
  const py = y0 + 3 * dy + g.ch + 18;
  for (let i = 0; i < 28; i++) {
    const c = v.tab[i];
    if (!c) continue;
    const open = !c.back && tpOpen(v.tab, i);
    put(c.back ? `d:${i}` : `c:${c.id}`, c, Math.round(g.ox + xOf(i) * u), y0 + rowOf(i) * dy, 100 + rowOf(i) * 12 + i, { tap: open ? `play:${i}` : '', flip: true, cls: open ? 'tap' : c.back ? '' : 'shut' });
  }
  drawPiles(v, g, py, put, slots);
  layer('slots').innerHTML = slots.join('');
  sweepTo(keep, null);
}

function drawGolf(v) {
  const off = 0.4;
  const bh0 = Math.round(pileW() * 1.4);
  const g = fitCard(7, 1 + 4 * off, bh0 + 40, { max: 76 });
  const keep = new Set(), slots = [], put = putter(keep);
  const y0 = 6, dy = Math.round(g.ch * off);
  v.tab.forEach((t, i) => {
    const x = g.ox + i * (g.cw + g.gap);
    slots.push(sized(x, y0, g.cw, g.ch, '', 'col'));
    t.forEach((c, k) => put(`c:${c.id}`, c, x, y0 + k * dy, 100 + k, { tap: `play:${i}`, cls: k === t.length - 1 ? 'tap' : '' }));
  });
  drawPiles(v, g, y0 + 4 * dy + g.ch + 18, put, slots);
  layer('slots').innerHTML = slots.join('');
  sweepTo(keep, null);
}

const CLOCK_MARK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
function drawClock(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 560;
  const edge = 8, lift = 6;
  // Twelve piles on an oval, as big as they go with no two next-door piles touching.
  let cw = 66, ch = 0, rx = 0, ry = 0;
  do {
    cw--;
    ch = Math.round(cw * 1.4);
    const tall = (H - 2 * edge - ch - lift) / 2;
    rx = Math.min(W / 2 - edge - cw / 2, tall * 1.3); ry = Math.min(tall, rx * 1.6); // an oval, never a flat or a thin one
    const apart = (a, b) => rx * a >= cw + 4 || ry * b >= ch + lift + 4;
    if (apart(0.5, 0.134) && apart(0.366, 0.366) && apart(0.134, 0.5)) break;
  } while (cw > 26);
  board.style.setProperty('--card-w', `${cw}px`); board.style.setProperty('--card-h', `${ch}px`); board.style.setProperty('--cs', `${cw / 64}`);
  const cx = W / 2, cy = Math.min(H / 2 + lift / 2, edge + lift + ch / 2 + ry);
  const keep = new Set(), slots = [], marks = [], put = putter(keep);
  const at = (i) => (i === 12 ? [Math.round(cx - cw / 2), Math.round(cy - ch / 2)] : [Math.round(cx + rx * Math.sin(((i + 1) / 6) * Math.PI) - cw / 2), Math.round(cy - ry * Math.cos(((i + 1) / 6) * Math.PI) - ch / 2)]);
  const want = v.cur ? clockSpot(v.cur) : -1;
  for (let i = 0; i < 13; i++) {
    const [x, y] = at(i);
    slots.push(sized(x, y, cw, ch, '', 'pile', `put:${i}`));
    const downs = v.piles[i], ups = v.up[i];
    // The cards put here show their face; the edges above them are the cards of this pile still face down.
    ups.forEach((c, k) => put(`c:${c.id}`, c, x, y, 50 + k, { tap: `put:${i}`, cls: k === ups.length - 1 ? 'tap' : '' }));
    for (let k = 0; k < downs; k++) put(`d:${i}:${k}`, { back: true }, x, y - (ups.length ? 2 * (downs - k) : 2 * k), ups.length ? 10 + k : 30 + k, { tap: `put:${i}`, cls: !ups.length && k === downs - 1 ? 'tap' : '' });
    marks.push(`<span class="ck ${i === want && C.extra?.simple ? 'want' : ''}" style="transform:translate(${x + cw - 22}px,${y - 8}px)">${CLOCK_MARK[i]}</span>`);
  }
  if (v.cur) {
    // The turned-up card stands proud of the pile it came from until it is put in its place.
    const [x, y] = at(v.from);
    const nx = v.from === 12 ? x : Math.round(x + (cx - cw / 2 - x) * 0.34), ny = v.from === 12 ? y + Math.round(ch * 0.5) : Math.round(y + (cy - ch / 2 - y) * 0.34);
    put(`c:${v.cur.id}`, v.cur, nx, ny, 700, { tap: 'cur', flip: true, start: [x, y], cls: 'tap lift cur' });
  }
  layer('slots').innerHTML = slots.join('');
  layer('marks').innerHTML = marks.join('');
  sweepTo(keep, null);
}

function drawAces(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 560;
  const bw = pileW(), bh = Math.round(bw * 1.4);
  const longest = Math.max(1, ...v.tab.map((t) => t.length));
  const g = fitCard(4, 1.6, bh + 40, { max: 84 });
  const keep = new Set(), slots = [], put = putter(keep);
  const y0 = 6, py = H - bh - 10;
  const room = py - 14 - y0 - g.ch;
  const dy = longest > 1 ? Math.max(8, Math.min(Math.round(g.ch * 0.3), Math.floor(room / (longest - 1)))) : 0;
  const sx = Math.round(W / 2 - bw - 20), gx = Math.round(W / 2 + 20);
  v.tab.forEach((t, i) => {
    const x = g.ox + i * (g.cw + g.gap);
    slots.push(sized(x, y0, g.cw, g.ch, '', 'col'));
    t.forEach((c, k) => put(`c:${c.id}`, c, x, y0 + k * dy, 100 + k, { tap: `drop:${i}`, start: [sx, py], cls: k === t.length - 1 ? 'tap' : '' }));
  });
  slots.push(sized(sx, py, bw, bh, '', 'stock', 'deal'));
  for (let k = 0; k < Math.min(3, v.stock / 4); k++) put(`s:${k}`, { back: true }, sx + k * 2, py - k * 2, 10 + k, { size: [bw, bh], cls: 'stock', tap: 'deal' });
  slots.push(`<div class="slot-n mono" style="transform:translate(${sx - 34}px,${py + bh / 2 - 8}px);width:30px;text-align:right">${v.stock || ''}</div>`);
  slots.push(sized(gx, py, bw, bh, v.gone ? `<span class="gone-n mono">${v.gone}</span>` : '', 'pile out'));
  layer('slots').innerHTML = slots.join('');
  sweepTo(keep, [gx, py]);
}

function drawAccordion(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 560;
  // As few cards across as still fit the height: bigger cards, more rows.
  let cols = 6, cw = 0, ch = 0, gap = 4;
  for (; cols <= 13; cols++) {
    gap = cols > 8 ? 2 : 5;
    cw = Math.min(72, Math.floor((W - (cols > 8 ? 8 : 16) - gap * (cols - 1)) / cols)); ch = Math.round(cw * 1.4);
    if (Math.ceil(52 / cols) * (ch + 6) + 4 <= H) break;
  }
  board.style.setProperty('--card-w', `${cw}px`); board.style.setProperty('--card-h', `${ch}px`); board.style.setProperty('--cs', `${cw / 64}`);
  const ox = Math.round((W - (cw * cols + gap * (cols - 1))) / 2);
  const keep = new Set(), put = putter(keep);
  const ms = live() ? accordionMoves(v) : [];
  const targets = pick != null ? ms.filter((m) => m.i === pick).map((m) => m.i - m.k) : [];
  v.piles.forEach((p, i) => {
    put(`c:${p.top.id}`, p.top, ox + (i % cols) * (cw + gap), 4 + Math.floor(i / cols) * (ch + 6), 100 + i, { tap: `acc:${i}`, cls: `tap ${pick === i ? 'lift' : ''} ${targets.includes(i) ? 'land' : ''}` });
  });
  layer('slots').innerHTML = '';
  sweepTo(keep, null);
}

function patienceDown(e, v) {
  const el = e.target.closest('[data-tap]');
  const tap = el?.dataset.tap;
  if (!tap) return;
  e.preventDefault();
  const shake = (...list) => { for (const x of list) if (x) bump(x, 'shake'); };
  const cardEl = (c) => (c ? els.get(`c:${c.id}`) : null);
  if (tap === 'draw') { pick = null; if (el.disabled) return; return act({ t: 'draw' }); }
  if (tap === 'deal') return v.stock ? act({ t: 'deal' }) : shake(el);
  const [kind, arg] = tap.split(':');
  if (v.kind === 'pyramid' && kind === 'p') {
    const cardAt = (a) => (a === 's' ? v.stockTop : a === 'w' ? top(v.waste) : v.pyr[Number(a.slice(1))]);
    const c = cardAt(arg);
    if (!c) return;
    if (val(c) === 13) { pick = null; return act({ t: 'pair', a: arg }); }
    const first = pick != null ? cardAt(pick) : null;
    if (!first || pick === arg) { pick = pick === arg ? null : arg; return drawBoard(); }
    if (val(first) + val(c) === 13) { const a = pick; pick = null; return act({ t: 'pair', a, b: arg }); }
    toastIn(`${first.r} and ${c.r} make ${val(first) + val(c)}, not 13`);
    pick = arg; drawBoard(); shake(cardEl(first), cardEl(c));
    return;
  }
  if ((v.kind === 'tripeaks' || v.kind === 'golf') && kind === 'play') {
    const i = Number(arg);
    const c = v.kind === 'golf' ? top(v.tab[i]) : v.tab[i];
    const w = top(v.waste);
    const d = c && w ? Math.abs(val(c) - val(w)) : 0;
    const wrap = v.kind === 'tripeaks' || v.wrap;
    if (c && (d === 1 || (wrap && d === 12)) && !(v.kind === 'golf' && !v.wrap && w.r === 'K')) return act({ t: 'play', i });
    shake(cardEl(c));
    if (c && w) toastIn(v.kind === 'golf' && !v.wrap && w.r === 'K' ? 'Nothing goes on a king. Tap the draw pile.' : `The ${c.r} is not one higher or one lower than the ${w.r}`);
    return;
  }
  if (v.kind === 'clock') {
    if (!v.cur) return;
    const want = clockSpot(v.cur);
    if (kind === 'cur' || Number(arg) === want) return act({ t: 'put', to: want });
    shake(el);
    toastIn(want === 12 ? 'A king goes in the middle' : `The ${v.cur.r} goes at ${clockName(want)}`);
    return;
  }
  if (v.kind === 'acesup' && kind === 'drop') {
    const i = Number(arg);
    const mv = acesMoves(v).find((m) => (m.t === 'drop' && m.i === i) || (m.t === 'mv' && m.from === `t${i}`));
    if (mv) return act(mv);
    const c = top(v.tab[i]);
    shake(cardEl(c));
    if (c) toastIn(`The ${c.r}${{ S: '♠', H: '♥', D: '♦', C: '♣' }[c.s]} stays: no higher ${{ S: '♠', H: '♥', D: '♦', C: '♣' }[c.s]} is showing`);
    return;
  }
  if (v.kind === 'accordion' && kind === 'acc') {
    const i = Number(arg);
    const ms = accordionMoves(v);
    if (pick != null && pick !== i) {
      const mv = ms.find((m) => m.i === pick && m.i - m.k === i);
      if (mv) { pick = null; return act(mv); }
    }
    const mine = ms.filter((m) => m.i === i);
    if (pick === i) { pick = null; return drawBoard(); }
    if (mine.length === 1) { pick = null; return act(mine[0]); }
    if (mine.length === 2) { pick = i; return drawBoard(); }
    pick = null; drawBoard(); shake(els.get(`c:${v.piles[i].top.id}`));
  }
}

// ------------------------------------------------------------------ pointer: tap or drag
let dragging = null;
function down(e) {
  if (!live()) return;
  const v = C.mine;
  if (TABLEAU.includes(v.kind)) return cardDown(e, v);
  if (PATIENCE.includes(v.kind)) return patienceDown(e, v);
  if (v.kind === 'chip-stack') return swipeDown(e);
  const cell = e.target.closest('[data-i]');
  if (!cell) return;
  const i = Number(cell.dataset.i);
  if (v.kind === 'hive-hunt') return hiveDown(e, cell, i, v);
  if (v.kind === 'number-place') { npSel = i; drawBoard(); return; }
  if (v.kind === 'slide-puzzle') { lastTap = i; act({ t: 'slide', i }); }
}

function cardDown(e, v) {
  const el = e.target.closest('.sp');
  if (el?.classList.contains('stock') || (!el && e.target.closest('[data-slot="stock"]'))) {
    e.preventDefault();
    if (v.kind === 'klondike' || v.kind === 'forty') act({ t: 'draw' }); else if (v.kind === 'spider') act({ t: 'deal' });
    return;
  }
  if (!el || !el.dataset.from) return;
  e.preventDefault();
  if (dragging) return; // a second finger or a palm while a card is held: the first drag carries on alone
  const from = el.dataset.from, n = Number(el.dataset.n) || 1;
  const keys = runKeys(v, from, n);
  const start = keys.map((k) => [k, els.get(k)?._pos]);
  dragging = { from, n, keys, start, x: e.clientX, y: e.clientY, moved: false, id: e.pointerId };
  const move = (ev) => {
    if (!dragging || ev.pointerId !== dragging.id) return;
    const dx = ev.clientX - dragging.x, dy = ev.clientY - dragging.y;
    if (!dragging.moved && Math.hypot(dx, dy) < 7) return;
    dragging.moved = true;
    for (const [k, p] of dragging.start) {
      const pe = els.get(k); if (!pe || !p) continue;
      pe.style.transition = 'none'; pe.style.zIndex = 900; pe.classList.add('lift');
      pe.style.transform = `translate(${p[0] + dx}px,${p[1] + dy}px)`;
    }
  };
  const up = (ev) => {
    if (!dragging || ev.pointerId !== dragging.id) return;
    window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    const d = dragging; dragging = null;
    for (const k of d.keys) { const pe = els.get(k); if (pe) { pe.style.transition = ''; pe.classList.remove('lift'); } }
    if (!d.moved) {
      const mv = v.kind === 'yukon' || v.kind === 'forty' ? patienceDrop(v, d.from, d.n) : bestDrop(v, v.kind, d.from, d.n);
      if (mv) act(mv); else for (const k of d.keys) bump(els.get(k), 'shake');
      return;
    }
    const to = dropTarget(ev, v);
    if (to && to !== d.from) {
      pending = { keys: d.keys };
      act({ t: 'mv', from: d.from, n: d.n, to });
      setTimeout(() => { if (pending) { pending = null; drawBoard(); } }, 700);
    } else drawBoard();
  };
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
}

function runKeys(v, from, n) {
  if (from === 'w') return [`c:${v.waste[v.waste.length - 1].id}`];
  if (/^c\d$/.test(from)) return [`c:${v.cells[Number(from[1])].id}`];
  const t = v.tab[Number(from.slice(1))];
  return t.slice(t.length - n).map((c) => `c:${c.id}`);
}

function dropTarget(ev, v) {
  const b = board.getBoundingClientRect();
  const x = ev.clientX - b.left, y = ev.clientY - b.top;
  const i = Math.max(0, Math.min(geo.n - 1, Math.floor((x - geo.ox + geo.gap / 2) / (geo.cw + geo.gap))));
  if (y < geo.y0 - 4) {
    if ((v.kind === 'klondike' || v.kind === 'yukon') && i >= 3) return 'f';
    if (v.kind === 'forty') return 'f';
    if (v.kind === 'freecell') return i >= 4 ? 'f' : `c${i}`;
    return null;
  }
  if (geo.foot && y > geo.H - geo.foot) return null; // let go over the draw pile: the card goes back
  return `t${i}`;
}

// ------------------------------------------------------------------ Hive Hunt
let pressTimer = 0, pressed = false;
function hiveDown(e, cell, i, v) {
  e.preventDefault();
  pressed = false;
  clearTimeout(pressTimer);
  // Press and hold flags, whichever mode is on.
  pressTimer = setTimeout(() => { pressed = true; if (v.cells[i] === null || v.cells[i] === 'F') { lastTap = i; act({ t: 'flag', i }); navigator.vibrate?.(15); } }, 420);
  const up = () => {
    clearTimeout(pressTimer);
    cell.removeEventListener('pointerup', up); cell.removeEventListener('pointerleave', cancel);
    if (pressed) return;
    lastTap = i;
    if (hiveMode === 'flag' && (v.cells[i] === null || v.cells[i] === 'F')) act({ t: 'flag', i });
    else if (v.cells[i] === 'F') bump(cell, 'shake');
    else act({ t: 'dig', i });
  };
  const cancel = () => { clearTimeout(pressTimer); cell.removeEventListener('pointerup', up); };
  cell.addEventListener('pointerup', up); cell.addEventListener('pointerleave', cancel, { once: true });
}

function drawHive(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 520;
  const s = Math.max(24, Math.min(56, Math.floor(Math.min((W - 8 - (v.w - 1) * 2) / v.w, (H - 8 - (v.h - 1) * 2) / v.h))));
  let grid = board.querySelector('.hive');
  const prev = grid?._cells || [];
  if (!grid) { board.innerHTML = ''; els.clear(); grid = document.createElement('div'); grid.className = 'hive'; board.appendChild(grid); }
  grid.style.gridTemplateColumns = `repeat(${v.w}, ${s}px)`;
  grid.style.setProperty('--s', `${s}px`);
  if (grid.children.length !== v.w * v.h) grid.innerHTML = v.cells.map((_, i) => `<button class="hc" data-i="${i}"></button>`).join('');
  const ox = lastTap % v.w, oy = Math.floor(lastTap / v.w);
  v.cells.forEach((c, i) => {
    const el = grid.children[i];
    const was = prev[i];
    const cls = c === null ? 'hc shut' : c === 'F' ? 'hc shut flag' : c === 'H' ? 'hc stung' : c === 'h' ? 'hc shut showhive' : c === 'FH' ? 'hc shut flag right' : `hc open n${c}`;
    const txt = c === 'F' || c === 'FH' ? '🚩' : c === 'H' || c === 'h' ? '🐝' : c ? String(c) : i === v.start && c === 0 ? '🌼' : '';
    if (el.className.replace(/ (pop|shake|bump)/g, '') !== cls) el.className = cls;
    if (el.textContent !== txt) el.textContent = txt;
    // A name for screen readers: where the patch is and what it shows.
    const say = `Row ${Math.floor(i / v.w) + 1}, column ${(i % v.w) + 1}: ${c === null ? 'closed' : c === 'F' || c === 'FH' ? 'flagged' : c === 'H' || c === 'h' ? 'a hive' : c ? `${c} ${c === 1 ? 'hive' : 'hives'} next to it` : 'open, no hives next to it'}`;
    if (el.getAttribute('aria-label') !== say) el.setAttribute('aria-label', say);
    el.style.setProperty('--d', '0ms');
    if (prev.length && was !== c && (was === null || was === undefined) && typeof c === 'number' && !reduce()) {
      const d = lastTap >= 0 ? Math.hypot((i % v.w) - ox, Math.floor(i / v.w) - oy) : 0;
      el.style.setProperty('--d', `${Math.min(500, Math.round(d * 35))}ms`);
      bump(el, 'pop');
    }
    if (prev.length && was !== c && (c === 'F' || c === 'H')) bump(el, c === 'H' ? 'shake' : 'bump');
  });
  if (prev.length && v.stung > (grid._stung || 0)) { bump(board, 'shake'); toastIn(v.lost ? 'Ouch! A hive got you.' : 'Ouch! A hive. +30 seconds'); navigator.vibrate?.([30, 40, 30]); }
  grid._cells = [...v.cells]; grid._stung = v.stung;
}

// ------------------------------------------------------------------ Number Place
function drawNumbers(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 420;
  const s = Math.max(26, Math.min(64, Math.floor((Math.min(W, H) - 16 - v.n) / v.n))); // 26: a 9 x 9 still fits whole inside the scorekeeper's sheet on a 320 px phone
  let grid = board.querySelector('.np');
  if (!grid) { board.innerHTML = ''; els.clear(); grid = document.createElement('div'); grid.className = 'np'; board.appendChild(grid); }
  grid.style.gridTemplateColumns = `repeat(${v.n}, ${s}px)`;
  grid.style.setProperty('--s', `${s}px`);
  if (grid.children.length !== v.n * v.n) grid.innerHTML = v.cells.map((_, i) => `<button class="nc" data-i="${i}"></button>`).join('');
  const sel = npSel, sr = Math.floor(sel / v.n), sc = sel % v.n;
  const box = (i) => `${Math.floor(Math.floor(i / v.n) / v.bh)}:${Math.floor((i % v.n) / v.bw)}`;
  const selVal = sel >= 0 ? v.cells[sel] : 0;
  v.cells.forEach((val, i) => {
    const el = grid.children[i];
    const r = Math.floor(i / v.n), c = i % v.n;
    const peer = sel >= 0 && (r === sr || c === sc || box(i) === box(sel));
    const cls = ['nc', v.given[i] ? 'given' : 'mine', i === sel ? 'sel' : '', peer && i !== sel ? 'peer' : '', selVal && val === selVal ? 'same' : '',
      (c + 1) % v.bw === 0 && c < v.n - 1 ? 'br' : '', (r + 1) % v.bh === 0 && r < v.n - 1 ? 'bb' : ''].filter(Boolean).join(' ');
    const html = val ? String(val) : notes[i]?.length ? `<span class="notes n${v.n}">${Array.from({ length: v.n }, (_, k) => `<i>${notes[i].includes(k + 1) ? k + 1 : ''}</i>`).join('')}</span>` : '';
    const was = el._v;
    if (el.className.replace(/ (pop|shake|bump)/g, '') !== cls) el.className = cls;
    if (el._html !== html) { el.innerHTML = html; el._html = html; }
    const say = `Row ${r + 1}, column ${c + 1}: ${val ? `${val}${v.given[i] ? ', given' : ''}` : 'empty'}`;
    if (el.getAttribute('aria-label') !== say) el.setAttribute('aria-label', say);
    if (was !== undefined && val && was !== val && !v.given[i]) { bump(el, 'pop'); if (notes[i]) { delete notes[i]; saveNotes(); } }
    el._v = val;
  });
}

// ------------------------------------------------------------------ Slide Puzzle
// The picture on a picture board: the player's character (a friendly dog for a new player). Cached,
// because each piece is the whole drawing, shifted inside its tile.
let picCache = null;
function picChar() { const id = C?.extra?.pic; return id && id !== 'basic' && characterById(id) ? id : 'biscuit'; }
function picSVG() {
  const id = picChar();
  if (picCache?.id !== id) picCache = { id, svg: characterSVG(id, 120).replace('<svg ', '<svg preserveAspectRatio="xMidYMid meet" ') };
  return picCache.svg;
}
function picBg() { return characterById(picChar())?.bg || '#9dbbe8'; }

function drawSlide(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 420;
  const gap = 6;
  const s = Math.floor(Math.min(W - 16, H - 16, 420) / v.n);
  const ox = Math.round((W - s * v.n) / 2), oy = Math.max(8, Math.round((H - s * v.n) / 2));
  const keep = new Set();
  let frame = board.querySelector('.slframe');
  if (!frame) { frame = document.createElement('div'); frame.className = 'slframe'; board.prepend(frame); }
  frame.style.cssText = `width:${s * v.n + gap}px;height:${s * v.n + gap}px;transform:translate(${ox - gap / 2}px,${oy - gap / 2}px)`;
  v.tiles.forEach((t, i) => {
    if (!t) return;
    const key = `t:${t}`; keep.add(key);
    const home = (t - 1) === i;
    const row = Math.floor((t - 1) / v.n);
    // A picture tile shows its own piece of the picture (the piece that belongs where tile t goes home).
    const html = v.pic ? `<span class="pic" style="width:${v.n * 100}%;height:${v.n * 100}%;left:${-((t - 1) % v.n) * 100}%;top:${-row * 100}%">${picSVG()}</span>` : `<span>${t}</span>`;
    const [el] = piece(key, html, `stile r${row} ${home ? 'home' : ''} ${v.pic ? 'pict' : ''} ${C.extra?.hintAt === i ? 'hinted' : ''}`);
    if (v.pic) el.style.setProperty('--pic-bg', picBg());
    el.setAttribute('aria-label', v.pic ? `Picture piece ${t}${home ? ', in place' : ''}` : `Tile ${t}`);
    el.dataset.i = i;
    el.style.width = el.style.height = `${s - gap}px`;
    place(el, ox + (i % v.n) * s, oy + Math.floor(i / v.n) * s, 10);
  });
  sweep(keep);
}

// ------------------------------------------------------------------ Chip Stack
let swipe = null;
function swipeDown(e) {
  e.preventDefault();
  swipe = { x: e.clientX, y: e.clientY, id: e.pointerId };
  const up = (ev) => {
    if (!swipe || ev.pointerId !== swipe.id) return;
    window.removeEventListener('pointerup', up);
    const dx = ev.clientX - swipe.x, dy = ev.clientY - swipe.y; swipe = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    chipSwipe(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
  };
  window.addEventListener('pointerup', up);
}
function chipSwipe(dir) {
  const v = local || C.mine;
  if (!live() || !v) return;
  const r = shift(v.grid, v.ids, dir);
  if (!r.moved) { bump(board.querySelector('.chipfelt') || board, `nudge-${dir}`); return; }
  // Slide right away; the server's answer adds the new chip.
  local = { ...v, grid: r.grid, ids: r.ids, score: v.score + r.gained, merges: r.merges, fresh: -1, gone: r.gone };
  drawBoard();
  send({ type: 'move', m: { t: 'swipe', dir } });
}
const CHIP = { 2: 'c2', 4: 'c4', 8: 'c8', 16: 'c16', 32: 'c32', 64: 'c64', 128: 'c128', 256: 'c256', 512: 'c512', 1024: 'c1024', 2048: 'c2048' };
function drawChips(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 420;
  const s = Math.floor(Math.min(W - 16, H - 16, 440) / 4);
  const ox = Math.round((W - s * 4) / 2), oy = Math.max(8, Math.round((H - s * 4) / 2));
  let felt = board.querySelector('.chipfelt');
  if (!felt) { felt = document.createElement('div'); felt.className = 'chipfelt'; felt.innerHTML = Array.from({ length: 16 }, () => '<i></i>').join(''); board.prepend(felt); }
  felt.style.cssText = `width:${s * 4}px;height:${s * 4}px;transform:translate(${ox}px,${oy}px);--s:${s}px`;
  const keep = new Set();
  const at = (i) => [ox + (i % 4) * s, oy + Math.floor(i / 4) * s];
  v.grid.forEach((val, i) => {
    if (!val) return;
    const key = `ch:${v.ids[i]}`; keep.add(key);
    const [el, fresh] = piece(key, `<span>${val}</span>`, `schip ${CHIP[val] || 'cbig'}`);
    el.style.width = el.style.height = `${s}px`;
    place(el, ...at(i), 10);
    if (v.merges?.includes(i) && el._val && el._val !== val) bump(el, 'pop');
    else if (fresh && els.size > 2) bump(el, 'appear');
    el._val = val;
  });
  // Chips that stacked into another glide onto it before they go.
  for (const [gid, into] of v.gone || []) {
    const el = els.get(`ch:${gid}`), dest = els.get(`ch:${into}`);
    if (el && dest?._pos) { place(el, ...dest._pos, 5); }
  }
  sweep(keep);
}

function key(e) {
  if (!C || !root.isConnected || !live()) return;
  if (e.target.closest?.('input, textarea')) return;
  const dirs = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
  const v = C.mine;
  if (v.kind === 'word-wheel') { if (!e.metaKey && !e.ctrlKey && !e.altKey && wheelKey(e)) e.preventDefault(); return; }
  if (v.kind === 'chip-stack' && dirs[e.key]) { e.preventDefault(); chipSwipe(dirs[e.key]); }
  else if (v.kind === 'slide-puzzle' && dirs[e.key]) {
    e.preventDefault();
    const g = v.tiles.indexOf(0), n = v.n;
    const d = { up: n, down: -n, left: 1, right: -1 }[dirs[e.key]];
    const i = g + d;
    if (i >= 0 && i < n * n && (Math.abs(d) === n || Math.floor(i / n) === Math.floor(g / n))) act({ t: 'slide', i });
  } else if (v.kind === 'number-place' && npSel >= 0 && /^[0-9]$/.test(e.key)) {
    const val = Number(e.key);
    if (val <= v.n && !v.given[npSel]) act({ t: 'put', i: npSel, v: val });
  } else if (v.kind === 'number-place' && (e.key === 'Backspace' || e.key === 'Delete') && npSel >= 0) act({ t: 'put', i: npSel, v: 0 });
}

// ------------------------------------------------------------------ cheer
function confetti() {
  if (reduce() || typeof document === 'undefined') return;
  const colors = ['#f2cf6b', '#86c9bb', '#9dbbe8', '#bfb0e3', '#e6b3c8', '#f0a15b'];
  for (let k = 0; k < 48; k++) {
    const d = document.createElement('i');
    d.className = 'confetto';
    d.style.background = colors[k % colors.length];
    d.style.left = `${50 + (Math.random() * 20 - 10)}%`;
    root.appendChild(d);
    const a = Math.random() * Math.PI * 2, r = 120 + Math.random() * 220;
    d.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r - 120}px) rotate(${Math.random() * 720}deg)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${Math.cos(a) * r * 1.1}px,${Math.sin(a) * r + 260}px) rotate(${Math.random() * 900}deg)`, opacity: 0 },
    ], { duration: 1600 + Math.random() * 600, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }).onfinish = () => d.remove();
  }
}

const _test = { cardMoves, maxRun, canMove };

return { mountSolo, unmountSolo, _test };
})();

// ---- public/solo-hive.js
const __m10 = (() => {
const { SoloError, seeded } = __m3;
// Hive Hunt: uncover every safe patch of the meadow without poking a hidden beehive.
// A number tells how many hives touch that patch (corners count). Shared by server and phones.
// Everyone in a race gets the same meadow and the same flower patch already open, so nobody's
// first tap is a guess. Poking a hive stings: +30 seconds (or the game ends, if chosen).

const SIZES = {
  small: { w: 8, h: 10, hives: 10, par: 70 },
  medium: { w: 9, h: 13, hives: 20, par: 150 },
  big: { w: 10, h: 16, hives: 32, par: 300 },
};
const STING_SECONDS = 30;
const fail = (m) => { throw new SoloError(m); };

function around(w, h, i) {
  const x = i % w, y = Math.floor(i / w), out = [];
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    if (!dx && !dy) continue;
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && ny >= 0 && nx < w && ny < h) out.push(ny * w + nx);
  }
  return out;
}

function open(p, start) {
  const stack = [start];
  while (stack.length) {
    const i = stack.pop();
    if (p.open[i] || p.hive[i]) continue;
    p.open[i] = 1; p.flag[i] = 0;
    if (p.num[i] === 0) for (const j of around(p.w, p.h, i)) if (!p.open[j]) stack.push(j);
  }
}

const hive = {
  id: 'hive-hunt',
  deal(seed, opts = {}) {
    const S = SIZES[opts.size] || SIZES.small;
    const rand = seeded(seed);
    const { w, h } = S, n = w * h;
    // The flower patch: a spot near the middle that, with everything around it, stays hive-free.
    const sx = Math.floor(w / 2) - 1 + rand.int(3), sy = Math.floor(h / 2) - 1 + rand.int(3);
    const start = sy * w + sx;
    const keep = new Set([start, ...around(w, h, start)]);
    const spots = [];
    for (let i = 0; i < n; i++) if (!keep.has(i)) spots.push(i);
    const hiveArr = Array(n).fill(0);
    for (let k = 0; k < S.hives; k++) { const j = rand.int(spots.length); hiveArr[spots.splice(j, 1)[0]] = 1; }
    const num = Array.from({ length: n }, (_, i) => around(w, h, i).filter((j) => hiveArr[j]).length);
    const p = { kind: 'hive-hunt', size: opts.size in SIZES ? opts.size : 'small', w, h, hives: S.hives, hive: hiveArr, num, open: Array(n).fill(0), flag: Array(n).fill(0), stung: [], start, moves: 0, gameOver: opts.stings === 'end' };
    open(p, start);
    return p;
  },
  apply(p, mv) {
    const i = Math.floor(Number(mv.i));
    if (!(i >= 0 && i < p.w * p.h)) fail('Tap a patch of the meadow.');
    if (p.lost) fail('A hive got you. This meadow is over.');
    if (mv.t === 'flag') {
      if (p.open[i]) fail('That patch is already open.');
      p.flag[i] = p.flag[i] ? 0 : 1; p.moves++;
      return;
    }
    if (mv.t === 'dig') {
      if (p.flag[i]) fail('Take the flag off first (tap and hold, or switch to digging).');
      if (p.open[i]) {
        // Tapping an open number whose hives are all flagged opens everything else around it.
        const nb = around(p.w, p.h, i);
        const flags = nb.filter((j) => p.flag[j] || p.stung.includes(j)).length;
        if (!p.num[i] || flags !== p.num[i]) fail(p.num[i] ? `Flag ${p.num[i]} ${p.num[i] === 1 ? 'hive' : 'hives'} around this number first, then tap it to open the rest.` : 'That patch is already open.');
        p.moves++;
        for (const j of nb) if (!p.open[j] && !p.flag[j] && !p.stung.includes(j)) poke(p, j);
        return;
      }
      p.moves++;
      poke(p, i);
      return;
    }
    fail('Unknown move.');
  },
  redact(p) {
    const n = p.w * p.h;
    const cells = Array.from({ length: n }, (_, i) => (p.stung.includes(i) ? 'H' : p.open[i] ? p.num[i] : p.flag[i] ? 'F' : null));
    if (p.lost || isClear(p)) for (let i = 0; i < n; i++) if (p.hive[i] && cells[i] !== 'H') cells[i] = p.flag[i] ? 'FH' : 'h';
    return { kind: 'hive-hunt', w: p.w, h: p.h, hives: p.hives, cells, start: p.start, stung: p.stung.length, flags: p.flag.reduce((a, b) => a + b, 0), lost: !!p.lost, moves: p.moves };
  },
  result(p) {
    const safe = p.w * p.h - p.hives;
    const got = p.open.reduce((a, b) => a + b, 0);
    return { solved: got === safe && !p.lost, prog: got, of: safe, label: `${got} of ${safe} patches open`, penalty: p.stung.length * STING_SECONDS, over: !!p.lost };
  },
  hint(p) { return hiveHint(p); },
  par: (o = {}) => (SIZES[o.size] || SIZES.small).par,
};

function poke(p, i) {
  if (p.hive[i]) {
    if (!p.stung.includes(i)) p.stung.push(i);
    p.flag[i] = 0;
    if (p.gameOver) p.lost = true;
    return;
  }
  open(p, i);
}

function isClear(p) { return p.open.reduce((a, b) => a + b, 0) === p.w * p.h - p.hives; }

/** A sure move from what's visible: a patch that must be safe, or a hive that must be flagged. */
function hiveHint(p) {
  const v = p.cells ? p : hive.redact(p);
  const { w, h, cells } = v;
  // A flag on a safe patch makes the numbers lie, and the hint used to send the player onto a hive and call it
  // safe. With the real board in hand (practice hints run on the server), a wrong flag is the first thing to fix.
  if (p.hive && p.flag) { const wrong = p.flag.findIndex((f, j) => f && !p.hive[j] && !p.open[j]); if (wrong >= 0) return { t: 'flag', i: wrong, off: true }; }
  const shut = (j) => cells[j] === null;
  const known = (j) => cells[j] === 'F' || cells[j] === 'H';
  for (let i = 0; i < w * h; i++) {
    const c = cells[i];
    if (typeof c !== 'number' || !c) continue;
    const nb = around(w, h, i);
    const hidden = nb.filter(shut), marked = nb.filter(known).length;
    if (!hidden.length) continue;
    if (marked === c) return { t: 'dig', i: hidden[0] };
    if (marked + hidden.length === c) return { t: 'flag', i: hidden[0] };
  }
  return null;
}

return { SIZES, STING_SECONDS, around, hive, hiveHint };
})();

// ---- public/solo-numbers.js
const __m11 = (() => {
const { SoloError, seeded, shuffled } = __m3;
// Number Place: fill the grid so every row, every column and every box has each number once.
// Sizes: 4×4 (boxes of 2×2, for little ones), 6×6 (2×3) and 9×9 (3×3). Every puzzle has exactly
// one answer. A wrong number bounces off and adds 10 seconds. Shared by server and phones.

const GRIDS = {
  4: { n: 4, bw: 2, bh: 2, clues: { easy: 8, hard: 6 }, par: { easy: 40, hard: 60 } },
  6: { n: 6, bw: 3, bh: 2, clues: { easy: 18, hard: 13 }, par: { easy: 120, hard: 200 } },
  9: { n: 9, bw: 3, bh: 3, clues: { easy: 38, hard: 28 }, par: { easy: 420, hard: 720 } },
};
const WRONG_SECONDS = 10;
const fail = (m) => { throw new SoloError(m); };

function peers(G) {
  const { n, bw, bh } = G, out = [];
  for (let i = 0; i < n * n; i++) {
    const r = Math.floor(i / n), c = i % n, set = new Set();
    for (let k = 0; k < n; k++) { set.add(r * n + k); set.add(k * n + c); }
    const br = r - (r % bh), bc = c - (c % bw);
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) set.add((br + y) * n + bc + x);
    set.delete(i);
    out.push([...set]);
  }
  return out;
}
const PEERS = Object.fromEntries(Object.keys(GRIDS).map((k) => [k, peers(GRIDS[k])]));

/** Count answers up to `limit` (backtracking, fewest options first). */
function countSolutions(grid, G, limit = 2, fill = null) {
  const n = G.n, P = PEERS[n], g = [...grid];
  let count = 0;
  const go = () => {
    let best = -1, bestOpts = null;
    for (let i = 0; i < n * n; i++) {
      if (g[i]) continue;
      const used = new Set(P[i].map((j) => g[j]));
      const opts = [];
      for (let v = 1; v <= n; v++) if (!used.has(v)) opts.push(v);
      if (!opts.length) return;
      if (!bestOpts || opts.length < bestOpts.length) { best = i; bestOpts = opts; if (opts.length === 1) break; }
    }
    if (best < 0) { count++; if (fill && count === 1) fill.push(...g); return; }
    for (const v of fill && fill.rand ? shuffled(bestOpts, fill.rand) : bestOpts) { g[best] = v; go(); if (count >= limit) return; }
    g[best] = 0;
  };
  go();
  return count;
}

const numbers = {
  id: 'number-place',
  deal(seed, opts = {}) {
    const G = GRIDS[Number(opts.grid)] || GRIDS[4];
    const level = opts.level === 'hard' ? 'hard' : 'easy';
    const rand = seeded(seed);
    const n = G.n;
    const sol = [];
    sol.rand = rand;
    countSolutions(Array(n * n).fill(0), G, 1, sol);
    const answer = sol.slice(0, n * n);
    // Take numbers away while the puzzle still has only one answer.
    const given = [...answer];
    let left = n * n;
    for (const i of shuffled([...Array(n * n).keys()], rand)) {
      if (left <= G.clues[level]) break;
      const keep = given[i]; given[i] = 0;
      if (countSolutions(given, G, 2) !== 1) given[i] = keep; else left--;
    }
    return { kind: 'number-place', n, bw: G.bw, bh: G.bh, grid: Number(opts.grid) in GRIDS ? Number(opts.grid) : 4, level, answer, given, cells: [...given], wrong: 0, moves: 0 };
  },
  apply(p, mv) {
    if (mv.t !== 'put') fail('Unknown move.');
    const i = Math.floor(Number(mv.i)), v = Math.floor(Number(mv.v));
    if (!(i >= 0 && i < p.n * p.n)) fail('Tap a square.');
    if (p.given[i]) fail('That number was there from the start.');
    if (!(v >= 0 && v <= p.n)) fail(`Use 1 to ${p.n}.`);
    p.moves++;
    if (v === 0) { p.cells[i] = 0; return; }
    if (p.answer[i] !== v) {
      p.wrong++;
      const clash = PEERS[p.n][i].some((j) => p.cells[j] === v);
      const err = new SoloError(clash ? `There's already a ${v} in that row, column or box. +${WRONG_SECONDS} seconds.` : `${v} doesn't go there. +${WRONG_SECONDS} seconds.`);
      err.counted = true; // the mistake still counts, so the server keeps the change
      throw err;
    }
    p.cells[i] = v;
  },
  redact(p) {
    return { kind: 'number-place', n: p.n, bw: p.bw, bh: p.bh, given: p.given, cells: p.cells, wrong: p.wrong, moves: p.moves, solved: p.cells.every((v, i) => v === p.answer[i]) };
  },
  result(p) {
    const blanks = p.given.filter((v) => !v).length;
    const got = p.cells.filter((v, i) => !p.given[i] && v === p.answer[i]).length;
    return { solved: got === blanks, prog: got, of: blanks, label: `${got} of ${blanks} squares filled`, penalty: p.wrong * WRONG_SECONDS };
  },
  hint(p) {
    // A square with only one number left that fits.
    const P = PEERS[p.n];
    for (let i = 0; i < p.n * p.n; i++) {
      if (p.cells[i]) continue;
      const used = new Set(P[i].map((j) => p.cells[j]));
      const opts = [];
      for (let v = 1; v <= p.n; v++) if (!used.has(v)) opts.push(v);
      if (opts.length === 1) return { t: 'put', i, v: opts[0] };
    }
    const i = p.cells.findIndex((v) => !v);
    return i < 0 ? null : p.answer ? { t: 'put', i, v: p.answer[i] } : null;
  },
  par: (o = {}) => (GRIDS[Number(o.grid)] || GRIDS[4]).par[o.level === 'hard' ? 'hard' : 'easy'],
};

const peersOf = (n) => PEERS[n];

return { GRIDS, WRONG_SECONDS, countSolutions, numbers, peersOf };
})();

// ---- public/solo-slide.js
const __m12 = (() => {
const { SoloError, seeded } = __m3;
// Slide Puzzle: slide the tiles back into order, 1 in the top left, gap in the bottom right.
// Tap any tile in the gap's row or column and the whole line slides. Shared by server and phones.
// Picture boards (round 10, the under-6 daily): the tiles make a picture instead of numbers, the
// scramble is a gentle 10-20 slides, and the hint is a real solver, so pressing it again and again
// always finishes the picture.

const BOARDS = { 3: { par: 60 }, 4: { par: 200 } };
const fail = (m) => { throw new SoloError(m); };
const goal = (n) => [...Array(n * n).keys()].map((k) => (k + 1) % (n * n));

function slideLine(tiles, n, i) {
  const g = tiles.indexOf(0);
  const gx = g % n, gy = Math.floor(g / n), x = i % n, y = Math.floor(i / n);
  if (i === g || (gx !== x && gy !== y)) return false;
  const step = gx === x ? (y > gy ? n : -n) : (x > gx ? 1 : -1);
  for (let k = g; k !== i; k += step) tiles[k] = tiles[k + step];
  tiles[i] = 0;
  return true;
}
/** The spots next to the gap (one slide each). */
function nextTo(n, g) {
  const out = [];
  const gx = g % n, gy = Math.floor(g / n);
  if (gy > 0) out.push(g - n);
  if (gx > 0) out.push(g - 1);
  if (gx < n - 1) out.push(g + 1);
  if (gy < n - 1) out.push(g + n);
  return out;
}
function manhattan(tiles, n) {
  let d = 0;
  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i]; if (!t) continue;
    d += Math.abs((i % n) - ((t - 1) % n)) + Math.abs(Math.floor(i / n) - Math.floor((t - 1) / n));
  }
  return d;
}

/**
 * The shortest way home (IDA* with Manhattan distance): the list of spots to tap, one slide each.
 * Gives up (null) past a node budget, which only a scrambled 4×4 can reach.
 */
function solveSlide(tiles0, n, budget = 400000) {
  const tiles = [...tiles0];
  let nodes = 0;
  const path = [];
  let bound = manhattan(tiles, n);
  if (!bound) return [];
  const search = (g, cost, prev) => {
    const h = manhattan(tiles, n);
    if (!h) return true;
    if (cost + h > bound) return cost + h;
    if (++nodes > budget) return Infinity;
    let min = Infinity;
    for (const i of nextTo(n, g)) {
      if (i === prev) continue;
      tiles[g] = tiles[i]; tiles[i] = 0; path.push(i);
      const r = search(i, cost + 1, g);
      if (r === true) return true;
      path.pop(); tiles[i] = tiles[g]; tiles[g] = 0;
      if (r < min) min = r;
    }
    return min;
  };
  for (;;) {
    const r = search(tiles.indexOf(0), 0, -1);
    if (r === true) return path;
    if (r === Infinity) return null;
    bound = r;
  }
}

const slide = {
  id: 'slide-puzzle',
  deal(seed, opts = {}) {
    const n = Number(opts.board) === 4 ? 4 : 3;
    const pic = opts.look === 'picture';
    const rand = seeded(seed);
    for (let tries = 0; ; tries++) {
      const tiles = goal(n);
      // Scramble with real slides, so every board can be solved. Pictures: a gentle 10-20 slides,
      // never straight back, and at least 8 slides from done after all.
      const steps = pic ? 10 + rand.int(11) : n === 3 ? 120 : 400;
      let last = -1;
      for (let k = 0; k < steps; k++) {
        const g = tiles.indexOf(0);
        const near = nextTo(n, g).filter((i) => i !== last);
        slideLine(tiles, n, near[rand.int(near.length)]);
        last = g;
      }
      if (pic && tries < 20 && (solveSlide(tiles, n)?.length ?? 99) < 8) continue;
      if (tiles.every((t, k) => t === (k + 1) % (n * n))) slideLine(tiles, n, tiles.indexOf(0) - 1);
      return { kind: 'slide-puzzle', n, tiles, moves: 0, ...(pic ? { pic: true } : {}) };
    }
  },
  apply(p, mv) {
    if (mv.t !== 'slide') fail('Unknown move.');
    const i = Math.floor(Number(mv.i));
    if (!(i >= 0 && i < p.n * p.n)) fail('Tap a tile.');
    if (!slideLine(p.tiles, p.n, i)) fail('Tap a tile in the same row or column as the gap.');
    p.moves++;
  },
  redact(p) { return { kind: 'slide-puzzle', n: p.n, tiles: p.tiles, moves: p.moves, ...(p.pic ? { pic: true } : {}) }; },
  result(p) {
    const N = p.n * p.n;
    const got = p.tiles.filter((t, k) => t && t === k + 1).length;
    return { solved: got === N - 1, prog: got, of: N - 1, label: `${got} of ${N - 1} tiles in place` };
  },
  hint(p) {
    // The first slide of the shortest way home. A big scrambled 4×4 that the solver can't finish
    // in time falls back to a tile next to the gap that gets closer to home.
    const path = solveSlide(p.tiles, p.n);
    if (path?.length) return { t: 'slide', i: path[0], left: path.length };
    if (path) return null;
    const g = p.tiles.indexOf(0);
    let best = null, bestD = Infinity;
    for (const i of nextTo(p.n, g)) {
      const t = [...p.tiles]; t[g] = t[i]; t[i] = 0;
      const d = manhattan(t, p.n);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best == null ? null : { t: 'slide', i: best };
  },
  par: (o = {}) => (o.look === 'picture' ? 30 : (BOARDS[Number(o.board)] || BOARDS[3]).par),
};

return { BOARDS, solveSlide, slide };
})();

// ---- public/wheel-bank.js
const __m14 = (() => {

// Word Wheel letter sets: GENERATED by scripts/word-wheel/build-bank.mjs from the word lists in
// server/games/words (Wordnik, MIT; everyday words hand-written for House Rules). Don't edit by hand.
// Each entry: letters|board words (everyday, longest first)|bonus words.
const WHEEL_BANK = {"4":["aces|aces,case,ace,sea|aesc,eas,sac,sae,sec","acer|acre,care,race,ace,arc,are,car,ear|acer,era,rec","acst|acts,cast,cats,act,cat,sat|ats,sac,scat,tas","adds|adds,dads,add,dad,sad|ads,das","aegs|ages,sage,age,gas,sag,sea|ags,eas,gae,gaes,sae,seg","adis|aids,said,aid,sad|ads,ais,dais,das,dis,disa,ids,sadi,sai,sida","anst|ants,tans,ant,sat,tan|ans,ats,nas,nat,nats,san,sant,tas","aeps|apes,peas,ape,pea,sap,sea,spa|apse,asp,eas,pas,pase,pes,sae,spae","acrs|arcs,cars,arc,car|ars,ras,sac,sar,scar","aaer|area,are,ear,era|","amrs|arms,rams,arm,ram|ars,mar,mars,mas,ras,sam,sar,sma","amry|army,arm,may,ram,ray,yam|ary,mar,mary,rya,yar","arst|arts,rats,star,tars,art,rat,sat,tar|ars,ats,ras,sar,tas,tsar","amot|atom,moat,mat,oat|moa,mot,oma,tam,tao,tom","antu|aunt,tuna,ant,nut,tan|nat,tau,tuan,tun,uta","aesw|awes,awe,saw,sea,sew,was|eas,sae,wae,waes,wase","abgs|bags,bag,gas,sag|abs,ags,bas,gab,gabs,sab","abit|bait,bat,bit,tab|ait,ita,tabi,tai","abdl|bald,bad,dab,lab,lad|alb,bal,blad,dal","abdn|band,and,bad,ban,dab,nab|dan,dna","abns|bans,nabs,ban,nab|abs,ans,bas,nas,sab,san,snab","aber|bare,bear,are,bar,ear,era|arb,brae,reb","abnr|barn,ban,bar,nab,ran|arb,bran,rna","abht|bath,bat,hat,tab|bah,baht,bhat","abst|bats,tabs,bat,sat,tab|abs,ats,bas,bast,sab,tas","abde|bead,bad,bed,dab|abed,bade,dae,deb","abet|beat,ate,bat,bet,eat,tab,tea|abet,bate,beta,eta,tae","bden|bend,bed,den,end|ben,deb,neb,ned","best|best,bets,bet,set|bes,est,tes","bdir|bird,bid,rib,rid|dib,drib","beit|bite,bet,bit,tie|","bist|bits,bit,its,sit|bis,bist,sib,tis","blow|blow,bowl,bow,low,owl|lob","abor|boar,bar,oar,orb,rob|abo,arb,boa,bor,bora,bro,oba,ora","abot|boat,bat,oat,tab|abo,boa,bot,bota,oba,tao","beor|bore,robe,orb,ore,rob|bor,bro,obe,reb,reo,roe","bnor|born,nor,orb,rob|bon,bor,bro,nob","bosw|bows,bow,sob,sow|bos,obs,swob,wos","bosy|boys,boy,sob,soy|bos,bys,obs,oys,sybo,yob,yobs","abgr|brag,grab,bag,bar,rag|arb,gab,gar,garb","borw|brow,bow,orb,rob,row|bor,bowr,bro","bdsu|buds,dubs,bud,bus,dub,sub|sud,uds","bgsu|bugs,bug,bus,sub|gub,gubs,gus,sug,ugs","bnsu|buns,bun,bus,sub,sun|nub,nubs,nus,snub,uns","bnru|burn,bun,rub,run,urn|bru,bur,nub,nur,urb","bruy|bury,ruby,buy,rub|bru,bur,ryu,urb","bhsu|bush,hubs,bus,hub,sub|","bsuy|busy,buys,bus,buy,sub|bys,yus","acep|cape,pace,ace,ape,cap,pea|cep,pac,pec","acps|caps,cap,sap,spa|asp,pac,pacs,pas,sac","acrt|cart,act,arc,art,car,cat,rat,tar|","acht|chat,act,cat,hat|ach,cha,tach","aclp|clap,cap,lap,pal|alp,cal,calp,lac,pac","acot|coat,act,cat,cot,oat|atoc,oca,octa,taco,tao,toc","abcr|crab,arc,bar,cab,car|arb,bac,carb","bcsu|cubs,bus,cub,sub|","abds|dabs,bad,dab,sad|abs,ads,bads,bas,das,sab","adms|dams,dam,mad,sad|ads,das,mads,mas,sam,sma","ader|dare,dear,read,are,ear,era,red|ard,ared,dae,eard,rad,rade","adrt|dart,art,rat,tar|ard,drat,rad,tad,trad","adhs|dash,ash,had,has,sad|ads,ahs,dah,dahs,das,hads,sha,shad","adet|date,ate,eat,tea|dae,eta,tad,tae,taed,tead,ted","adsy|days,day,sad,say|ads,ays,das,yad,yads,yas","adel|deal,lead,lad,led|ale,dae,dal,dale,del,eld,lade,lea","dens|dens,ends,send,den,end|eds,ens,ned,neds,sed,sen,sned","desw|dews,weds,dew,sew,wed|eds,sed","adil|dial,laid,aid,lad,lid|ail,dal,dali","deno|done,node,den,end,nod,one|doe,doen,don,eon,ned,ode","dnow|down,nod,now,own,won|don,dow","derw|drew,dew,red,wed|rew","dipr|drip,dip,rid,rip|pir","dopr|drop,pod,pro,rod|dop,dor,dorp,ord,prod","desu|dues,used,due,use|deus,eds,sed,sud,sue,sued,uds","denu|dune,den,due,end|dun,ned,unde","aenr|earn,near,are,ear,era,ran|ane,ean,ern,nae,nare,rean,ren,rna","aers|ears,eras,are,ear,era,sea|ares,ars,eas,ers,ras,rase,res,sae,sar,sear,ser,sera","aest|east,eats,seat,teas,ate,eat,sat,sea|ates,ats,eas,est,eta,etas,sae,sate,set,seta,tae,taes,tas,tase,tea,tes","aesy|easy,say,sea,yes|aye,ayes,ays,eas,eyas,sae,sey,sye,yae,yas,yea,yeas","eesw|ewes,ewe,see,sew|eew,ese,swee,wee,wees","eesy|eyes,eye,see,yes|ese,sey,sye","acft|fact,act,cat,fat|aft,caf","afir|fair,air,far,fir|arf,fiar,fra,rai,ria,rif","afmr|farm,arm,far,ram|arf,fra,mar","afst|fast,fats,fat,sat|aft,ats,fas,saft,tas","aeft|fate,ate,eat,fat,tea|aft,eft,eta,fae,feat,fet,feta,tae,tef","aefr|fear,are,ear,era,far|arf,erf,fae,fare,fer,fra,frae,ref","eflt|felt,left,elf,let|eft,elt,fet,tef,tel","efil|file,life,elf,lie|fie,fil,lei,lief","fist|fist,fits,fit,its,sit|ifs,sif,sift,tis","defl|fled,elf,fed,led|def,del,delf,eld","filt|flit,lift,fit,lit|fil,til","flow|flow,wolf,low,owl|fowl,wof","fort|fort,for,oft,rot|fro,orf,ort,tor","foru|four,for,fur,our|fou,fro,orf,ufo","agps|gaps,gap,gas,sag,sap,spa|ags,asp,gasp,pas,spag","aegt|gate,age,ate,eat,get,tag,tea|eta,gae,gat,geat,geta,tae,teg","aegr|gear,rage,age,are,ear,era,rag|ager,areg,erg,gae,gar,gare,ger,reg","egls|gels,legs,gel,leg|els,les,seg,sel","glow|glow,log,low,owl|gowl,wog","aglo|goal,ago,lag,log|gal,gaol,goa","agot|goat,ago,oat,tag|gat,goa,got,tao,tog,toga","dglo|gold,dog,log,old|dol,god,lod","gnow|gown,now,own,won|gnow,gon,nog,wog","dgir|grid,dig,rid,rig|gid,gird","gipr|grip,pig,rig,rip|gip,pir,prig","gmsu|gums,mugs,gum,mug,sum|gus,mus,smug,sug,ugs,ums","gstu|guts,tugs,gut,tug|gus,gust,sug,ugs,uts","ahms|hams,ash,ham,has|ahs,mas,mash,sam,sha,sham,sma","ahmr|harm,arm,ham,ram|mar,rah","ahst|hats,ash,has,hat,sat|ahs,ats,hast,sha,shat,tas,tash","ahsy|hays,ash,has,hay,say,shy|ahs,ashy,ays,sha,shay,yah,yahs,yas","aehr|hear,are,ear,era,her|hae,hare,rah,reh,rhea","aeht|heat,ate,eat,hat,tea,the|eath,eta,eth,hae,haet,het,tae,thae","hint|hint,thin,hit,tin|hin,nit,nth","hips|hips,ship,hip,his,sip|ish,phi,phis,pis,pish,psi","hist|hits,this,his,hit,its,sit|hist,ish,sith,tis","ehsu|hues,hue,she,use|ehs,hes,sue","ikns|inks,sink,skin,ink,kin,ski|ins,kins,kis,nis,sik,sin","inot|into,ion,not,tin,ton|nit,oint","eimt|item,time,met,tie|emit,mite","ajsw|jaws,jaw,saw,was|","ejst|jest,jets,jet,set|est,tes","eksy|keys,key,sky,yes|esky,kye,kyes,sey,sye,syke,yesk","dikn|kind,ink,kid,kin|din,dink,nid","ikst|kits,its,kit,sit,ski|kis,kist,sik,skit,tik,tis,tsk","iknt|knit,ink,kin,kit,tin|nit,tik,tink","know|know,now,own,wok,won|kon,kow,wonk","adly|lady,day,lad,lay|dal,yad,yald","agls|lags,gas,lag,sag|ags,als,gal,gals,las,sal,slag","almp|lamp,palm,lap,map,pal|alp,amp,lam,mal,pam","alps|laps,pals,lap,pal,sap,spa|alp,alps,als,asp,las,pas,sal,salp,slap","aelt|late,tale,ate,eat,let,tea|ale,alt,elt,eta,lat,lea,leat,tae,tael,teal,tel,tela","alsw|laws,law,saw,was|als,awl,awls,las,sal,slaw","alsy|lays,lay,say,sly|als,ays,las,sal,slay,yas","aelp|leap,pale,ape,lap,pal,pea|ale,alp,lea,lep,peal,pel,pela,plea","deln|lend,den,end,led|del,eld,ned","ilps|lips,slip,lip,sip|lis,lisp,pis,psi","ilst|list,its,lit,sit|lis,lits,silt,slit,til,tils,tis","lost|lost,lots,slot,lot|los,sol,sot","losw|lows,owls,slow,low,owl,sow|los,sol,sowl,wos","amny|many,any,man,may,yam|mna,myna,nam,nay","amps|maps,map,sap,spa|amp,amps,asp,mas,pam,pams,pas,sam,samp,sma,spam","aemr|mare,are,arm,ear,era,ram|ame,erm,mae,mar,ream,rem","amst|mast,mats,mat,sat|ats,mas,sam,sma,tam,tams,tas","aemt|mate,meat,tame,team,ate,eat,mat,met|ame,eta,mae,meta,tae,tam,tea","ahmt|math,ham,hat,mat|tam","aemn|mean,name,man,men|ame,amen,ane,ean,mae,mane,mna,nae,nam,nema","elmt|melt,elm,let,met|elt,mel,tel","agns|nags,sang,gas,nag,sag|ags,ans,gan,gans,nas,san,snag","anps|naps,pans,snap,span,nap,pan,sap,spa|ans,asp,nas,pas,san","aent|neat,ant,ate,eat,net,tan,tea,ten|ane,ante,ean,eta,etna,nae,nat,tae,tane","enst|nest,nets,sent,tens,net,set,ten|ens,est,sen,sten,tes","inps|nips,pins,spin,nip,pin,sip|ins,nis,pis,psi,sin,snip","dnos|nods,nod,sod,son|don,dons,dos,dso,nos,ods,ons,snod","enos|nose,ones,one,son|ens,eon,eons,noes,nos,oes,ons,ose,sen,sone","enot|note,tone,net,not,one,ten,toe,ton|eon","akos|oaks,soak,ask,oak|kas,koa,koas,kos,oka,okas,ska","ahot|oath,hat,hot,oat|hao,hoa,tao,tho","noot|onto,not,ton,too|noo,ono,oon,oont,oot,toon","bors|orbs,robs,orb,rob,sob|bor,bors,bos,bro,bros,obs,ors,sorb","eors|ores,rose,sore,ore|eros,ers,oes,ors,ose,reo,reos,res,roe,roes,ser","eosw|owes,woes,owe,sew,sow,woe|oes,ose,owse,wos","nosw|owns,snow,now,own,son,sow,won|nos,nows,ons,sown,wons,wos","adps|pads,pad,sad,sap,spa|ads,asp,dap,daps,das,pas","aegp|page,age,ape,gap,pea,peg|gae,gape,peag","adip|paid,aid,dip,pad|dap,padi,pia","ailp|pail,lap,lip,pal|ail,alp,lipa,pali,pia,pial,pila","ainp|pain,nap,nip,pan,pin|ain,ani,nipa,pia,pian,pina","aipr|pair,air,rap,rip|par,pia,pir,rai,ria","aenp|pane,ape,nap,pan,pea,pen|ane,ean,nae,nape,neap,nep,pean","aprt|part,trap,apt,art,pat,rap,rat,tap|par,prat,rapt,tar,tarp","apss|pass,saps,spas,sap,spa|asp,asps,pas","apst|past,pats,taps,apt,pat,sap,sat,spa|apts,asp,ats,pas,pst,spat,stap,tap,tas","ahpt|path,apt,hat,pat,tap|hap,pah,phat,pht","apsw|paws,swap,paw,sap,saw,spa,was|asp,pas,spaw,wap,waps,wasp","apsy|pays,yaps,pay,sap,say,spa,spy,yap|asp,ays,pas,pya,pyas,spay,yas","aepr|pear,ape,are,ear,era,pea,rap|aper,par,pare,per,pre,reap,rep","epst|pest,pets,step,pet,set|est,pes,pst,sept,spet,tes","eipr|pier,ripe,pie,rip|ire,per,peri,pir,pre,rei,rep","eilp|pile,lie,lip,pie|lei,lep,lipe,pel,plie","einp|pine,nip,pen,pie,pin|nep,nie,pein,peni","iknp|pink,ink,kin,nip,pin|kip","ipst|pits,tips,its,pit,sip,sit,tip|pis,psi,pst,spit,tis","alnp|plan,lap,nap,pal,pan|alp","alpy|play,lap,lay,pal,pay,ply,yap|alp,paly,pya","lopt|plot,lot,opt,pot,top|lop,pol,polt","eopt|poet,opt,pet,pot,toe,top|ope,pote,tope","oprt|port,opt,pot,pro,rot,top|ort,tor,trop","opst|post,pots,spot,stop,tops,opt,pot,top|ops,opts,pos,pst,sop,sot","apry|pray,pay,pry,rap,ray,yap|ary,par,pya,rya,yar","bpsu|pubs,bus,pub,sub|pus,sup,ups","afrt|raft,art,far,fat,rat,tar|aft,arf,fart,fra,frat","agrs|rags,gas,rag,sag|ags,ars,gar,gars,ras,sar","adir|raid,aid,air,rid|ard,arid,dari,rad,rai,ria,riad","aekr|rake,are,ear,era|ake,ark,erk,kae,kea,reak","ampr|ramp,arm,map,ram,rap|amp,mar,pam,par,pram","agnr|rang,nag,rag,ran|gan,gar,gnar,gran,rna","aprs|raps,rap,sap,spa|ars,asp,par,pars,pas,ras,rasp,sar,spar","aerr|rare,rear,are,ear,era|err","aert|rate,tear,are,art,ate,ear,eat,era|aret,eta,rat,ret,tae,tar,tare,tea","aelr|real,are,ear,era|ale,arle,earl,laer,lar,lare,lea,lear,rale","iprs|rips,rip,sip,sir|pir,pirs,pis,psi,risp,sri","deor|rode,ore,red,rod|dero,doe,doer,dor,dore,ode,ord,redo,reo,roe,roed","brsu|rubs,bus,rub,sub|bru,brus,bur,burs,urb,urbs","nrsu|runs,urns,run,sun,urn|nur,nurs,nus,uns","hosw|show,how,sow,who|hos,hows,ohs,sho,soh,wos","eist|site,ties,its,set,sit,tie|est,sei,stie,tes,tis","asty|stay,sat,say,sty|ats,ays,tas,tay,tays,yas","estw|stew,west,set,sew,wet|est,ewt,ewts,tes,tew,tews,wets","irst|stir,its,sir,sit|rit,rits,sri,tis","agst|tags,gas,sag,sat,tag|ags,ats,gast,gat,gats,stag,tas","aekt|take,ate,eat,tea|ake,eta,kae,kat,kea,ket,keta,tae,tak,teak","aept|tape,ape,apt,ate,eat,pat,pea,pet|eta,pate,peat,tae,tap,tea,tepa","dent|tend,den,end,net,ten|dent,ned,ted","ahnt|than,ant,hat,tan|han,hant,nah,nat,nth,tanh","ehnt|then,hen,net,ten,the|eth,hent,het,nth","ehty|they,hey,the,yet|eth,het,hye,hyte,thy,tye,yeh","eilt|tile,let,lie,lit,tie|elt,lei,lite,teil,tel,til","inst|tins,its,sit,tin|ins,nis,nit,nits,sin,snit,tis","dlot|told,dot,lot,old|dol,dolt,lod,tod","nost|tons,not,son,ton|nos,ons,onst,snot,sot","nort|torn,nor,not,rot,ton|ort,ront,tor,tron","ortu|tour,our,out,rot,rut|ort,rout,tor,trou","notw|town,not,now,own,ton,tow,two,won|nowt,owt,wont,wot","ostw|tows,twos,sow,tow,two|owt,owts,sot,stow,swot,wos,wost,wot,wots","osty|toys,soy,sty,toy|oys,sot","arty|tray,art,rat,ray,tar,try|arty,ary,rya,tay,yar","iprt|trip,pit,rip,tip|pir,ript,rit","betu|tube,bet,but,tub|bute,ute","bstu|tubs,bus,but,sub,tub|bust,buts,stub,uts","entu|tune,net,nut,ten|tun,ute","nrtu|turn,nut,run,rut,urn|nur,runt,tun","intw|twin,tin,win,wit|nit","astv|vast,vats,sat,vat|ats,sav,tas,tav,tavs,vas","estv|vest,vets,set,vet|est,sev,tes","adew|wade,awe,dew,wed|awed,dae,daw,deaw,wad,wae","agsw|wags,gas,sag,saw,wag,was|ags,gaw,gaws,swag","amrw|warm,arm,ram,raw,war|mar,maw,mawr","anrw|warn,ran,raw,war|awn,naw,rawn,rna,wan","arsw|wars,raw,saw,war,was|ars,ras,raws,sar","ahsw|wash,ash,has,saw,was|ahs,haw,haws,sha,shaw,shwa,wah,wha","aswy|ways,saw,say,was,way|ays,sway,swy,yas,yaw,yaws","aerw|wear,are,awe,ear,era,raw,war|arew,rew,wae,ware","entw|went,net,new,ten,wet|ewt,newt,tew,wen","iknw|wink,ink,kin,win|","istw|wits,its,sit,wit|tis,wis,wist","ekow|woke,owe,woe,wok|ewk,kow,oke","loow|wool,low,owl,woo|loo","eorw|wore,ore,owe,row,woe|ower,owre,reo,rew,roe,wero","aprw|wrap,paw,rap,raw,war|par,wap,warp","aksy|yaks,ask,say,sky,yak|ays,kas,kay,kays,ska,yas","amsy|yams,may,say,yam|ays,mas,mays,sam,sma,yas","adry|yard,day,dry,ray|adry,ard,ary,dray,rad,rya,yad,yar","anry|yarn,any,ran,ray|ary,nary,nay,rna,rya,yar","aery|year,are,ear,era,ray|aery,ary,aye,ayre,eyra,rya,rye,yae,yar,yare,yea,yer","apsz|zaps,sap,spa,zap|asp,pas,saz,zas"],"5":["abotu|about,boat,bat,but,oat,out,tab,tub|abo,abut,auto,boa,bot,bota,bout,buat,oba,outa,tabu,tao,tau,tuba,uta","acehs|aches,chase,ache,case,cash,each,ace,ash,has,sea,she|aces,ach,aesc,ahs,cha,chas,che,eas,ech,ehs,hae,haes,hes,sac,sae,sec,sech,sha,shea","acers|acres,cares,races,scare,acre,care,case,race,ace,arc,are,car|acer,acers,aces,aesc,arcs,ares,ars,cars,carse,ear,ears,eas,era,eras,ers,escar,ras,rase,rec,recs,res,sac,sacre,sae,sar,scar,sea,sear,sec,ser,sera,serac","aefrt|after,fate,fear,raft,rate,tear,are,art,ate,ear,eat,era|aft,aret,arf,eft,erf,eta,fae,far,fare,fart,fat,feat,fer,fet,feta,fra,frae,frat,frate,fret,rat,ref,reft,ret,tae,tar,tare,tea,tef,terf,tref,trefa","aeegr|agree,eager,gear,rage,age,are,ear,era,rag|agee,ager,areg,eagre,eger,egre,ere,erg,gae,gar,gare,gee,ger,gere,gree,ragee,ree,reg","aelrt|alert,later,late,rate,real,tale,tear,are,art,ate,ear,eat|ale,alt,alter,aret,arle,artel,earl,elt,era,eta,laer,lar,lare,lat,lea,lear,leat,let,rale,rat,ratel,ret,tae,tael,taler,tar,tare,tea,teal,tel,tela","aeilv|alive,evil,live,lie,via|ail,ale,ave,avel,ilea,lav,lave,lea,lei,lev,leva,vae,vail,vale,vali,veal,veil,vela,viae,vial,vie,vile,vlei","allow|allow,wall,all,law,low,owl|alow,awl,awol,lol,olla","aelno|alone,lane,lean,loan,one|aeon,ale,aloe,ane,anole,ean,elan,enol,eoan,eon,lea,leno,lone,nae,neal,noel,nole,ole,olea","aglno|along,goal,loan,long,ago,lag,log,nag|agon,anglo,gal,gan,gaol,goa,gon,lang,logan,longa,nog","agmno|among,mango,ago,man,nag|agon,gam,gan,goa,gon,mag,mang,mano,mna,moa,moan,mog,mon,mona,mong,nam,nog,nom,noma,ogam,oma","aegln|angel,lane,lean,age,gel,lag,leg,nag|agen,ale,ane,angle,ean,egal,elan,eng,gae,gaen,gal,gale,gan,gane,geal,gean,gen,gena,genal,glean,glen,lang,lea,leng,nae,neal,neg","aegnr|anger,range,earn,gear,near,rage,rang,age,are,ear,era,nag|agen,ager,ane,areg,ean,eng,erg,ern,gae,gaen,gan,gane,gar,gare,gean,gen,gena,ger,gnar,gran,gren,nae,nare,neg,rag,ran,rean,reg,regna,ren,renga,rna","agnry|angry,gray,rang,yarn,any,nag,rag,ran,ray|ary,gan,gar,gay,gnar,gran,nary,nay,rangy,rna,rya,yag,yang,yar","aekln|ankle,lake,lane,leak,lean,elk|ake,ale,ane,ean,elan,kae,kale,kan,kane,kea,ken,lank,lea,lek,nae,neal,nek","aelpp|apple,leap,pale,ape,lap,pal,pea|ale,alp,app,appel,lea,lep,palp,pap,pape,peal,pel,pela,pep,pepla,plap,plea","anopr|apron,nap,nor,oar,pan,pro,ran,rap|apo,opa,ora,par,poa,prao,proa,rna,roan","aaers|areas,area,are,ear,era,sea|aas,ares,ars,asar,asea,ears,eas,eras,ers,ras,rase,res,sae,sar,sear,ser,sera","aorrw|arrow,roar,oar,raw,row,war|arow,ora,orra","aehss|ashes,ash,has,sea,she|ahs,eas,ehs,ess,hae,haes,hass,hes,sae,sash,seas,sesh,sha,shea,sheas,shes","adeis|aside,ideas,idea,said,side,aid,sad,sea|ads,aide,aides,aids,ais,dae,daes,dais,das,dei,desi,dis,disa,eas,eds,ide,ides,ids,sade,sadi,sae,sai,sed,sei,sida","amost|atoms,moats,atom,mast,moat,most,mat,oat,sat|ats,mas,mats,moa,moas,mos,mot,mots,oast,oats,oma,omas,oms,sam,sma,som,soma,sot,stoa,stoma,tam,tams,tao,taos,tas,tom,toms,tosa","anstu|aunts,tunas,aunt,tuna,ant,nut,sat,sun,tan|ans,ants,astun,ats,nas,nat,nats,nus,nuts,san,sant,sau,saunt,saut,stun,tans,tas,tau,taus,tuan,tuans,tun,tuns,uns,uta,utas,uts","abdeg|badge,aged,bead,age,bad,bag,bed,beg,dab|abed,bade,begad,dae,dag,deb,debag,deg,egad,gab,gad,gade,gae,gaed,ged","abist|baits,bait,bat,bit,its,sat,sit,tab|abs,absit,ais,ait,aits,ats,bas,bast,bats,bias,bis,bist,bits,isba,ita,itas,sab,sai,sati,sib,tabi,tabis,tabs,tai,tais,tas,tis","abekr|baker,brake,break,bake,bare,bark,beak,bear,rake,are,bar,ear|ake,arb,ark,berk,brae,brak,era,erk,kab,kae,kbar,kea,keb,kebar,kerb,krab,reak,reb","abeks|bakes,beaks,bake,base,beak,sake,ask,sea|abs,ake,akes,bas,bask,bes,eas,kab,kabs,kae,kaes,kas,kea,keas,keb,kebs,sab,sabe,sae,ska","abdns|bands,band,sand,and,bad,ban,dab,nab,sad|abs,ads,ands,ans,bads,bans,bas,dabs,dan,dans,das,dna,nabs,nas,sab,san,snab","abkns|banks,bank,sank,ask,ban,nab|abs,ans,bans,bas,bask,kab,kabs,kan,kans,kas,nabk,nabks,nabs,nas,sab,san,ska,snab","abnrs|barns,barn,ban,bar,nab,ran|abs,ans,arb,arbs,ars,bans,bars,bas,bran,brans,nabs,nas,ras,rna,sab,san,sar,snab,snar","abhst|baths,bath,ash,bat,has,hat,sat,tab|abs,ahs,ats,bah,baht,bahts,bas,bash,bast,bats,bhat,hast,hats,sab,sha,shat,tabs,tas,tash","abceh|beach,ache,each,ace,cab|ach,bac,bach,bah,cha,che,ech,hae","abdes|beads,base,bead,bad,bed,dab,sad,sea|abed,abs,ads,bade,bads,bas,based,beds,bes,dabs,dae,daes,das,deb,debs,eas,eds,sab,sabe,sabed,sade,sae,sed","abems|beams,base,beam,same,seam,sea|abs,ame,bam,bams,bas,bema,bemas,bes,eas,ems,mabe,mabes,mae,maes,mas,mase,mes,mesa,sab,sabe,sae,sam,sma","abens|beans,base,bean,ban,nab,sea|abs,ane,anes,ans,bane,banes,bans,bas,ben,bens,bes,ean,eans,eas,ens,nabe,nabes,nabs,nae,naes,nas,neb,nebs,sab,sabe,sae,san,sane,sean,sen,sena,snab,sneb","abder|beard,bread,bare,bead,bear,dare,dear,read,are,bad,bar,bed|abed,arb,ard,ardeb,ared,bade,bard,barde,bared,brad,brae,bred,dab,dae,darb,deb,debar,drab,ear,eard,era,rad,rade,reb,red","abers|bears,bare,base,bear,are,bar,ear,era,sea|abs,arb,arbs,ares,ars,bares,bars,bas,baser,bes,brae,braes,ears,eas,eras,ers,ras,rase,reb,rebs,res,sab,sabe,saber,sabre,sae,sar,sear,ser,sera","abest|beast,beats,base,beat,best,east,seat,ate,bat,bet,eat,sat|abet,abets,abs,ates,ats,bas,bast,baste,bate,bates,bats,bes,beta,betas,bets,eas,eats,esbat,est,eta,etas,sab,sabe,sae,sate,sea,set,seta,tab,tabes,tabs,tae,taes,tas,tase,tea,teas,tes","beefs|beefs,beef,bee,fee,see|bees,bes,efs,ese,feeb,feebs,fees,fes","beest|beets,beet,best,bee,bet,see,set|bees,bes,beset,bete,betes,bets,ese,est,stee,tee,tees,tes","belst|belts,belt,best,bet,let,set|bel,bels,bes,bets,blest,blet,blets,els,elt,elts,est,les,lest,lets,sel,sleb,tel,tels,tes","bdens|bends,bend,send,bed,den,end|beds,ben,bens,bes,deb,debs,dens,eds,ends,ens,neb,nebs,ned,neds,sed,sen,sneb,sned","bdirs|birds,bird,bid,rib,rid,sir|bids,bis,bris,dib,dibs,dis,drib,dribs,ids,ribs,rids,sib,sri","beist|bites,best,bite,site,bet,bit,its,set,sit,tie|bes,besit,bets,bis,bise,bist,bits,est,sei,sib,stie,tes,ties,tis","abckl|black,back,lack,cab,lab|alb,bac,bal,balk,cal,calk,kab,lac","abdel|blade,able,bald,bead,deal,lead,bad,bed,dab,lab,lad,led|abed,abled,alb,albe,ale,bade,bael,bal,bale,baled,beal,bel,blad,blae,bled,dae,dal,dale,deb,del,eld,lade,lea","abelm|blame,able,beam,lamb,male,meal,elm,lab|alb,albe,ale,alme,amble,ame,bael,bal,bale,balm,bam,beal,bel,bema,blae,blam,lam,lame,lea,leam,mabe,mae,mal,mel,mela,melba","abkln|blank,bank,ban,lab,nab|alb,bal,balk,kab,kan,lank,nabk","ablst|blast,last,salt,slab,bat,lab,sat,tab|abs,alb,albs,als,alt,alts,ats,bal,bals,bas,bast,bats,blat,blats,labs,las,lat,lats,sab,sal,slat,tabs,tas","bdeln|blend,bend,lend,bed,den,end,led|bel,ben,bled,deb,del,eld,neb,ned","blosw|blows,bowls,blow,bowl,slow,bow,low,owl,sob,sow|bos,bows,lob,lobs,los,lows,obs,owls,slob,sol,sowl,swob,wos","belsu|blues,blue,bus,sub,use|bel,bels,bes,bulse,els,les,leu,lube,lubes,lues,sel,sleb,slub,slue,sue,ule,ules","blrsu|blurs,blur,bus,rub,sub|bru,brus,bur,burl,burls,burs,lur,lurs,rubs,slub,slur,slurb,urb,urbs","abdor|board,broad,boar,road,bad,bar,dab,oar,orb,rob,rod|abo,abord,ado,arb,ard,bard,boa,bod,bor,bora,bord,brad,bro,brod,darb,doab,dob,dobra,dor,dorb,drab,oba,oda,ora,orad,ord,rad","abors|boars,boar,bar,oar,orb,rob,sob|abo,abos,abs,arb,arbs,ars,bars,bas,boa,boas,bor,bora,boras,bors,bos,bro,bros,oars,oba,obas,obs,ora,orbs,ors,osar,ras,robs,sab,sar,soar,soba,sora,sorb","abost|boast,boats,boat,bat,oat,sat,sob,tab|abo,abos,abs,ats,bas,bast,basto,bats,boa,boas,bos,bot,bota,botas,bots,oast,oats,oba,obas,obs,sab,sabot,soba,sot,stoa,stob,tabs,tao,taos,tas,tosa","bilos|boils,boil,soil,oil,sob|bio,bios,bis,boi,bois,bos,ios,iso,lib,libs,lis,lob,lobi,lobs,los,obi,obis,obs,oils,ois,sib,silo,slob,sol,soli","blost|bolts,bolt,lost,slot,lot,sob|blot,blots,bos,bot,bots,lob,lobs,los,lots,obs,slob,sol,sot,stob","benos|bones,bone,nose,one,sob,son|ben,bens,bes,bon,bos,ebon,ebons,ens,eon,eons,neb,nebs,nob,nobs,noes,nos,obe,obes,obs,oes,ones,ons,ose,sen,sneb,snob,sone","bnosu|bonus,bun,bus,sob,son,sub,sun|bon,bos,bosun,boun,bouns,buns,nob,nobs,nos,nous,nub,nubs,nus,obs,ons,onus,ous,snob,snub,sou,uns","bdeor|bored,bore,robe,rode,bed,orb,ore,red,rob,rod|bod,bode,bor,bord,borde,bred,bro,brod,deb,dero,dob,dobe,doe,doer,dor,dorb,dore,obe,ode,orbed,ord,reb,redo,reo,robed,roe,roed","beors|bores,robes,bore,robe,rose,sore,orb,ore,rob,sob|bes,bor,bors,bos,bro,bros,brose,eros,ers,obe,obes,obs,oes,orbs,ores,ors,ose,reb,rebs,reo,reos,res,robs,roe,roes,ser,sober,sorb","abgrs|brags,grabs,brag,grab,bag,bar,gas,rag,sag|abs,ags,arb,arbs,ars,bags,bars,bas,gab,gabs,gar,garb,garbs,gars,rags,ras,sab,sar","abinr|brain,barn,rain,air,ban,bar,bin,nab,ran,rib|abri,abrin,ain,airn,ani,arb,bairn,bani,bran,brin,nabi,nib,rabi,rai,rani,ria,riba,rin,rna","aberv|brave,bare,bear,verb,are,bar,ear,era|arb,ave,aver,brae,rav,rave,reb,rev,vae,var,vare,vera","bdeir|bride,bird,ride,bed,bid,red,rib,rid|bide,bider,bier,bred,brei,brie,deb,dei,dib,dieb,dire,drib,ide,ire,ired,reb,rebid,rei","bginr|bring,grin,ring,big,bin,rib,rig|bing,brig,brin,gib,girn,ing,nib,rin","bmoor|broom,room,mob,orb,rob|boo,boom,boor,bor,borm,bro,bromo,broo,moo,moor,mor,obo,oom,oor,rom,roo","bnorw|brown,born,brow,bow,nor,now,orb,own,rob,row,won|bon,bor,bowr,bro,nob,worn","borsw|brows,brow,bow,orb,rob,row,sob,sow|bor,bors,bos,bowr,bowrs,bows,bro,bros,obs,orbs,ors,robs,rows,sorb,swob,wos","bhrsu|brush,bush,rush,bus,hub,rub,sub|bru,brus,buhr,buhrs,bur,burs,hubs,rhus,rubs,shrub,urb,urbs","bdilu|build,bid,bud,dub,lid|bluid,budi,dib,dui,lib,lud","biltu|built,bit,but,lit,tub|blit,lib,litu,til,tui","bmpsu|bumps,bump,bus,pub,sub,sum|bum,bums,mus,pubs,pus,sump,sup,ump,umps,ums,ups","bknsu|bunks,bunk,sunk,bun,bus,sub,sun|buns,busk,knub,knubs,nub,nubs,nus,snub,suk,uns","bnrsu|burns,burn,bun,bus,rub,run,sub,sun,urn|bru,brus,buns,bur,burs,nub,nubs,nur,nurs,nus,rubs,runs,snub,uns,urb,urbs,urns","brstu|burst,rust,bus,but,rub,rut,sub,tub|bru,brus,brust,brut,bruts,bur,burs,bust,buts,rubs,ruts,stub,tubs,urb,urbs,uts","abcin|cabin,ban,bin,cab,can,nab|ain,ani,bac,banc,bani,cain,nabi,nib","acefs|cafes,faces,cafe,case,face,safe,ace,sea|aces,aesc,caf,cafs,eas,efs,fae,fas,fes,sac,sae,sec","acegs|cages,cage,case,sage,ace,age,gas,sag,sea|aces,aesc,ages,ags,cag,cags,eas,gae,gaes,sac,sae,scag,sec,seg","aceks|cakes,cake,case,sake,ace,ask,sea|aces,aesc,ake,akes,cask,eas,kae,kaes,kas,kea,keas,sac,sack,sae,sec,ska","acelm|camel,calm,came,clam,lace,male,meal,ace,elm|acme,ale,alec,alme,ame,cal,cam,cel,clame,clem,lac,lam,lame,lea,leam,mac,mace,macle,mae,mal,mel,mela","acmps|camps,camp,cap,map,sap,spa|amp,amps,asp,cam,cams,caps,mac,macs,maps,mas,pac,pacs,pam,pams,pas,sac,sam,samp,scam,scamp,sma,spam","acdny|candy,and,any,can,day|cad,cany,cay,cyan,dan,dancy,dna,nay,yad","acens|canes,cane,case,scan,ace,can,sea|aces,acne,acnes,aesc,ance,ane,anes,ans,cans,cens,ean,eans,eas,ens,nae,naes,nas,sac,sae,san,sane,scena,sean,sec,sen,sena","aceno|canoe,ocean,cane,cone,once,ace,can,one|acne,aeon,ance,ane,con,ean,eco,eoan,eon,nae,oca","aceps|capes,paces,space,cape,case,pace,ace,ape,cap,pea,sap,sea|aces,aesc,apes,apse,asp,caps,cep,ceps,eas,pac,pacs,pas,pase,peas,pec,pecs,pes,sac,sae,scape,sec,spa,spae,spec","acdrs|cards,card,arc,car,sad|ads,arcs,ard,ards,ars,cad,cads,cars,das,drac,rad,rads,ras,sac,sar,sard,scad,scar","acrry|carry,arc,car,cry,ray|ary,carr,cay,cray,racy,rya,yar,yarr","acrst|carts,cart,cast,star,act,arc,art,car,cat,rat,sat,tar|acts,arcs,ars,arts,ats,cars,cats,ras,rats,sac,sar,scar,scart,scat,scrat,tars,tas,tsar","acsst|casts,cast,act,cat,sat|acts,ats,cats,sac,sacs,scat,scats,tas,tass","accht|catch,chat,act,cat,hat|ach,cha,tach","acesu|cause,sauce,case,ace,cue,sea,use|aces,aesc,aue,cues,eas,eau,eaus,ecu,ecus,sac,sae,sau,sec,sue","acesv|caves,case,cave,save,vase,ace,sea|aces,aesc,ave,aves,eas,sac,sae,sav,sec,sev,vac,vacs,vae,vaes,vas","achir|chair,arch,hair,rich,air,arc,car|ach,ahi,archi,cha,chai,char,chi,chia,cria,hic,ich,rach,rah,rai,ria","achmr|charm,march,arch,harm,arc,arm,car,ham,ram|ach,cam,cha,cham,char,cram,mac,mach,mar,marc,rach,rah","achrt|chart,arch,cart,chat,act,arc,art,car,cat,hat,rat,tar|ach,cha,char,hart,rach,rah,ratch,rath,tach,tahr,thar","achst|chats,cash,cast,chat,act,ash,cat,has,hat,sat|ach,acts,ahs,ats,cats,cha,chas,hast,hats,sac,scat,scath,sha,shat,tach,tachs,tas,tash","acehp|cheap,peach,ache,cape,each,heap,pace,ace,ape,cap,pea|ach,caph,cep,cha,chap,chape,che,ech,epha,hae,hap,hep,pac,pah,pec,pech,peh","chips|chips,chip,ship,hip,his,sip|chi,chis,cis,hic,hips,ich,ichs,ish,phi,phis,pic,pics,pis,pish,psi,sic,sich","cehos|chose,echo,hose,shoe,she|che,cos,cose,cosh,ech,echos,eco,ecos,ehs,hes,hoc,hoe,hoes,hos,och,oche,oches,oes,ohs,ose,sec,sech,seco,sho,soc,soh","cdeir|cider,dice,rice,ride,ice,red,rid|cedi,cid,cire,cred,cried,dei,dicer,dire,eric,iced,icer,ide,ire,ired,rec,rei,riced","acilm|claim,calm,clam,mail,aim|ail,ami,cal,cam,cami,lac,laic,lam,lima,mac,mal,mali,malic,mic,mica,mil","aclps|claps,clap,cap,lap,pal,sap,spa|alp,alps,als,asp,cal,calp,calps,cals,caps,clasp,lac,lacs,laps,las,pac,pacs,pals,pas,sac,sal,salp,scalp,slap","aclsw|claws,claw,law,saw,was|als,awl,awls,cal,cals,caw,caws,lac,lacs,las,laws,sac,sal,scaw,slaw","aclsy|clays,clay,lay,say,sly|acyl,acyls,als,ays,cal,cals,cay,cays,cly,lac,lacs,lacy,las,lays,sac,sal,scaly,slay,yas","aceln|clean,cane,lace,lane,lean,ace,can|acne,ale,alec,ance,ancle,ane,cal,cel,clan,ean,elan,lac,lance,lea,nae,neal","acelr|clear,acre,care,lace,race,real,ace,arc,are,car,ear,era|acer,ale,alec,arle,cal,carl,carle,cel,earl,lac,lacer,laer,lar,lare,lea,lear,rale,rec","cilps|clips,clip,slip,lip,sip|cis,lips,lis,lisp,pic,pics,pis,psi,sic","celos|close,coles,cole,lose,sole|cel,cels,col,cols,cos,cose,eco,ecos,els,les,los,oes,ole,oles,ose,sec,seco,sel,sloe,soc,socle,sol","chlot|cloth,colt,cot,hot,lot|clot,col,coth,hoc,holt,loch,loth,och,tho,toc","cdlou|cloud,could,cold,loud,cod,old|clod,clou,col,cud,doc,dol,douc,duo,lod,lou,lud,ludo,oud,ould,udo","clnow|clown,cow,low,now,owl,own,won|clon,clow,col,con,cowl,lown,nowl","bclsu|clubs,club,bus,cub,sub|cubs,scul,slub","acost|coast,coats,cast,coat,cost,act,cat,cot,oat,sat|acts,ascot,atoc,atocs,ats,cats,cos,cosa,costa,cots,oast,oats,oca,ocas,octa,octas,sac,scat,scot,soc,soca,sot,stoa,taco,tacos,tao,taos,tas,toc,tocs,tosa","cdeos|codes,code,does,dose,cod,sod|cods,coed,coeds,cos,cose,deco,decos,doc,docs,doe,dos,dso,eco,ecod,ecos,eds,ode,odes,ods,oes,ose,sec,seco,sed,soc","clost|colts,colt,cost,lost,slot,cot,lot|clot,clots,col,cols,cos,cots,los,lots,scot,soc,sol,sot,toc,tocs","bcmos|combs,comb,cob,mob,sob|bos,cobs,com,coms,cos,mobs,moc,mocs,mos,obs,oms,soc,som","cemot|comet,come,cot,met,toe|com,comte,cote,eco,emo,moc,moe,mot,mote,tec,toc,tom,tome","cenos|cones,cone,nose,once,one,son|cens,con,cons,cos,cose,eco,ecos,ens,eon,eons,noes,nos,oes,onces,ones,ons,ose,scone,sec,seco,sen,soc,sone","aclor|coral,coal,arc,car,oar|acro,alco,arco,cal,calo,carl,carol,claro,col,cola,cor,lac,lar,loca,lor,oca,ora,oral,orc,orca,roc","cdors|cords,cord,cod,rod,sod|cods,cor,cors,cos,doc,docs,dor,dors,dos,dso,ods,orc,orcs,ord,ords,ors,roc,rocs,rods,scrod,soc,sord","ceors|cores,score,core,rose,sore,ore|cero,ceros,cor,cors,corse,cos,cose,eco,ecos,eros,ers,oes,orc,orcs,ores,ors,ose,rec,recs,reo,reos,res,roc,rocs,roe,roes,sec,seco,ser,soc","cnotu|count,cot,cut,not,nut,out,ton|con,nout,toc,toun,tun,unco,unto","abcrs|crabs,crab,arc,bar,cab,car|abs,arb,arbs,arcs,ars,bac,bacs,bars,bas,cabs,carb,carbs,cars,ras,sab,sac,sar,scab,scar,scrab","acenr|crane,acre,cane,care,earn,near,race,ace,arc,are,can,car|acer,acne,ance,ane,caner,carn,cran,crena,ean,ear,era,ern,nacre,nae,narc,nare,ran,rance,rean,rec,ren,rna","achrs|crash,arch,cash,rash,arc,ash,car,has|ach,ahs,arcs,ars,cars,cha,char,chars,chas,rach,rah,rahs,ras,sac,sar,scar,sha","aclrw|crawl,claw,arc,car,law,raw,war|awl,cal,carl,caw,craw,lac,lar","acryz|crazy,arc,car,cry,ray|ary,cay,caz,cray,czar,racy,rya,yar","acemr|cream,acre,came,care,mare,race,ace,arc,are,arm,car,ear|acer,acme,ame,cam,cram,crame,crem,era,erm,mac,mace,macer,mae,mar,marc,merc,ram,ream,rec,rem","cdorw|crowd,cord,crow,word,cod,cow,rod,row|cor,doc,dor,dow,drow,orc,ord,roc","cnorw|crown,corn,crow,cow,nor,now,own,row,won|con,cor,orc,roc,worn","corsw|crows,crow,cow,row,sow|cor,cors,cos,cows,orc,orcs,ors,roc,rocs,rows,scow,scrow,soc,wos","bcesu|cubes,cube,bus,cub,cue,sub,use|bes,cubs,cues,ecu,ecus,sec,sue","cersu|cures,cure,sure,user,cue,use|cru,crue,crues,crus,cruse,cues,cur,curs,curse,ecru,ecrus,ecu,ecus,ers,rec,recs,res,ruc,rucs,rue,rues,ruse,scur,sec,ser,sucre,sue,suer,ure,ures","adily|daily,dial,lady,laid,aid,day,lad,lay,lid|ail,dal,dali,diya,idly,idyl,yad,yald,yid","adiry|dairy,diary,raid,yard,aid,air,day,dry,ray,rid|adry,airy,ard,arid,ary,dari,diya,dray,rad,rai,ria,riad,rya,yad,yaird,yar,yid,yird","adisy|daisy,said,aid,day,sad,say|ads,aids,ais,ays,dais,das,days,dis,disa,diya,ids,sadi,sai,sayid,sida,yad,yads,yas,yid,yids","acden|dance,cane,ace,and,can,den,end|aced,acne,acned,ance,ane,cad,cade,caned,dace,dae,dan,dean,decan,dna,ean,ecad,nae,ned","adder|dared,dare,dear,read,add,are,dad,ear,era,red|adder,ard,ared,dae,drad,dread,eard,rad,rade,readd,redd","aders|dares,dears,reads,dare,dear,read,are,ear,era,red,sad,sea|ads,ard,ards,ared,ares,ars,arsed,dae,daes,das,eard,eards,ears,eas,eds,eras,ers,rad,rade,rads,ras,rase,rased,reds,res,sade,sae,sar,sard,sear,sed,ser,sera","adrst|darts,dart,star,art,rat,sad,sat,tar|ads,ard,ards,ars,arts,ats,das,drat,drats,rad,rads,ras,rats,sar,sard,tad,tads,tars,tas,trad,trads,tsar","adest|dates,date,east,seat,ate,eat,sad,sat,sea,set,tea|ads,ates,ats,dae,daes,das,eas,eats,eds,est,eta,etas,sade,sae,sate,sated,sed,seta,stade,stead,sted,tad,tads,tae,taed,taes,tas,tase,tased,tead,teads,teas,ted,teds,tes,tsade","adnsw|dawns,wands,dawn,sand,swan,wand,and,sad,saw,was|ads,ands,ans,awn,awns,dan,dans,das,daw,daws,dna,nas,naw,san,sawn,snaw,swad,wad,wads,wan,wans","adels|deals,leads,deal,lead,sale,seal,sled,lad,led,sad,sea|ads,ale,ales,als,dae,daes,dal,dale,dales,dals,das,del,dels,eas,eds,eld,elds,els,lade,lades,lads,las,lase,lased,lea,leas,les,sade,sae,sal,sed,sel,seld,slade,slae","deers|deers,deer,seed,red,see|dee,dees,dere,deres,dree,drees,eds,ere,ered,eres,ers,ese,rede,redes,reds,ree,reed,reeds,rees,res,sed,seder,seer,ser,sere,sered","deens|dense,needs,need,seed,seen,send,den,end,see|dee,deen,deens,dees,dene,denes,dens,eds,een,ends,ene,enes,ens,ese,esne,ned,neds,nee,sed,sen,sene,sned,snee,sneed","adils|dials,dial,laid,said,sail,slid,aid,lad,lid,sad|ads,aids,ail,ails,ais,als,dais,dal,dali,dalis,dals,das,dis,disa,ids,lads,las,lias,lids,lis,sadi,sai,sal,sial,sida,sild","deist|diets,tides,diet,side,site,tide,its,set,sit,tie|dei,deist,desi,dis,dit,dite,dites,dits,edit,edits,eds,est,ide,ides,ids,sed,sei,sited,sted,stie,stied,ted,teds,tes,tid,tids,tied,ties,tis","deins|dines,dine,send,side,den,end|dei,deni,denis,dens,desi,din,dins,dis,eds,ends,ens,ide,ides,ids,ins,ned,neds,nid,nide,nides,nids,nie,nied,nies,nis,sed,sei,sen,sien,sin,sind,sine,sned,snide","dirst|dirts,dirt,stir,its,rid,sir,sit|dis,dit,dits,ids,rids,rit,rits,sri,tid,tids,tis","dirty|dirty,dirt,tidy,dry,rid,try|dit,rit,tid,yid,yird","cdkos|docks,dock,sock,cod,sod|cods,cos,doc,docs,dos,dso,kos,ods,soc","dgino|doing,dig,dog,ion,nod|din,ding,dingo,dino,don,dong,gid,gio,god,gon,ing,ingo,nid,nodi,nog","dllos|dolls,doll,sold,old,sod|dol,dols,dos,dso,lod,lods,lol,los,ods,olds,sol","demos|domes,modes,does,dome,dose,mode,some,sod|demo,demos,doe,dom,doms,dos,dso,eds,emo,emos,ems,med,meds,mes,mod,mods,moe,moes,mos,mose,ode,odes,ods,oes,oms,ose,sed,som","dnotu|donut,dot,nod,not,nut,out,ton|don,doun,dout,dun,dunt,duo,nout,oud,tod,toun,tun,tund,udo,udon,undo,unto","dghou|dough,dog,dug,hog,hug|doh,duh,duo,god,hod,oud,udo,ugh","deosv|doves,does,dose,dove,sod|dev,devs,doe,dos,dso,eds,evo,evos,ode,odes,ods,oes,ose,sed,sev,sov,voe,voes","dnosw|downs,down,snow,nod,now,own,sod,son,sow,won|don,dons,dos,dow,dows,dso,nods,nos,nows,ods,ons,owns,snod,sown,wons,wos","denoz|dozen,done,node,zone,den,end,nod,one|doe,doen,don,doze,dzo,eon,ned,ode,zed,zendo,zoned","adfrt|draft,dart,raft,art,far,fat,rat,tar|aft,ard,arf,daft,drat,fad,fard,fart,fra,frat,rad,tad,trad","adgrs|drags,drag,gas,rag,sad,sag|ads,ags,ard,ards,ars,dag,dags,darg,dargs,das,gad,gads,gar,gars,grad,grads,rad,rads,rags,ras,sar,sard","adinr|drain,raid,rain,aid,air,and,ran,rid|ain,airn,ani,ard,arid,dan,dari,din,dinar,dna,nadir,nard,nid,rad,rai,rand,rani,ranid,ria,riad,rin,rind,rna","aadmr|drama,arm,dam,mad,ram|ama,ard,damar,dram,maa,maar,mar,mara,mard,rad","adknr|drank,dark,rank,and,ran|ard,ark,dak,dan,dank,dna,kan,karn,knar,nard,nark,rad,rand,rna","adnrw|drawn,dawn,draw,wand,warn,and,ran,raw,war|ard,awn,dan,daw,dna,nard,naw,rad,rand,rawn,rna,wad,wan,ward","adrsw|draws,draw,raw,sad,saw,war,was|ads,ard,ards,ars,das,daw,daws,rad,rads,ras,raws,sar,sard,swad,sward,wad,wads,ward,wards,wars","ademr|dream,dare,dear,made,mare,read,are,arm,dam,ear,era,mad|ame,ard,ared,armed,dae,dame,derm,derma,dram,eard,erm,madre,mae,mar,mard,mead,med,rad,rade,ram,ream,red,rem","ddeir|dried,ride,did,red,rid|dei,deid,dire,ide,ire,ired,redd,redid,rei","dfirt|drift,dirt,fir,fit,rid|dif,dit,fid,frit,rif,rift,rit,tid","diknr|drink,kind,ink,kid,kin,rid|din,dink,dirk,irk,kir,kirn,nid,rin,rind,rink","diprs|drips,drip,dip,rid,rip,sip,sir|dips,dis,ids,pir,pirs,pis,psi,rids,rips,risp,sri","deirv|drive,dive,ride,red,rid|dei,derv,dev,devi,dire,div,diver,ide,ire,ired,rei,rev,rive,rived,verd,vid,vide,vie,vied,vier,vire","doprs|drops,drop,pod,pro,rod,sod|dop,dops,dor,dorp,dorps,dors,dos,dso,ods,ops,ord,ords,ors,pods,pos,prod,prods,pros,rods,sop,sord,spod,sprod","deorv|drove,dove,over,rode,ore,red,rod|dero,derv,dev,doe,doer,dor,dore,evo,ode,ord,redo,reo,rev,roe,roed,rove,roved,verd,voe,vor","densu|dunes,dune,send,used,den,due,end,sun,use|dens,deus,dues,dun,duns,eds,ends,ens,ned,neds,nus,sed,sen,sned,sud,sue,sued,uds,unde,uns","dstuy|dusty,study,dust,duty,sty|stud,sud,uds,uts,yus","aeegl|eagle,age,gel,lag,leg|agee,aglee,ale,alee,eale,eel,egal,gae,gal,gale,geal,gee,glee,lea,lee","aelry|early,layer,real,rely,year,are,ear,era,lay,ray|aery,ale,arle,ary,aryl,aye,ayre,earl,eyra,laer,lar,lare,lea,lear,leary,ley,lye,lyra,lyre,rale,rayle,relay,rya,ryal,rye,yae,yale,yar,yare,yea,yer","aenrs|earns,earn,near,are,ear,era,ran,sea|ane,anes,ans,ares,ars,ean,eans,ears,eas,ens,eras,ern,erns,ers,nae,naes,nare,nares,nas,nears,ras,rase,rean,reans,ren,rens,res,rna,sae,san,sane,saner,sar,sean,sear,sen,sena,ser,sera,snar,snare","aehrt|earth,heart,hear,heat,rate,tear,are,art,ate,ear,eat,era|aret,eath,eta,eth,hae,haet,hare,hart,hat,hater,her,het,rah,rat,rath,rathe,reh,ret,rhea,tae,tahr,tar,tare,tea,tehr,thae,thar,the","aeent|eaten,neat,ant,ate,eat,net,tan,tea,ten|ane,ante,ean,een,enate,ene,eta,eten,etna,nae,nat,nee,nete,tae,tane,tee,teen,tene","eghit|eight,get,hit,the,tie|eth,geit,ghi,gie,git,gite,het,hie,teg,thig,tig,tige","below|elbow,blew,blow,bowl,bow,low,owe,owl,web,woe|bel,below,bole,bowe,bowel,lew,lob,lobe,lowe,obe,ole","empty|empty,type,met,pet,yet|empt,pye,pyet,temp,tye,tymp,yep,ympe,ympt","eenrt|enter,rent,tree,net,ten|een,ene,ere,ern,erne,eten,nee,nete,ree,reen,ren,rente,ret,rete,tee,teen,teer,tene,tern,terne,treen","eentv|event,even,eve,net,ten,vet|een,eevn,ene,eten,evet,nee,nete,neve,tee,teen,tene,vee,vent","eervy|every,ever,very,eve,eye|eery,ere,erev,eyer,eyre,ree,rev,rye,vee,veer,veery,yer,yeve","eilsv|evils,lives,evil,live,lie|els,isle,lei,leis,les,lev,levis,levs,lies,lis,sei,seil,sel,sev,sile,slive,veil,veils,vie,vies,vile,vis,vise,vlei,vleis,vlies","acetx|exact,ace,act,ate,axe,cat,eat,tea|cate,eta,tace,tae,tax,tec,tex","eistx|exits,exit,site,its,set,sit,six,tie|est,exist,sei,sext,sixte,stie,tes,tex,ties,tis,tix,xis","aertx|extra,rate,tear,are,art,ate,axe,ear,eat,era,rat,tar|aret,eta,rax,ret,retax,rex,tae,tare,tax,taxer,tea,tex","abefl|fable,able,leaf,elf,lab|alb,albe,ale,alef,alf,bael,bal,bale,beal,bel,blae,fab,fae,feal,flab,flea,lea","acfst|facts,cast,fact,fast,act,cat,fat,sat|acts,aft,ats,caf,cafs,cats,fas,fats,sac,saft,scat,tas","adefs|fades,fade,safe,fed,sad,sea|ads,dae,daes,das,deaf,def,eas,eds,efs,fad,fads,fae,fas,feds,fes,sade,sae,sed","afint|faint,ant,fan,fat,fin,fit,tan,tin|aft,ain,ait,ani,anti,fain,fiat,fitna,ita,naif,nat,nit,tai,tain,tian,tina","afirs|fairs,fair,air,far,fir,sir|airs,ais,arf,arfs,aris,ars,fars,fas,fiar,fiars,firs,fra,fras,fris,ifs,rai,rais,ras,ria,rias,rif,rifs,sai,sair,sar,sari,sif,sri","afiry|fairy,fair,air,far,fir,fry,ray|airy,arf,ary,fay,fiar,fra,fray,rai,ria,rif,rya,yar","aefls|false,leaf,safe,sale,seal,self,elf,sea|ale,alef,alefs,ales,alf,alfs,als,eas,efs,elfs,els,fae,fas,feal,feals,fes,flea,fleas,las,lase,lea,leafs,leas,les,sae,sal,sel,slae","afmrs|farms,farm,arm,far,ram|arf,arfs,arms,ars,fars,fas,fra,fras,mar,mars,mas,rams,ras,sam,sar,sma","aefst|fates,feast,east,fast,fate,safe,seat,ate,eat,fat,sat,sea|aft,ates,ats,eas,eats,efs,eft,efts,est,eta,etas,fae,fas,fats,feat,feats,fes,fest,festa,fet,feta,fetas,fets,sae,saft,sate,set,seta,tae,taes,tas,tase,tea,teas,tef,tefs,tes","afnsw|fawns,fawn,swan,fan,saw,was|ans,awn,awns,fans,fas,faw,faws,nas,naw,san,sawn,snaw,wan,wans","aefrs|fears,fear,safe,are,ear,era,far,sea|ares,arf,arfs,ars,ears,eas,efs,eras,erf,ers,fae,fare,fares,fars,farse,fas,fer,fes,fra,frae,fras,ras,rase,ref,refs,res,sae,safer,sar,sear,ser,sera,serf","deefs|feeds,feed,seed,fed,fee,see|dee,dees,def,eds,efs,ese,feds,fees,fes,sed","eefls|feels,else,feel,self,elf,fee,see|eel,eels,efs,elfs,els,ese,fees,fele,fes,flee,flees,lee,lees,les,seel,sel,sele,slee","eflls|fells,fell,self,sell,elf|efs,elfs,ell,ells,els,fes,les,sel","eflst|felts,felt,left,self,elf,let,set|efs,eft,efts,elfs,els,elt,elts,est,fes,fest,fet,fets,lefts,les,lest,lets,sel,tef,tefs,tel,tels,tes","eefrv|fever,ever,free,eve,fee|ere,erev,erf,feer,fer,fere,ree,reef,ref,rev,vee,veer","defil|field,file,fled,life,elf,fed,led,lid,lie|def,defi,dei,deif,deil,del,delf,deli,diel,dif,eild,eld,felid,fid,fie,fil,filed,flied,ide,idle,lei,lied,lief","fghit|fight,gift,fig,fit,hit|ghi,gif,git,thig,tig","efils|files,file,life,self,elf,lie|efs,elfs,els,feis,fes,fie,fil,fils,flies,ifs,isle,lei,leis,les,lief,lies,lifes,lis,sei,seif,seil,sel,sif,sile","efirs|fires,fries,fire,rise,fir,sir|efs,erf,ers,feis,fer,fes,fie,fier,fiers,firs,fris,frise,ifs,ire,ires,ref,refs,rei,reif,reifs,reis,res,rif,rife,rifs,sei,seif,seir,ser,serf,serif,sif,sire,sri","fimrs|firms,firm,fir,rim,sir|firs,fris,ifs,ism,mir,mirs,mis,rif,rifs,rims,sif,sim,smir,sri","first|first,fist,stir,fir,fit,its,sir,sit|firs,fits,fris,frist,frit,frits,ifs,rif,rifs,rift,rifts,rit,rits,sif,sift,sri,tis","fisst|fists,fist,fit,its,sit|fits,ifs,sif,sift,sifts,sis,sist,sits,tis","afgls|flags,flag,gas,lag,sag|ags,alf,alfs,als,fas,gal,gals,lags,las,sal,slag","aeflm|flame,fame,leaf,male,meal,elf,elm|ale,alef,alf,alme,ame,emf,fae,feal,fem,flam,flea,fleam,lam,lame,lea,leam,mae,mal,mel,mela","aflps|flaps,flap,lap,pal,sap,spa|alf,alfs,alp,alps,als,asp,fap,fas,laps,las,pals,pas,sal,salp,slap","aflst|flats,fast,flat,last,salt,fat,sat|aft,alf,alfs,als,alt,alts,ats,fas,fats,las,lat,lats,saft,sal,slat,tas","aflsw|flaws,flaw,law,saw,was|alf,alfs,als,awl,awls,fas,faw,faws,las,laws,sal,slaw","filps|flips,flip,slip,lip,sip|fil,fils,ifs,lips,lis,lisp,pis,psi,sif,spif","filst|flits,lifts,fist,flit,lift,list,fit,its,lit,sit|fil,fils,fits,ifs,lis,lits,sif,sift,silt,slit,til,tils,tis","dfloo|flood,fold,food,fool,old|dof,dol,doo,dool,foo,lod,loo,loof,oof","floru|flour,foul,four,flu,for,fur,our|flor,fluor,fou,fro,furl,lor,lou,lour,lur,orf,rolf,roul,ufo","flosw|flows,flow,slow,wolf,low,owl,sow|fowl,fowls,los,lows,owls,sol,sowf,sowl,wof,wofs,wolfs,wos","efltu|flute,felt,fuel,left,elf,flu,let|eft,elt,fet,feu,flue,leu,lute,tef,tel,tule,ule,ute","dflos|folds,fold,sold,old,sod|dof,dol,dols,dos,dso,lod,lods,los,ods,olds,sol","cefor|force,core,foe,for,ore|cero,cor,corf,eco,erf,fer,fore,fro,froe,orc,orf,orfe,rec,ref,reo,roc,roe","dfors|fords,ford,for,rod,sod|dof,dor,dors,dos,dso,fro,fros,ods,ord,ords,orf,orfs,ors,rods,sord","forst|forts,frost,fort,soft,sort,for,oft,rot|fro,fros,orf,orfs,ors,ort,orts,rost,rots,sot,tor,tors","forty|forty,fort,for,fry,oft,rot,toy,try|foy,fro,orf,ort,ryot,tor,tory,troy,tyro","aefmr|frame,fame,farm,fear,mare,are,arm,ear,era,far,ram|ame,arf,emf,erf,erm,fae,fare,fem,fer,ferm,fra,frae,mae,mar,ream,ref,rem","fnort|front,fort,torn,for,nor,not,oft,rot,ton|fon,font,fro,orf,ort,ront,tor,tron","eforz|froze,zero,foe,for,ore|erf,fer,fez,fore,fro,froe,orf,orfe,ref,reo,rez,roe","firtu|fruit,fir,fit,fur,rut|frit,rif,rift,rit,tui,turf","eflsu|fuels,fuel,fuse,self,elf,flu,use|efs,elfs,els,fes,feu,feus,flue,flues,flus,fusel,les,leu,lues,sel,slue,sue,ule,ules","agins|gains,gain,sang,sign,sing,gas,nag,sag|agin,ags,ain,ains,ais,ani,anis,ans,gan,gans,gins,gis,ing,ings,ins,nags,nas,nis,sai,sain,san,sig,signa,sin,snag,snig","aegms|games,game,sage,same,seam,age,gas,gem,sag,sea|ages,ags,ame,eas,egma,egmas,ems,gae,gaes,gam,gams,gems,mae,maes,mag,mage,mages,mags,mas,mase,meg,mega,megs,mes,mesa,sae,sam,seg,sma","aegss|gases,sages,sage,age,gas,sag,sea|ages,ags,eas,ess,gae,gaes,sae,sags,seas,seg,segs","aegst|gates,stage,east,gate,sage,seat,age,ate,eat,gas,get,sag|ages,ags,ates,ats,eas,eats,est,eta,etas,gae,gaes,gast,gat,gats,geat,geats,gest,geta,getas,gets,sae,sat,sate,sea,seg,set,seta,stag,tae,taes,tag,tags,tas,tase,tea,teas,teg,tegs,tes","aegsz|gazes,gaze,sage,age,gas,sag,sea|ages,ags,eas,gae,gaes,sae,saz,seg,sez,zag,zags,zas,zea,zeas","aegrs|gears,rages,gear,rage,sage,age,are,ear,era,gas,rag,sag|ager,agers,ages,ags,areg,ares,ars,ears,eas,eras,erg,ergs,ers,gae,gaes,gar,gare,gars,ger,rags,ras,rase,reg,regs,res,sae,sager,sar,sarge,sea,sear,seg,segar,ser,sera","agint|giant,gain,ant,nag,tag,tan,tin|agin,ain,ait,ani,anti,gait,gan,gant,gat,git,gnat,ing,ita,nat,nit,tai,taig,tain,tang,tangi,tian,tig,tina,ting","fgist|gifts,fist,gift,fig,fit,its,sit|figs,fits,gif,gifs,gis,gist,git,gits,ifs,sif,sift,sig,tig,tigs,tis","beglo|globe,beg,gel,leg,log|bego,bel,blog,bog,bogle,bole,ego,geo,glob,gob,goe,goel,gole,lob,lobe,loge,obe,ogle,ole","eglov|glove,love,gel,leg,log|ego,evo,geo,goe,goel,gole,gov,lev,levo,loge,ogle,ole,ovel,veg,vego,vlog,voe,vog,vol,vole","glosw|glows,glow,slow,log,low,owl,sow|gos,gowl,gowls,logs,los,lows,owls,slog,sog,sol,sowl,wog,wogs,wos","eglsu|glues,glue,gel,leg,use|els,gels,gue,gues,gul,gule,gules,guls,gus,gusle,legs,les,leu,lues,lug,luge,luges,lugs,seg,sel,slue,slug,sue,sug,ugs,ule,ules","aglos|goals,also,goal,ago,gas,lag,log,sag|ags,als,gal,gals,gaol,gaols,goa,goas,gos,lags,las,logs,los,sago,sal,slag,slog,sog,sol,sola","agost|goats,goat,ago,gas,oat,sag,sat,tag|ags,ats,gast,gat,gats,goa,goas,gos,got,oast,oats,sago,sog,sot,stag,stoa,tags,tao,taos,tas,tog,toga,togas,togs,tosa","gnosw|gowns,gown,snow,song,now,own,son,sow,won|gnow,gnows,gon,gons,gos,nog,nogs,nos,nows,ons,owns,snog,sog,sown,wog,wogs,wons,wos","acegr|grace,acre,cage,care,gear,race,rage,ace,age,arc,are,car|acer,ager,areg,cag,cager,crag,ear,era,erg,gae,gar,gare,ger,rag,rec,reg","adegr|grade,aged,dare,dear,drag,gear,rage,read,age,are,ear,era|ager,ard,ared,areg,dae,dag,darg,deg,dreg,eard,egad,erg,gad,gade,gae,gaed,gar,gare,ged,ger,grad,rad,rade,radge,rag,raged,red,reg","aginr|grain,gain,grin,rain,rang,ring,air,nag,rag,ran,rig|agin,agrin,ain,airn,ani,gair,gan,gar,gari,garni,girn,gnar,gran,ing,ragi,rai,rani,ria,rin,rna","adgnr|grand,drag,rang,and,nag,rag,ran|ard,dag,dan,dang,darg,dna,gad,gan,gar,gnar,grad,gran,nard,rad,rand,rna","aegpr|grape,gear,page,pear,rage,age,ape,are,ear,era,gap,pea|ager,aper,areg,erg,gae,gape,gaper,gar,gare,ger,pager,par,pare,parge,peag,peg,per,pre,rag,rap,reap,reg,rep","agrsy|grays,gray,gas,rag,ray,sag,say|ags,ars,arsy,ary,ays,gar,gars,gay,gays,rags,ras,rays,rya,ryas,sagy,sar,yag,yags,yar,yas","aegrt|great,gate,gear,rage,rate,tear,age,are,art,ate,ear,eat|ager,areg,aret,era,erg,eta,gae,gar,gare,gart,gat,gater,geat,ger,gert,get,geta,grat,grate,rag,rat,reg,ret,retag,tae,tag,tar,tare,targe,tea,teg,terga","dgirs|grids,grid,dig,rid,rig,sir|digs,dis,gid,gids,gird,girds,gis,gris,ids,rids,rigs,sig,sri","ginrs|grins,rings,grin,ring,sign,sing,rig,sir|gins,girn,girns,gis,gris,ing,ings,ins,nis,rigs,rin,rins,sig,sin,snig,sri","giprs|grips,grip,pig,rig,rip,sip,sir|gip,gips,gis,gris,pigs,pir,pirs,pis,prig,prigs,psi,rigs,rips,risp,sig,sprig,sri","gopru|group,pour,our,pro,pug,rug|gor,gorp,gup,gur,org,prog,pur,roup,upgo,upo,urp","gnorw|grown,wrong,gown,grow,nor,now,own,row,won|gnow,gon,gor,nog,org,rong,wog,worn","adgru|guard,drag,dug,rag,rug|ard,dag,darg,daur,duar,dura,gad,gar,gau,gaud,gaur,grad,guar,gur,rad,ragu,rud,ruga,urd","egstu|guest,get,gut,set,tug,use|est,gest,gets,gue,gues,gus,gust,guts,seg,sue,suet,sug,teg,tegs,tegu,tegus,tes,tugs,ugs,ute,utes,uts","glpsu|gulps,plugs,gulp,plug,plus,pug|gul,guls,gup,gups,gus,lug,lugs,plu,pugs,pul,puls,pus,slug,spug,sug,sup,ugs,ups","abhit|habit,bait,bath,bat,bit,hat,hit,tab|ahi,ait,bah,baht,baith,bhat,ita,tabi,tai","ahils|hails,hail,sail,ash,has,his|ahi,ahis,ahs,ail,ails,ais,als,hila,ish,lah,lahs,las,lash,lias,lis,sai,sal,sha,sial","ahirs|hairs,hair,rash,air,ash,has,his,sir|ahi,ahis,ahs,airs,ais,aris,arish,ars,ish,rah,rahs,rai,rais,ras,ria,rias,sai,sair,sar,sari,sha,shir,shri,sihr,sri","ahlls|halls,shall,hall,all,ash,has|ahs,alls,als,lah,lahs,las,lash,sal,sall,sha","ahlst|halts,halt,last,salt,ash,has,hat,sat|ahs,als,alt,alts,ats,hast,hats,lah,lahs,las,lash,lat,lath,laths,lats,sal,sha,shalt,shat,slat,tas,tash","adhns|hands,dash,hand,sand,and,ash,had,has,sad|ads,ahs,ands,ans,dah,dahs,dan,dans,das,dna,hads,han,nah,nas,san,sha,shad,shan,shand","aghns|hangs,sang,ash,gas,has,nag,sag|ags,ahs,ans,gan,gans,gash,gnash,hag,hags,han,nags,nah,nas,san,sangh,sha,shan,snag","adhry|hardy,hard,yard,day,dry,had,hay,ray|adry,ard,ary,dah,dray,hydra,rad,rah,rya,yad,yah,yar","ahmrs|harms,marsh,harm,rash,arm,ash,ham,has,ram|ahs,arms,ars,hams,mar,mars,mas,mash,rah,rahs,rams,ras,sam,sar,sha,sham,sma","ahprs|harps,sharp,harp,rash,ash,has,rap,sap,spa|ahs,ars,asp,hap,haps,hasp,pah,pahs,par,pars,pas,pash,rah,rahs,raps,ras,rasp,sar,sha,spar","achht|hatch,chat,act,cat,hat|ach,cha,hah,hath,tach","aehsv|haves,have,save,vase,ash,has,sea,she|ahs,ave,aves,eas,ehs,hae,haes,hes,sae,sav,sev,sha,shave,shea,sheva,vae,vaes,vas","ahksw|hawks,hawk,wash,ash,ask,has,saw,was|ahs,awk,hask,haw,haws,kas,kaw,kaws,sha,shaw,shwa,ska,skaw,wah,wha","adehs|heads,shade,dash,head,shed,ash,had,has,sad,sea,she|ads,ahed,ahs,ashed,dae,daes,dah,dahs,das,deash,eas,edh,edhs,eds,ehs,hade,hades,hads,hae,haed,haes,hes,sade,sadhe,sae,sed,sha,shad,shea","aehls|heals,heal,sale,seal,ash,has,sea,she|ahs,ale,ales,als,eas,ehs,els,hae,haes,hale,hales,halse,hes,lah,lahs,las,lase,lash,lea,leas,leash,les,sae,sal,sel,selah,sha,shale,shea,sheal,slae","aehps|heaps,shape,heap,ape,ash,has,pea,sap,sea,she,spa|ahs,apes,apse,asp,eas,ehs,epha,ephas,hae,haes,hap,haps,hasp,hep,heps,hes,hesp,pah,pahs,pas,pase,pash,peas,peh,pehs,pes,phase,sae,sha,shea,spae","adehr|heard,dare,dear,hard,head,hear,herd,read,are,ear,era,had|ahed,ard,ared,dae,dah,eard,edh,hade,hae,haed,hare,hared,her,rad,rade,rah,red,reh,rhea","aehrs|hears,share,hear,rash,are,ash,ear,era,has,her,sea,she|ahs,ares,ars,ears,eas,ehs,eras,ers,hae,haes,hare,hares,hers,hes,rah,rahs,ras,rase,reh,rehs,res,resh,rhea,rheas,sae,sar,sear,ser,sera,sha,shea,shear","aehst|heats,east,heat,seat,ash,ate,eat,has,hat,sat,sea,set|ahs,ashet,ates,ats,eas,eath,eats,ehs,est,eta,etas,eth,eths,hae,haes,haet,haets,hast,haste,hats,hes,hest,het,hets,sae,sate,seta,sha,shat,she,shea,shet,tae,taes,tas,tase,tash,tea,teas,tes,thae,the","eehls|heels,else,heel,see,she|eel,eels,ehs,els,ese,hele,heles,hes,lee,lees,les,seel,sel,sele,sheel,slee","dehrs|herds,herd,shed,her,red,she|edh,edhs,eds,ehs,ers,hers,hes,reds,reh,rehs,res,resh,sed,ser,sherd,shred","dehis|hides,dish,hide,shed,side,hid,his,she|dei,deshi,desi,dis,edh,edhs,eds,ehs,eish,heid,heids,hes,hie,hied,hies,ide,ides,ids,ish,sed,sei,shied,sidh,sidhe","ehiks|hikes,hike,his,she,ski|ehs,eik,eiks,eish,hes,hie,hies,ish,kesh,khi,khis,kis,kish,sei,seik,sheik,sik,sike","hinst|hints,hint,thin,this,his,hit,its,sit,tin|hin,hins,hisn,hist,hits,ins,ish,nis,nish,nit,nits,nth,shin,sin,sinh,sith,snit,thins,tins,tis","ehirs|hires,hire,rise,her,his,she,sir|ehs,eish,ers,heir,heirs,hers,hes,hie,hies,ire,ires,ish,reh,rehs,rei,reis,res,resh,sei,seir,ser,shier,shir,shire,shri,sihr,sire,sri","dhlos|holds,hold,sold,old,sod|dhol,dhols,doh,dohs,dol,dols,dos,dosh,dso,hod,hods,hols,hos,lod,lods,los,losh,ods,ohs,olds,sho,shod,soh,sol","ehlos|holes,hole,hose,lose,shoe,sole,she|ehs,els,helo,helos,hes,hoe,hoes,hols,hos,hosel,les,los,losh,oes,ohs,ole,oles,ose,sel,sheol,sho,sloe,soh,sol","ehmos|homes,home,hose,shoe,some,she|ehs,emo,emos,ems,hem,hems,hes,hoe,hoes,hom,homs,hos,meh,mes,mesh,mho,mhos,moe,moes,mos,mose,mosh,oes,ohm,ohms,ohs,oms,ose,shmo,shmoe,sho,soh,som","ehops|hopes,hope,hose,pose,shoe,shop,hop,she|ehs,epos,hep,heps,hes,hesp,hoe,hoes,hops,hos,oes,ohs,ope,opes,ops,ose,peh,pehs,pes,peso,pho,phos,poh,pos,posh,sho,shope,soh,sop,soph","ehors|horse,shore,hero,hose,rose,shoe,sore,her,ore,she|ehs,eros,ers,heros,hers,hes,hoe,hoer,hoers,hoes,hore,hors,hos,hoser,oes,ohs,ores,ors,ose,reh,rehs,reo,reos,res,resh,rho,rhos,roe,roes,ser,shero,sho,shoer,soh","ehoss|hoses,shoes,hose,shoe,she|ehs,ess,hes,hoe,hoes,hos,hoss,oes,ohs,ose,oses,sesh,shes,sho,soh,sohs,sos","ehlot|hotel,hole,hot,let,lot,the,toe|elt,eth,helo,helot,het,hoe,holt,hote,lote,loth,ole,tel,tho,thole,tole","horsu|hours,hour,rush,sour,our|hors,hos,huso,ohs,ors,ours,ous,rho,rhos,rhus,sho,soh,sou","ehosu|house,hose,shoe,hue,she,use|ehs,hes,hoe,hoes,hos,hues,huso,oes,ohs,ose,ous,sho,soh,sou,sue","dhimu|humid,dim,hid,him,hum,mud|duh,dui,dum,hui,mid,muid","hmpsu|humps,hump,push,hum,sum|hums,hup,hups,mus,mush,puh,pus,sump,sumph,sup,ump,umph,umphs,umps,ums,ups","hnstu|hunts,hunt,shut,hut,nut,sun|hun,huns,huts,nth,nus,nuts,shun,shunt,stun,thus,tun,tuns,tush,uns,uts","hrstu|hurts,hurt,rush,rust,shut,hut,rut|hurst,huts,rhus,ruth,ruths,ruts,thru,thus,tush,uts","aegim|image,game,age,aim,gem|ame,ami,amie,egma,gae,gam,gie,mae,mag,mage,magi,meg,mega,mig","inptu|input,unit,nip,nut,pin,pit,pun,put,tin,tip|nit,pint,piu,ptui,punt,tui,tun,tup,uni","inors|irons,iron,ion,nor,sir,son|inro,ins,ions,ios,iso,nis,noir,noirs,nori,noris,nos,ois,ons,ornis,ors,rin,rins,roin,roins,rosin,sin,sori,sorn,sri","eimst|items,times,item,mist,site,stem,time,its,met,set,sit,tie|emit,emits,ems,est,ism,mes,metis,mets,mis,mise,mite,mites,sei,semi,sim,smit,smite,stie,stim,stime,tems,tes,ties,tis","eekns|keens,knees,keen,knee,seek,seen,see|eek,een,eke,ekes,ene,enes,ens,ese,esne,ken,kens,nee,nek,neks,sen,sene,skee,skeen,sken,skene,snee","dikns|kinds,kind,sink,skin,ink,kid,kin,ski|din,dink,dinks,dins,dis,disk,ids,inks,ins,kids,kins,kis,nid,nids,nis,sik,sin,sind,skid","gikns|kings,king,sign,sing,sink,skin,ink,kin,ski|gink,ginks,gins,gis,ing,ings,inks,ins,kins,kis,nis,sig,sik,sin,snig","eikst|kites,kite,site,its,kit,set,sit,ski,tie|eik,eiks,est,kest,ket,kets,kis,kist,kits,sei,seik,sekt,sik,sike,sket,skit,skite,stie,tes,ties,tik,tike,tikes,tis,tsk","iknst|knits,knit,sink,skin,ink,its,kin,kit,sit,ski,tin|inks,ins,kins,kis,kist,kits,nis,nit,nits,sik,sin,skint,skit,snit,stink,tik,tink,tinks,tins,tis,tsk","knost|knots,knot,not,son,ton|kon,kons,kos,nos,ons,onst,snot,sot,stonk,tonk,tonks,tons,tsk","knnow|known,know,now,own,wok,won|kon,kow,non,nown,wonk","knosw|knows,know,snow,now,own,son,sow,wok,won|kon,kons,kos,kow,kows,nos,nows,ons,owns,sown,woks,wonk,wonks,wons,wos","abell|label,able,ball,bell,all,lab|alb,albe,ale,bael,bal,bale,beal,bel,blae,ell,lea,leal","acels|laces,scale,case,lace,sale,seal,ace,sea|aces,aesc,ale,alec,alecs,ales,als,cal,cals,cel,cels,claes,eas,els,lac,lacs,las,lase,lea,leas,les,sac,sae,sal,sec,sel,slae","aekls|lakes,leaks,lake,leak,sake,sale,seal,ask,elk,sea|ake,akes,ale,ales,als,eas,elks,els,kae,kaes,kale,kales,kas,kea,keas,las,lase,lea,leas,lek,leks,les,lesk,sae,sal,sel,ska,slae,slake","almps|lamps,palms,lamp,palm,lap,map,pal,sap,spa|alms,alp,alps,als,amp,amps,asp,lam,lams,laps,las,mal,mals,maps,mas,pals,pam,pams,pas,plasm,psalm,sal,salp,sam,samp,slam,slap,sma,spam","adlns|lands,land,sand,and,lad,sad|ads,als,ands,ans,dal,dals,dan,dans,das,dna,lads,las,nas,sal,san","aelns|lanes,leans,lane,lean,lens,sale,seal,sea|ale,ales,als,ane,anes,ans,ean,eans,eas,elan,elans,els,ens,las,lase,lea,leas,les,nae,naes,nas,neal,neals,sae,sal,san,sane,sean,sel,sen,sena,slae,slane","aeglr|large,gear,rage,real,age,are,ear,era,gel,lag,leg,rag|ager,ale,areg,argle,arle,earl,egal,erg,gae,gal,gale,gar,gare,geal,ger,glare,laer,lager,lar,lare,lea,lear,rale,reg,regal","aelrs|laser,real,sale,seal,are,ear,era,sea|ale,ales,als,ares,arle,arles,ars,earl,earls,ears,eas,els,eras,ers,laer,laers,lar,lare,lares,lars,las,lase,lea,lear,lears,leas,les,rale,rales,ras,rase,reals,res,sae,sal,sar,sear,sel,ser,sera,seral,slae","alsst|lasts,salts,last,salt,sat|als,alt,alts,ats,las,lass,lat,lats,sal,sals,slat,slats,tas,tass","alnsw|lawns,lawn,swan,law,saw,was|als,ans,awl,awls,awn,awns,las,laws,nas,naw,sal,san,sawn,slaw,snaw,wan,wans","aelps|leaps,leap,pale,sale,seal,ape,lap,pal,pea,sap,sea,spa|ale,ales,alp,alps,als,apes,apse,asp,eas,els,laps,lapse,las,lase,lea,leas,lep,leps,les,pales,pals,pas,pase,peal,peals,peas,pel,pela,pelas,pels,pes,plea,pleas,sae,sal,salep,salp,sel,sepal,slae,slap,spae,spale,speal","aelnr|learn,earn,lane,lean,near,real,are,ear,era,ran|ale,ane,arle,ean,earl,elan,ern,laer,lar,lare,larn,lea,lear,nae,nare,neal,neral,rale,rean,ren,renal,rna","aelst|least,tales,east,last,late,sale,salt,seal,seat,tale,ate,eat|ale,ales,als,alt,alts,ates,ats,eas,eats,els,elt,elts,est,eta,etas,las,lase,lat,lats,lea,leas,leat,leats,les,lest,let,lets,sae,sal,salet,sat,sate,sea,sel,set,seta,setal,slae,slat,slate,stale,steal,stela,tae,tael,taels,taes,tas,tase,tea,teal,teals,teas,tel,tela,tels,tes,tesla","elmno|lemon,melon,mole,elm,men,one|emo,enol,eon,leno,lome,lone,mel,meno,moe,mol,mon,noel,nole,nom,nome,ole,olm,omen","delns|lends,lend,lens,send,sled,den,end,led|del,dels,dens,eds,eld,elds,els,ends,ens,les,ned,neds,sed,sel,seld,sen,sned","eikls|likes,like,silk,elk,lie,ski|eik,eiks,elks,els,ilk,ilks,isle,kis,kisel,lei,leis,lek,leks,les,lesk,lies,lis,lisk,sei,seik,seil,sel,sik,sike,sile","eilms|limes,smile,lime,slim,elm,lie|elms,els,ems,isle,ism,lei,leis,les,lies,lis,mel,mels,mes,mil,mile,miles,mils,mis,mise,sei,seil,sel,semi,sile,sim,slime","iklns|links,link,silk,sink,skin,ink,kin,ski|ilk,ilks,inks,ins,kiln,kilns,kins,kis,lin,lins,lis,lisk,nil,nils,nis,sik,sin,slink","ilnos|lions,lion,soil,ion,oil,son|ins,ions,ios,iso,lin,lino,linos,lins,lis,loin,loins,los,nil,nils,nis,noil,noils,nos,oils,ois,ons,silo,sin,sol,soli","ilsst|lists,list,its,lit,sit|lis,lits,silt,silts,sis,sist,sits,slit,slits,til,tils,tis","deilv|lived,dive,evil,live,led,lid,lie|dei,deil,del,deli,dev,devi,devil,diel,div,eild,eld,ide,idle,lei,lev,lied,veil,veld,vid,vide,vie,vied,vild,vile,vlei","adlos|loads,also,load,sold,lad,old,sad,sod|ado,ados,ads,alod,alods,als,dal,dals,das,dol,dols,dos,dosa,dso,lads,las,lod,lods,los,oda,odal,odals,odas,ods,olds,sado,sal,soda,sol,sola","deglo|lodge,gold,dog,gel,led,leg,log,old|deg,del,delo,doe,doge,dol,dole,ego,eld,ged,geld,geo,gled,glode,god,goe,goel,gole,lod,lode,loge,ode,ogle,ogled,olde,ole","flost|lofts,loft,lost,slot,soft,lot,oft|los,lots,sol,sot","dlors|lords,lord,sold,old,rod,sod|dol,dols,dor,dors,dos,dso,lod,lods,lor,los,ods,olds,ord,ords,ors,rods,sol,sord","eloss|loses,soles,less,lose,loss,sole|els,ess,les,loess,los,oes,ole,oles,ose,oses,sel,sels,sloe,sloes,sol,sols,sos","elosv|loves,solve,lose,love,sole|els,evo,evos,les,lev,levo,levs,los,oes,ole,oles,ose,ovel,ovels,sel,sev,sloe,sol,sov,voe,voes,vol,vole,voles,vols","lmpsu|lumps,plums,lump,plum,plus,sum|lum,lums,mus,plu,pul,puls,pus,slum,slump,sump,sup,ump,umps,ums,ups","ailms|mails,mail,sail,slim,aim|ail,ails,aims,ais,alms,als,ami,amis,ism,lam,lams,las,lias,lima,limas,lis,mal,mali,malis,mals,mas,mil,mils,mis,sai,saim,sal,salmi,sam,sial,sim,sima,slam,sma","ajmor|major,arm,jam,jar,oar,ram|jor,joram,mar,moa,mor,mora,oma,ora,raj,roam,rom,roma","aekmr|maker,make,mare,mark,rake,are,arm,ear,era,ram|ake,ame,ark,erk,erm,kae,kam,kame,kea,kerma,mae,mak,mar,merk,reak,ream,rem","aekms|makes,make,mask,sake,same,seam,ask,sea|ake,akes,ame,eas,ems,kae,kaes,kam,kame,kames,kas,kea,keas,mae,maes,mak,maks,mas,mase,mes,mesa,sae,sam,samek,ska,sma","aelms|males,meals,male,meal,sale,same,seal,seam,elm,sea|ale,ales,alme,almes,alms,als,ame,eas,elms,els,ems,lam,lame,lames,lams,las,lase,lea,leam,leams,leas,les,mae,maes,mal,mals,mas,mase,mel,mela,melas,mels,mes,mesa,mesal,sae,sal,sam,sel,slae,slam,sma","aelmp|maple,lamp,leap,male,meal,pale,palm,ape,elm,lap,map,pal|ale,alme,alp,ame,amp,ample,lam,lame,lea,leam,lep,mae,mal,mel,mela,pam,pea,peal,pel,pela,pelma,plea","aemrs|mares,mare,same,seam,are,arm,ear,era,ram,sea|ame,ares,arms,ars,ears,eas,ems,eras,erm,ers,mae,maes,mar,mars,marse,mas,mase,maser,mes,mesa,rams,ras,rase,ream,reams,rem,rems,res,sae,sam,sar,sear,ser,sera,sma,smear","akmrs|marks,mark,mask,arm,ask,ram|ark,arks,arms,ars,kam,kas,ksar,mak,maks,mar,mars,mas,rams,ras,sam,sar,sark,ska,sma","achmt|match,chat,math,act,cat,ham,hat,mat|ach,cam,cha,cham,mac,mach,tach,tam","aemst|mates,meats,steam,tames,teams,east,mast,mate,meat,same,seam,seat|ame,ate,ates,ats,eas,eat,eats,ems,est,eta,etas,mae,maes,mas,mase,mat,mats,mes,mesa,met,meta,mets,sae,sam,sat,sate,satem,sea,set,seta,sma,stem,tae,taes,tam,tame,tams,tas,tase,tea,team,teas,tems,tes","ahmst|maths,mast,math,ash,ham,has,hat,mat,sat|ahs,ats,hams,hast,hats,mas,mash,mats,sam,sha,sham,shat,sma,tam,tams,tas,tash","abemy|maybe,beam,bay,may,yam|aby,abye,ame,aye,bam,baye,beamy,bema,bey,bye,embay,mabe,mae,yae,yea","amory|mayor,army,arm,may,oar,ram,ray,yam|ary,mar,mary,mayo,moa,mor,mora,moray,moy,moya,oary,oma,ora,roam,rom,roma,rya,yar,yom","aemsz|mazes,maze,same,seam,sea|ame,eas,ems,mae,maes,mas,mase,mes,mesa,sae,sam,saz,sez,sma,smaze,zas,zea,zeas","aemns|means,names,mean,name,same,seam,man,men,sea|ame,amen,amens,ane,anes,ans,ean,eans,eas,ems,ens,mae,maes,mane,manes,mans,manse,mas,mase,mensa,mes,mesa,mna,mnas,nae,naes,nam,nams,nas,nema,nemas,sae,sam,san,sane,sean,sen,sena,sma","adelm|medal,deal,lead,made,male,meal,dam,elm,lad,led,mad|ale,alme,ame,dae,dal,dale,dame,del,eld,lade,lam,lame,lamed,lea,leam,mae,mal,mead,med,mel,mela,meld","eemst|meets,meet,seem,stem,met,see,set|eme,emes,ems,ese,est,mee,mees,mes,mese,mete,metes,mets,seme,smee,stee,steem,steme,tee,teem,teems,tees,teme,temes,tems,temse,tes","elmst|melts,melt,stem,elm,let,met,set|elms,els,elt,elts,ems,est,les,lest,lets,mel,mels,mes,mets,sel,smelt,tel,tels,tems,tes","emnsu|menus,menu,men,sum,sun,use|ems,emu,emus,ens,mes,meu,meus,mun,muns,mus,muse,neum,neums,nus,sen,sue,ums,uns","aelmt|metal,late,male,mate,meal,meat,melt,tale,tame,team,ate,eat|ale,alme,alt,ame,elm,elt,eta,lam,lame,lat,lea,leam,leat,let,mae,mal,malt,mat,mel,mela,met,meta,tae,tael,tam,tea,teal,tel,tela","iklms|milks,milk,silk,slim,ski|ilk,ilks,ism,kis,lis,lisk,mil,mils,mis,sik,sim,skim","ceimn|mince,mice,mine,nice,ice,men|cine,emic,mein,mic,mien,nie,nim","imnor|minor,iron,ion,nor,rim|inro,mino,mir,miro,moi,mon,mor,morn,nim,noir,nom,nori,norm,rin,roin,rom","imnst|mints,mint,mist,its,sit,tin|ins,ism,mis,nim,nims,nis,nit,nits,sim,sin,smit,snit,stim,tins,tis","imsst|mists,miss,mist,its,sit|ism,isms,mis,sim,sims,sis,sist,sits,smit,smits,stim,stims,tis","imstt|mitts,mist,mitt,its,sit|ism,mis,sim,smit,stim,tis","delmo|model,dome,mode,mole,elm,led,old|del,delo,demo,doe,dol,dole,dom,eld,emo,lod,lode,lome,med,mel,meld,mod,moe,mol,mold,ode,olde,ole,olm","elmos|moles,lose,mole,sole,some,elm|elms,els,emo,emos,ems,les,lome,lomes,los,mel,mels,mes,moe,moes,mol,mols,mos,mose,oes,ole,oles,olm,olms,oms,ose,sel,sloe,sol,som","hmnot|month,moth,hot,not,ton|hom,hon,mho,mon,mot,noh,nom,nth,ohm,tho,thon,tom","hmost|moths,host,most,moth,hot|hom,homs,hos,hots,mho,mhos,mos,mosh,mot,mots,ohm,ohms,ohs,oms,shmo,sho,soh,som,sot,soth,tho,tom,toms,tosh","moort|motor,room,root,rot,too|moo,moor,moot,mor,mort,mot,oom,oor,oot,ort,rom,roo,roto,tom,tomo,toom,tor,toro","hmotu|mouth,moth,hot,hum,hut,out|hom,hout,mho,mot,motu,mou,mut,ohm,tho,thou,tom,tum","elmsu|mules,mule,elm,sum,use|elms,els,ems,emu,emus,les,leu,lues,lum,lums,mel,mels,mes,meu,meus,mulse,mus,muse,sel,slue,slum,sue,ule,ules,ums","ansty|nasty,stay,ant,any,sat,say,sty,tan|ans,ants,antsy,ats,ays,nas,nat,nats,nay,nays,nyas,nys,san,sant,sny,syn,tans,tansy,tas,tay,tays,yas","ensst|nests,nest,sent,net,set,ten|ens,ess,est,ests,ness,nets,sen,sens,sents,sets,sten,stens,tens,tes","ghint|night,thing,hint,thin,hit,tin|ghi,git,hin,hing,ing,nigh,nit,nth,thig,tig,ting","denos|nodes,does,done,dose,node,nose,send,den,end,nod,one,sod|dens,doe,doen,don,dons,dos,dso,eds,ends,ens,eon,eons,ned,neds,nods,noes,nos,nosed,ode,odes,ods,oes,ones,ons,ose,sed,sen,sned,snod,son,sonde,sone","einos|noise,nose,ion,one,son|ens,eon,eons,eosin,ins,ions,ios,iso,nie,nies,nis,noes,nos,oes,ois,ones,onie,ons,ose,sei,sen,sien,sin,sine,sone","hnort|north,horn,torn,hot,nor,not,rot,ton|hon,noh,nth,ort,rho,ront,tho,thon,thorn,thro,tor,tron","enost|notes,stone,tones,nest,nose,note,sent,tone,net,not,one,set|ens,eon,eons,est,nets,noes,nos,oes,ones,ons,onset,onst,ose,sen,seton,snot,son,sone,sot,sten,steno,ten,tens,tes,toe,toes,ton,tons,tose","enrsu|nurse,sure,user,run,sun,urn,use|ens,ern,erns,ers,nur,nurs,nus,ren,rens,res,rue,rues,rune,runes,runs,ruse,sen,ser,sue,suer,uns,ure,ures,urns","ahost|oaths,host,oath,ash,has,hat,hot,oat,sat|ahs,ats,hao,hast,hats,hoa,hoas,hoast,hos,hosta,hots,oast,oats,ohs,sha,shat,sho,shoat,soh,sot,soth,stoa,tao,taos,tas,tash,tho,tosa,tosh","beosy|obeys,obey,boy,sob,soy,yes|bes,bey,beys,bos,boys,bye,byes,bys,obe,obes,obs,oes,ose,oye,oyes,oys,sey,sybo,syboe,sye,yebo,yob,yobs","effor|offer,foe,for,off,ore|eff,erf,fer,fore,fro,froe,orf,orfe,ref,reffo,reo,roe","efnot|often,note,tone,foe,net,not,oft,one,ten,toe,ton|eft,eon,fen,fent,fet,foen,fon,fone,font,nef,tef","eilov|olive,evil,live,love,lie,oil|evo,lei,lev,levo,ole,ovel,veil,vie,vile,viol,vlei,voe,voile,vol,vole","enops|opens,nose,open,pose,one,pen,son|ens,eon,eons,epos,nep,neps,noes,nope,nos,oes,ones,ons,ope,opes,ops,ose,pens,peon,peons,pes,peso,pone,pones,pons,pos,sen,sone,sop","biort|orbit,bit,orb,rib,rob,rot|bio,biro,bito,boi,bor,bort,bot,brio,brit,bro,obi,obit,ort,riot,rit,roti,tiro,tor,tori,trio","deorr|order,rode,ore,red,rod|dero,derro,doe,doer,dor,dore,dorr,err,ode,ord,redo,reo,roe,roed,rore","eortt|otter,ore,rot,toe,tot|ort,reo,ret,roe,rote,rotte,tet,tor,tore,tort,torte,tote,toter,tret,trot","ghotu|ought,tough,gut,hog,hot,hug,hut,out,tug|got,goth,gout,hout,tho,thou,thug,tog,ugh","eortu|outer,route,tour,true,ore,our,out,rot,rut,toe|euro,ort,outre,reo,ret,roe,rote,roue,rout,rue,tor,tore,trou,ure,ute","enosv|ovens,nose,oven,one,son|ens,eon,eons,evo,evos,noes,nos,oes,ones,ons,ose,sen,sev,sone,sov,voe,voes","enorw|owner,wore,new,nor,now,one,ore,owe,own,row,woe,won|enow,eon,ern,oner,ower,owre,ren,reno,reo,rew,rewon,roe,rone,rowen,wen,wero,wone,worn,wren","ackps|packs,pack,ask,cap,sap,spa|asp,caps,cask,kas,pac,pacs,pak,paks,pas,sac,sack,ska","aegps|pages,page,sage,age,ape,gap,gas,pea,peg,sag,sap,sea|ages,ags,apes,apse,asp,eas,gae,gaes,gape,gapes,gaps,gasp,pas,pase,peag,peags,peas,pegs,pes,sae,seg,spa,spae,spag","ailps|pails,pail,sail,slip,lap,lip,pal,sap,sip,spa|ail,ails,ais,alp,alps,als,asp,lapis,laps,las,lias,lipa,lipas,lips,lis,lisp,pais,pali,palis,pals,pas,pia,pial,pias,pila,pis,psi,sai,sal,salp,sial,slap,spail,spial","ainps|pains,pain,snap,span,spin,nap,nip,pan,pin,sap,sip,spa|ain,ains,ais,ani,anis,ans,asp,ins,naps,nas,nipa,nipas,nips,nis,pais,pans,pas,pia,pian,pians,pias,pina,pinas,pins,pis,psi,sai,sain,san,sin,snip,spina","ainpt|paint,pain,ant,apt,nap,nip,pan,pat,pin,pit,tan,tap|ain,ait,ani,anti,inapt,ita,nat,nipa,nit,pant,patin,pia,pian,pina,pint,pinta,pita,tai,tain,tian,tin,tina,tip","aiprs|pairs,pair,air,rap,rip,sap,sip,sir,spa|airs,ais,aris,ars,asp,pais,par,paris,pars,pas,pia,pias,pir,pirs,pis,psi,rai,rais,raps,ras,rasp,ria,rias,rips,risp,sai,sair,sar,sari,spar,sri","aadnp|panda,and,nap,pad,pan|ana,dan,dap,dna,nada,napa,paan,pand","aelnp|panel,plane,lane,lean,leap,pale,pane,plan,ape,lap,nap,pal|ale,alp,ane,ean,elan,lea,lep,nae,nape,neal,neap,nep,pan,pea,peal,pean,pel,pela,pen,penal,plea,plena","aenps|panes,pane,snap,span,ape,nap,pan,pea,pen,sap,sea,spa|ane,anes,ans,apes,apse,asp,aspen,ean,eans,eas,ens,nae,naes,nape,napes,naps,nas,neap,neaps,nep,neps,pans,pas,pase,pean,peans,peas,pens,pes,sae,san,sane,sean,sen,sena,sneap,spae,spane,spean","aeppr|paper,pear,ape,are,ear,era,pea,rap|aper,app,pap,pape,par,pare,parp,pep,per,perp,pre,prep,rappe,reap,rep,repp","akprs|parks,spark,park,ask,rap,sap,spa|ark,arks,ars,asp,kas,ksar,pak,paks,par,pars,pas,raps,ras,rasp,sar,sark,ska,spar","aprst|parts,traps,part,past,star,trap,apt,art,pat,rap,rat,sap|apts,ars,arts,asp,ats,par,pars,pas,pats,prat,prats,pst,raps,rapt,ras,rasp,rats,sar,sat,spa,spar,spart,spat,sprat,stap,strap,tap,taps,tar,tarp,tarps,tars,tas,tsar","aprty|party,part,pray,trap,tray,apt,art,pat,pay,pry,rap,rat|arty,ary,par,paty,prat,praty,pya,pyat,rapt,ray,rya,tap,tar,tarp,tay,try,tryp,yap,yar,yrapt","aapst|pasta,past,apt,pat,sap,sat,spa,tap|aas,apts,asp,atap,ataps,ats,pas,patas,pats,pst,spat,stap,tapa,tapas,taps,tas","apsst|pasts,pass,past,apt,pat,sap,sat,spa,tap|apts,asp,asps,ats,pas,pats,psst,pst,saps,spas,spat,spats,stap,staps,taps,tas,tass","achpt|patch,chat,path,act,apt,cap,cat,hat,pat,tap|ach,caph,cha,chap,chapt,hap,pac,pact,pah,phat,pht,tach","ahpst|paths,past,path,apt,ash,has,hat,pat,sap,sat,spa,tap|ahs,apts,asp,ats,hap,haps,hasp,hast,hats,pah,pahs,pas,pash,pats,phat,pht,pst,sha,shat,spat,stap,staph,taps,tas,tash","aceep|peace,cape,pace,ace,ape,cap,pea|cee,cep,cepe,pac,pec,pee","aekps|peaks,speak,peak,sake,ape,ask,pea,sap,sea,spa|ake,akes,apes,apse,asp,eas,kae,kaes,kas,kea,keas,kep,keps,pak,paks,pas,pase,peas,pes,sae,ska,skep,spae,spake,spek","aelpr|pearl,leap,pale,pear,real,ape,are,ear,era,lap,pal,pea|ale,alp,aper,arle,earl,laer,lar,lare,lea,lear,lep,lepra,lerp,paler,par,pare,parle,peal,pel,pela,per,plea,pre,rale,rap,reap,rep","aeprs|pears,spare,pear,ape,are,ear,era,pea,rap,sap,sea,spa|aper,apers,apes,apres,apse,ares,ars,asp,asper,ears,eas,eras,ers,par,pare,pares,pars,parse,pas,pase,peas,per,pes,prase,pre,presa,raps,ras,rase,rasp,reap,reaps,rep,reps,res,sae,sar,sear,ser,sera,spae,spaer,spar,spear","adelp|pedal,deal,lead,leap,pale,ape,lad,lap,led,pad,pal,pea|ale,alp,aped,dae,dal,dale,dap,del,dep,eld,lade,lea,lep,padle,paled,peal,ped,pel,pela,plea,plead,pled","eelps|peels,sleep,else,peel,see|eel,eels,els,ese,lee,leep,leeps,lees,lep,leps,les,pee,pees,pel,pele,peles,pels,pes,seel,seep,sel,sele,slee,speel","epsst|pests,steps,pest,step,pet,set|ess,est,ests,pes,pets,psst,pst,seps,sept,septs,sets,spet,spets,tes","aelpt|petal,plate,late,leap,pale,tale,tape,ape,apt,ate,eat,lap|ale,alp,alt,elt,eta,lat,lea,leapt,leat,lep,lept,lepta,let,pal,palet,pat,pate,pea,peal,peat,pel,pela,pelt,pelta,pet,plat,plea,pleat,tae,tael,tap,tea,teal,tel,tela,tepa,tepal","ehnop|phone,hope,open,hen,hop,one,pen|eon,hep,hoe,hon,hone,nep,noh,nope,ope,peh,peon,pheon,pho,phon,poh,pone","hoopt|photo,hoop,hop,hot,opt,pot,too,top|hoo,hoot,oho,ooh,oop,oot,pho,phot,pht,poh,poo,pooh,poot,tho,toho,toph,topo","ainop|piano,pain,ion,nap,nip,pan,pin|ain,ani,apo,naoi,nipa,opa,pia,pian,pina,pion,poa,poi","cikps|picks,pick,sick,skip,sip,ski|cis,ick,icks,kip,kips,kis,pic,pics,pis,psi,sic,sik,spick,spik","eiprs|piers,pier,ripe,rise,pie,rip,sip,sir|ers,ire,ires,per,peri,peris,pes,pies,pir,pirs,pis,pise,pre,pries,prise,psi,rei,reis,rep,reps,res,ripes,rips,risp,sei,seir,ser,sipe,sire,speir,spie,spier,spire,sri","eilps|piles,pile,slip,lie,lip,pie,sip|els,isle,lei,leis,lep,leps,les,lies,lipe,lips,lis,lisp,pel,pels,pes,pies,pis,pise,plie,plies,psi,sei,seil,sel,sile,sipe,slipe,speil,spie,spiel,spile","illps|pills,spill,pill,slip,ill,lip,sip|ills,lips,lis,lisp,pis,psi,sill","ilopt|pilot,plot,lip,lit,lot,oil,opt,pit,pot,tip,top|lipo,lop,loti,poi,pol,polt,til,toil,topi","chinp|pinch,chin,chip,inch,hip,nip,pin|chi,hic,hin,ich,phi,pic","einps|pines,pine,spin,nip,pen,pie,pin,sip|ens,ins,nep,neps,nie,nies,nips,nis,pein,peins,peni,pens,pes,pies,pins,pis,pise,psi,sei,sen,sien,sin,sine,sipe,snip,snipe,spie,spine","acelp|place,cape,clap,lace,leap,pace,pale,ace,ape,cap,lap,pal|ale,alec,alp,cal,calp,caple,cel,cep,lac,lea,lep,pac,pea,peal,pec,pel,pela,plea","ailnp|plain,pail,pain,plan,lap,lip,nap,nip,pal,pan,pin|ail,ain,alp,ani,anil,lain,lapin,lin,lipa,nail,nil,nipa,pali,pia,pial,pian,pila,pina","alnps|plans,plan,snap,span,lap,nap,pal,pan,sap,spa|alp,alps,als,ans,asp,laps,las,naps,nas,pals,pans,pas,sal,salp,san,slap","alnpt|plant,plan,ant,apt,lap,nap,pal,pan,pat,tan,tap|alp,alt,lant,lat,nat,pant,plat","alpsy|plays,play,lap,lay,pal,pay,ply,sap,say,sly,spa,spy|alp,alps,als,asp,ays,laps,las,lays,pals,palsy,paly,pas,pays,pya,pyas,sal,salp,slap,slay,spay,splay,spyal,yap,yaps,yas","lopst|plots,lost,plot,post,slot,spot,stop,lot,opt,pot,top|lop,lops,los,lots,ops,opts,pol,pols,polt,polts,pos,pots,pst,slop,sol,sop,sot,tops","lopsw|plows,plow,slow,low,owl,sow|lop,lops,los,lowp,lowps,lows,ops,owls,pol,pols,pos,pow,pows,slop,sol,sop,sowl,sowp,swop,wos","emops|poems,poem,pose,some,mop|emo,emos,ems,epos,mes,moe,moes,mope,mopes,mops,mos,mose,oes,oms,ope,opes,ops,ose,pes,peso,pom,pome,pomes,poms,pos,som,sop","eopst|poets,pest,poet,pose,post,spot,step,stop,opt,pet,pot,set|epos,est,estop,oes,ope,opes,ops,opts,ose,pes,peso,pesto,pets,pos,pote,potes,pots,pst,sept,sop,sot,spet,stoep,stope,tes,toe,toes,top,tope,topes,tops,tose","inopt|point,into,ion,nip,not,opt,pin,pit,pot,tin,tip,ton|nit,oint,pinot,pint,pinto,pion,piton,poi,pont,potin,top,topi","alopr|polar,lap,oar,pal,pro,rap|alp,apo,lar,lop,lor,opa,opal,ora,oral,par,parol,poa,pol,poral,prao,proa","elops|poles,slope,lose,pole,pose,sole|elops,els,epos,lep,leps,les,lop,lope,lopes,lops,los,oes,ole,oles,olpe,olpes,ope,opes,ops,ose,pel,pels,pes,peso,pol,pols,pos,sel,sloe,slop,sol,sop","dnops|ponds,pond,nod,pod,sod,son|don,dons,dop,dops,dos,dso,nods,nos,ods,ons,ops,pods,pons,pos,snod,sop,spod","chopr|porch,chop,crop,hop,pro|cop,cor,hoc,och,orc,pho,poh,rho,roc,roch","oprst|ports,sport,port,post,sort,spot,stop,opt,pot,pro,rot,top|ops,opts,ors,ort,orts,pos,pots,pros,prost,pst,rost,rots,sop,sot,strop,tops,tor,tors,trop","opsst|posts,spots,stops,post,spot,stop,opt,pot,top|ops,opts,pos,poss,pots,psst,pst,sop,sops,sos,sot,sots,tops,toss","oprsu|pours,pour,soup,sour,our,pro|ops,opus,ors,ours,ous,pos,pros,pur,purs,pus,roup,roups,sop,sou,spur,sup,upo,ups,urp,urps","eoprw|power,rope,wore,ore,owe,pro,row,woe|ope,ower,owre,per,pew,pore,pow,pre,prow,reo,rep,repo,rew,roe,wero","aprsy|prays,spray,pray,pay,pry,rap,ray,sap,say,spa,spy,yap|ars,arsy,ary,asp,ays,par,pars,pas,pays,prys,pya,pyas,raps,ras,rasp,raspy,rays,rya,ryas,sar,spar,spay,spry,yaps,yar,yas","ceipr|price,pier,rice,ripe,ice,pie,rip|cep,cire,crip,cripe,epic,eric,icer,ire,pec,per,perc,peri,pic,pice,pir,pre,rec,rei,rep","deipr|pride,drip,pier,ride,ripe,dip,pie,red,rid,rip|dei,dep,dire,ide,ire,ired,ped,per,peri,pied,pir,pre,pried,redip,rei,rep,riped","eiprz|prize,pier,ripe,pie,rip,zip|ire,per,peri,pir,pize,pre,prez,rei,rep,rez,riz,zep","dopru|proud,drop,pour,our,pod,pro,rod|dop,dor,dorp,doup,dour,duo,dup,duro,ord,oud,prod,pud,pudor,pur,roup,rud,udo,updo,upo,urd,urp","eprsu|purse,super,pure,sure,user,use|ers,per,pes,pre,puer,pur,pures,purs,pus,rep,reps,res,rue,rues,ruse,ser,sprue,spue,spur,sue,suer,sup,supe,ups,ure,ures,urp,urps","iqstu|quits,quit,suit,its,sit|qis,quist,situ,squit,sui,suq,tis,tui,tuis,utis,uts","ackrs|racks,rack,arc,ask,car|arcs,ark,arks,ars,cark,carks,cars,cask,kas,ksar,ras,sac,sack,sar,sark,scar,ska","adior|radio,raid,road,aid,air,oar,rid,rod|ado,ard,arid,aroid,dari,dor,oda,ora,orad,ord,rad,rai,ria,riad","afrst|rafts,fast,raft,star,art,far,fat,rat,sat,tar|aft,arf,arfs,ars,arts,ats,fars,fart,farts,fas,fats,fra,fras,frat,frats,ras,rats,saft,sar,tars,tas,tsar","adirs|raids,raid,said,aid,air,rid,sad,sir|ads,aids,airs,ais,ard,ards,arid,aris,ars,dais,dari,daris,das,dis,disa,ids,rad,rads,rai,rais,ras,ria,riad,rias,rids,sadi,sai,sair,sar,sard,sari,sida,sri","ailrs|rails,rail,sail,air,sir|ail,ails,airs,ais,als,aril,arils,aris,ars,lair,lairs,lar,lari,laris,lars,las,liar,liars,lias,lira,liras,lis,rai,rais,ras,ria,rial,rials,rias,sai,sair,sal,sar,sari,sial,sri","ainrs|rains,rain,air,ran,sir|ain,ains,airn,airns,airs,ais,ani,anis,ans,aris,ars,ins,naris,nas,nis,rai,rais,rani,ranis,ras,ria,rias,rin,rins,rna,sai,sain,sair,san,sar,sari,sarin,sin,snar,sri","ainry|rainy,rain,yarn,air,any,ran,ray|ain,airn,airy,ani,ary,ayin,nary,nay,rai,rani,ria,rin,rna,rya,yar,yin","aeirs|raise,rise,air,are,ear,era,sea,sir|aesir,airs,ais,ares,aris,arise,ars,ears,eas,eras,ers,ire,ires,rai,rais,ras,rase,rei,reis,res,ria,rias,sae,sai,sair,sar,sari,sear,sei,seir,ser,sera,serai,sire,sri","aekrs|rakes,rake,sake,are,ask,ear,era,sea|ake,akes,ares,ark,arks,ars,asker,ears,eas,eras,erk,erks,ers,eskar,kae,kaes,kas,kea,keas,kesar,ksar,ras,rase,reak,reaks,res,sae,saker,sar,sark,sear,ser,sera,serk,ska,sker","amprs|ramps,ramp,arm,map,ram,rap,sap,spa|amp,amps,arms,ars,asp,maps,mar,mars,mas,pam,pams,par,pars,pas,pram,prams,rams,raps,ras,rasp,sam,samp,sar,sma,spam,spar","achnr|ranch,arch,arc,can,car,ran|ach,carn,cha,char,cran,han,harn,nach,nah,narc,rach,rah,rna","aknrs|ranks,rank,sank,ask,ran|ans,ark,arks,ars,kan,kans,karn,karns,kas,knar,knars,krans,ksar,nark,narks,nas,ras,rna,san,sar,sark,ska,skran,snar,snark","adipr|rapid,drip,paid,pair,raid,aid,air,dip,pad,rap,rid,rip|ard,arid,dap,dari,drap,padi,padri,par,pard,pardi,pia,pir,prad,rad,rai,ria,riad","aerst|rates,tears,east,rate,rest,seat,star,tear,are,art,ate,ear|ares,aret,arets,ars,arts,aster,ates,ats,ears,earst,eas,eat,eats,era,eras,ers,erst,est,eta,etas,ras,rase,rat,rats,reast,res,resat,ret,rets,sae,sar,sat,sate,sea,sear,ser,sera,set,seta,stare,strae,tae,taes,tar,tare,tares,tars,tas,tase,taser,tea,teas,teras,tes,tres,tsar","acehr|reach,ache,acre,arch,care,each,hear,race,ace,arc,are,car|acer,ach,cha,char,chare,che,cher,ear,ech,era,hae,hare,her,rach,rache,rah,rec,reh,rhea","adery|ready,dare,dear,read,yard,year,are,day,dry,dye,ear,era|adry,aery,ard,ared,ary,aye,ayre,dae,deary,deray,dey,dray,drey,dyer,eard,eyra,rad,rade,ray,rayed,red,rya,rye,yad,yae,yar,yare,yea,yead,yeard,yer,yerd","aerrs|rears,rare,rear,are,ear,era,sea|ares,ars,ears,eas,eras,err,errs,ers,rares,ras,rase,raser,res,sae,sar,sear,ser,sera,serr","aelrx|relax,real,are,axe,ear,era|ale,arle,axel,axle,earl,laer,lar,lare,lax,laxer,lea,lear,lex,rale,rax,rex","enrst|rents,nest,rent,rest,sent,net,set,ten|ens,ern,erns,ers,erst,est,nerts,nets,ren,rens,res,ret,rets,sen,ser,sten,stern,tens,tern,terns,tes,tres","deirs|rides,ride,rise,side,red,rid,sir|dei,desi,dire,dis,dries,eds,ers,ide,ides,ids,ire,ired,ires,reds,rei,reis,res,resid,rids,sed,sei,seir,ser,sider,sire,sired,sri","degir|ridge,grid,ride,dig,red,rid,rig|deg,dei,dire,dirge,dreg,erg,ged,ger,gid,gie,gied,gird,gride,ide,ire,ired,reg,rei","ikrss|risks,kiss,risk,sir,ski|irk,irks,kir,kirs,kis,kris,sik,sirs,sis,skis,sri,sris","ikrsy|risky,risk,sir,ski,sky|irk,irks,kir,kirs,kis,kris,sik,skry,skyr,sri,yirk,yirks","adors|roads,road,oar,rod,sad,sod|ado,ados,ads,ard,ards,ars,das,dor,dors,dorsa,dos,dosa,dso,oars,oda,odas,ods,ora,orad,ord,ords,ors,osar,rad,rads,ras,rods,sado,sar,sard,sarod,soar,soda,sora,sord,sorda","aorst|roast,sort,star,art,oar,oat,rat,rot,sat,tar|ars,arts,ats,oars,oast,oats,ora,ors,ort,orts,osar,ras,rato,ratos,rats,rost,rota,rotas,rots,sar,soar,sora,sorta,sot,stoa,tao,taos,taro,taros,tars,tas,tor,tora,toras,tors,tosa,tsar","binor|robin,born,iron,bin,ion,nor,orb,rib,rob|bio,biro,boi,bon,bor,brin,brio,bro,inorb,inro,nib,nob,noir,nori,obi,rin,roin","boort|robot,boot,root,orb,rob,rot,too|boo,boor,bor,bort,bot,bro,broo,obo,oor,oot,ort,roo,roto,tor,toro","elors|roles,lose,role,rose,sole,sore,ore|els,eorl,eorls,eros,ers,les,lor,lore,lores,los,oes,ole,oles,ores,orle,orles,ors,ose,reo,reos,res,roe,roes,sel,ser,sloe,sol,soler,sorel","oorst|roots,root,sort,rot,too|oor,oos,oot,oots,ors,ort,orts,roo,roos,roost,rost,roto,rotos,rots,soot,sot,stoor,tor,toro,toros,tors,torso","eoprs|ropes,pose,rope,rose,sore,ore,pro|epos,eros,ers,oes,ope,opes,ops,ores,ors,ose,per,pes,peso,pore,pores,pos,poser,pre,pros,prose,reo,reos,rep,repo,repos,reps,res,roe,roes,ser,sop,spore","eorss|roses,sores,rose,sore,ore|eros,ers,ess,oes,ores,ors,ose,oses,reo,reos,res,roe,roes,ser,sers,sos","ghoru|rough,hour,hog,hug,our,rug|gor,gur,org,rho,ugh","dnoru|round,nod,nor,our,rod,run,urn|don,dor,doun,dour,dun,duo,durn,duro,nur,nurd,ord,oud,ourn,rud,rund,udo,udon,undo,urd","elrsu|rules,rule,sure,user,use|els,ers,les,leu,lues,lur,lure,lures,lurs,luser,res,rue,rues,ruse,sel,ser,slue,slur,sue,suer,ule,ules,ure,ures","rstuy|rusty,rust,rut,sty,try|ruts,ryu,ryus,uts,yurt,yurts,yus","adlsy|sadly,lady,day,lad,lay,sad,say,sly|ads,als,ays,dal,dals,das,days,lads,las,lays,sal,slay,yad,yads,yald,yas","aelss|sales,seals,less,sale,seal,sea|ale,ales,als,eas,els,ess,las,lase,lases,lass,lea,leas,les,sae,sal,sals,salse,seas,sel,sels,slae,slaes","alsty|salty,last,salt,stay,lay,sat,say,sly,sty|als,alt,alts,ats,ays,las,lat,lats,lays,sal,slat,slaty,slay,tas,tay,tays,yas","adnsy|sandy,sand,and,any,day,sad,say|ads,ands,ans,ays,dan,dans,das,days,dna,nas,nay,nays,nyas,nys,san,sdayn,sny,syn,synd,yad,yads,yas","aessv|saves,vases,save,vase,sea|ave,aves,eas,ess,sae,sav,savs,seas,sev,sevs,vae,vaes,vas","censt|scent,nest,sent,net,set,ten|cens,cent,cents,ens,est,nets,sec,sect,sen,sten,tec,tecs,tens,tes","costu|scout,cost,cot,cut,out|cos,cots,cuts,ous,oust,outs,scot,scut,soc,sot,sou,sout,toc,tocs,uts","aemss|seams,mess,same,seam,sea|ame,eas,ems,ess,mae,maes,mas,mase,mases,mass,masse,mes,mesa,mesas,sae,sam,sames,sams,seas,sma","aesst|seats,east,seat,ate,eat,sat,sea,set,tea|asset,ates,ats,eas,easts,eats,ess,est,ests,eta,etas,sae,sate,sates,seas,seta,sets,tae,taes,tas,tase,tases,tass,tasse,teas,tes","eensv|seven,even,seen,eve,see|een,eevn,eevns,ene,enes,ens,ese,esne,evens,eves,nee,neve,neves,sen,sene,sev,snee,vee,vees","aehks|shake,sake,ash,ask,has,sea,she|ahs,ake,akes,eas,ehs,hae,haes,hake,hakes,hask,hes,kae,kaes,kas,kea,keas,kesh,sae,sha,shea,ska","ahkrs|shark,rash,ash,ask,has|ahs,ark,arks,ars,hark,harks,hask,kas,ksar,rah,rahs,ras,sar,sark,sha,ska","eehst|sheet,these,see,set,she,the|ehs,ese,est,eth,ethe,eths,hes,hest,het,hete,hets,shet,stee,tee,tees,tes,thee","hipss|ships,ship,hip,his,sip|hips,hiss,ish,phi,phis,pis,pish,psi,psis,sips,sis","hirst|shirt,stir,this,his,hit,its,sir,sit|hist,hits,ish,rit,rits,shir,shri,sihr,sith,sri,thir,tis","horst|short,host,sort,hot,rot|hors,horst,hos,hots,ohs,ors,ort,orts,rho,rhos,rost,rots,sho,soh,sot,soth,tho,thro,tor,tors,tosh","hostu|shout,south,host,shut,hot,hut,out|hos,hots,hout,houts,huso,huts,ohs,ous,oust,outs,sho,soh,sot,soth,sou,sout,tho,thou,thous,thus,tosh,tush,uts","hnosw|shown,show,snow,how,now,own,son,sow,who,won|hon,hons,hos,hows,noh,nos,nosh,nows,ohs,ons,owns,sho,soh,sown,wons,wos","hossw|shows,show,how,sow,who|hos,hoss,hows,ohs,sho,soh,sohs,sos,sows,wos","ghist|sight,sigh,this,his,hit,its,sit|ghi,ghis,gis,gist,git,gits,hist,hits,ish,sig,sith,thig,thigs,tig,tigs,tis","iknss|sinks,skins,kiss,sink,skin,ink,kin,ski|inks,ins,kins,kis,nis,sik,sin,sins,sis,skis","eisst|sites,site,its,set,sit,tie|ess,est,ests,sei,seis,sets,sies,sis,sist,sits,stie,sties,tes,ties,tis","istxy|sixty,its,sit,six,sty|tis,tix,xis,xyst,xysti","aekst|skate,takes,east,sake,seat,take,task,ask,ate,eat,sat,sea|ake,akes,ates,ats,eas,eats,est,eta,etas,kae,kaes,kas,kat,kats,kea,keas,kest,ket,keta,ketas,kets,sae,sate,sekt,set,seta,ska,skat,sket,stake,steak,tae,taes,tak,taks,tas,tase,tea,teak,teaks,teas,tes,tsk","ikpss|skips,kiss,skip,sip,ski|kip,kips,kis,pis,psi,psis,sik,sips,sis,skis,spik,spiks","ikrst|skirt,risk,stir,its,kit,sir,sit,ski|irk,irks,kir,kirs,kis,kist,kits,kris,rit,rits,sik,skit,sri,stirk,tik,tis,tsk","deils|slide,side,sled,slid,led,lid,lie|dei,deil,deils,del,deli,delis,dels,desi,diel,dis,eds,eild,eilds,eld,elds,els,ide,ides,idle,idles,ids,isle,isled,lei,leis,les,lids,lied,lies,lis,sed,sei,seil,sel,seld,sidle,sild,sile","losst|slots,loss,lost,slot,lot|los,lots,sol,sols,sos,sot,sots,toss","lossw|slows,loss,slow,low,owl,sow|los,lows,owls,sol,sols,sos,sowl,sowls,sows,wos","amrst|smart,mast,star,arm,art,mat,ram,rat,sat,tar|arms,ars,arts,ats,mar,mars,mart,marts,mas,mats,rams,ras,rats,sam,sar,sma,tam,tams,tars,tas,tram,trams,tsar","ackns|snack,sank,scan,ask,can|ans,cans,cask,kan,kans,kas,nas,sac,sack,san,ska","aekns|snake,sneak,sake,sank,ask,sea|ake,akes,ane,anes,ans,ean,eans,eas,ens,kae,kaes,kan,kane,kanes,kans,kas,kea,keas,ken,kens,nae,naes,nas,nek,neks,sae,san,sane,sean,sen,sena,ska,skean,sken","anpss|snaps,spans,pass,snap,span,nap,pan,sap,spa|ans,asp,asps,naps,nas,pans,pas,san,sans,saps,spas","nossw|snows,snow,now,own,son,sow,won|nos,nows,ons,owns,sons,sos,sown,sows,wons,wos","noswy|snowy,snow,now,own,son,sow,soy,won|nos,nosy,nows,nowy,noy,noys,nys,ons,ony,owns,oys,sny,sown,swy,syn,wons,wos,wyn,wyns,yon,yow,yows","aopss|soaps,pass,soap,sap,spa|apo,apos,apso,apsos,asp,asps,opa,opas,ops,ossa,pas,poa,poas,pos,poss,psoas,saps,sop,sops,sos,spas","dilos|solid,slid,soil,sold,lid,oil,old,sod|diol,diols,dis,dol,dols,dos,dso,idol,idols,ids,ios,iso,lido,lidos,lids,lis,lod,lods,loid,loids,los,ods,oils,ois,olds,olid,sild,silo,sloid,sol,soldi,soli","dnosu|sound,nod,sod,son,sun|don,dons,dos,doun,dso,dun,duns,duo,duos,nods,nodus,nos,nous,nus,ods,ons,onus,oud,ouds,ous,snod,sou,sud,udo,udon,udons,udos,uds,undo,undos,uns","denps|spend,send,den,end,pen|dens,dep,deps,eds,ends,ens,ned,neds,nep,neps,ped,peds,pend,pends,pens,pes,sed,sen,sned,sped","enpst|spent,nest,pest,sent,step,net,pen,pet,set,ten|ens,est,nep,neps,nets,pens,pent,pents,pes,pets,pst,sen,sept,spet,sten,tens,tes","inpss|spins,spin,nip,pin,sip|ins,nips,nis,pins,pis,psi,psis,sin,sins,sips,sis,snip,snips","ackst|stack,cast,task,act,ask,cat,sat|acts,ats,cask,cats,kas,kat,kats,sac,sack,scat,ska,skat,tack,tacks,tak,taks,tas,tsk","airst|stair,star,stir,air,art,its,rat,sat,sir,sit,tar|airs,airt,airts,ais,ait,aits,aris,ars,arti,artis,arts,astir,ats,ita,itas,rai,rais,rait,raits,ras,rats,ria,rias,rit,rits,sai,sair,sar,sari,sati,sitar,sri,stria,tai,tais,tars,tarsi,tas,tiar,tiars,tis,tsar","ampst|stamp,mast,past,apt,map,mat,pat,sap,sat,spa,tap|amp,amps,apts,asp,ats,maps,mas,mats,pam,pams,pas,pats,pst,sam,samp,sma,spam,spat,stap,tam,tamp,tamps,tams,taps,tas","adnst|stand,sand,and,ant,sad,sat,tan|ads,ands,ans,ants,ats,dan,dans,dant,dants,das,dna,nas,nat,nats,san,sant,tad,tads,tans,tas","arsst|stars,star,art,rat,sat,tar|ars,arts,ats,ras,rats,sar,sars,tars,tas,tass,trass,tsar,tsars","arstt|start,star,art,rat,sat,tar|ars,arts,ats,att,ras,rats,sar,stat,tars,tart,tarts,tas,tat,tats,trat,trats,tsar","aestt|state,taste,east,seat,test,ate,eat,sat,sea,set,tea|ates,ats,att,eas,eats,est,eta,etas,etat,etats,sae,sate,seta,sett,stat,stet,tae,taes,tas,tase,tat,tate,tates,tats,teas,teat,teats,tes,testa,tet,tets","assty|stays,stay,sat,say,sty|ats,ays,says,sayst,tas,tass,tay,tays,yas","eelst|steel,else,let,see,set|eel,eels,els,elt,elts,ese,est,lee,lees,leet,leets,les,lest,lets,seel,sel,sele,slee,sleet,stee,stele,tee,teel,teels,tees,tel,tele,teles,tels,tes","eepst|steep,pest,step,pet,see,set|ese,est,pee,pees,pes,pets,pst,seep,sept,spet,stee,tee,tees,tes","emsst|stems,mess,stem,met,set|ems,ess,est,ests,mes,mets,sets,tems,tes","esstw|stews,wests,stew,west,set,sew,wet|ess,est,ests,ewt,ewts,sets,sews,tes,tew,tews,wets","cikst|stick,ticks,sick,tick,its,kit,sit,ski|cis,cist,cit,cits,ick,icks,kis,kist,kits,sic,sik,skit,tic,tics,tik,tis,tsk","illst|still,tills,list,till,ill,its,lit,sit|ills,lilt,lilts,lis,lits,sill,silt,slit,til,tils,tis","ginst|sting,sign,sing,its,sit,tin|gins,gis,gist,git,gits,ing,ings,ins,nis,nit,nits,sig,sin,snig,snit,tig,tigs,ting,tings,tins,tis","irsst|stirs,stir,its,sir,sit|rit,rits,sirs,sis,sist,sits,sri,sris,tis","loost|stool,tools,lost,slot,tool,lot,too|loo,loos,loot,loots,los,loto,lotos,lots,oos,oot,oots,sol,solo,sool,soot,sot,sotol","eorst|store,rest,rose,sore,sort,ore,rot,set,toe|eros,ers,erst,est,estro,oes,ores,ors,ort,orts,ose,reo,reos,res,resto,ret,rets,roe,roes,roset,rost,rote,rotes,rots,ser,sot,tes,toes,tor,tore,tores,tors,torse,tose,tres","orsty|story,rosy,sort,rot,soy,sty,toy,try|ors,ort,orts,oys,rost,rots,ryot,ryots,sot,stroy,tor,tors,tory,toys,troy,troys,tyro,tyros","eostv|stove,votes,vest,vote,set,toe,vet|est,evo,evos,oes,ose,sev,sot,sov,tes,toes,tose,veto,vets,voe,voes","arstw|straw,star,art,rat,raw,sat,saw,tar,war,was|ars,arts,ats,ras,rats,raws,sar,staw,swart,swat,tars,tas,taw,taws,tsar,twa,twas,wars,warst,wart,warts,wast,wat,wats","iprst|strip,trips,stir,trip,its,pit,rip,sip,sir,sit,tip|pir,pirs,pis,pits,psi,pst,rips,ript,risp,rit,rits,spirt,spit,sprit,sri,stirp,tips,tis","agrsu|sugar,gas,rag,rug,sag|ags,argus,ars,gar,gars,gau,gaur,gaurs,gaus,guar,guars,gur,gurs,gus,rags,ragu,ras,ruga,rugs,rusa,sar,sau,sug,sura,ugs,ursa","ampsw|swamp,swap,map,paw,sap,saw,spa,was|amp,amps,asp,maps,mas,maw,maws,pam,pams,pas,paws,sam,samp,sma,spam,spaw,swam,wap,waps,wasm,wasp","apssw|swaps,pass,swap,paw,sap,saw,spa,was|asp,asps,pas,paws,saps,saws,spas,spaw,spaws,wap,waps,wasp,wasps","eestw|sweet,stew,west,ewe,see,set,sew,wet|eew,ese,est,ewes,ewt,ewts,stee,swee,tee,tees,tes,tew,tews,twee,wee,wees,weest,weet,weets,wets","epstw|swept,pest,step,stew,west,pet,set,sew,wet|est,ewt,ewts,pes,pets,pew,pews,pst,sept,spet,spew,tes,tew,tews,twp,wept,wets","fistw|swift,fist,fit,its,sit,wit|fits,ifs,sif,sift,tis,wis,wist,wits","ginsw|swing,wings,sign,sing,wing,wig,win|gins,gis,ing,ings,ins,nis,sig,sin,snig,swig,wigs,wins,wis","abelt|table,able,beat,belt,late,tale,ate,bat,bet,eat,lab,let|abet,ablet,alb,albe,ale,alt,bael,bal,bale,bate,beal,bel,beta,blae,blat,blate,bleat,blet,elt,eta,lat,lea,leat,tab,tae,tael,tea,teal,tel,tela","ailst|tails,last,list,sail,salt,tail,its,lit,sat,sit|ail,ails,ais,ait,aits,alist,alit,als,alt,alts,ats,ita,itas,las,lat,lati,lats,lias,lis,litas,lits,sai,sal,sati,sial,silt,slat,slit,tai,tais,tali,tas,til,tils,tis","aklst|talks,last,salt,talk,task,ask,sat|als,alt,alts,ats,kas,kat,kats,las,lat,lats,sal,ska,skat,slat,stalk,tak,taks,tas,tsk","aknst|tanks,sank,tank,task,ant,ask,sat,tan|ans,ants,ats,kan,kans,kant,kants,kas,kat,kats,nas,nat,nats,san,sant,ska,skat,stank,tak,taks,tans,tas,tsk","aepst|tapes,east,past,pest,seat,step,tape,ape,apt,ate,eat,pat|apes,apse,apts,asp,ates,ats,eas,eats,est,eta,etas,pas,pase,paste,pate,pates,pats,pea,peas,peat,peats,pes,pet,pets,pst,sae,sap,sat,sate,sea,sept,septa,set,seta,spa,spae,spat,spate,speat,spet,stap,tae,taes,tap,taps,tas,tase,tea,teas,tepa,tepas,tes","aistx|taxis,taxi,its,sat,sit,six|ais,ait,aits,ats,axis,ita,itas,sai,sati,sax,tai,tais,tas,tax,tis,tix,xis","aceht|teach,ache,chat,each,heat,ace,act,ate,cat,eat,hat,tea|ach,cate,cha,che,cheat,eath,ech,echt,eta,etch,eth,hae,haet,het,tace,tach,tache,tae,tec,tech,thae,the,theca","ellst|tells,sell,tell,let,set|ell,ells,els,elt,elts,est,les,lest,lets,sel,stell,tel,tels,tes","denst|tends,nest,send,sent,tend,den,end,net,set,ten|dens,dent,dents,eds,ends,ens,est,ned,neds,nets,sed,sen,sned,sted,sten,stend,ted,teds,tens,tes","enstt|tents,nest,sent,tent,test,net,set,ten|ens,est,nets,nett,netts,sen,sett,sten,stent,stet,tens,tes,tet,tets","emrst|terms,rest,stem,term,met,set|ems,erm,ers,erst,est,mes,mets,rem,rems,res,ret,rets,ser,tems,tes,trem,trems,tres","ahknt|thank,tank,than,ant,hat,tan|ankh,han,hank,hant,kan,kant,kat,khan,khat,nah,nat,nth,tak,tanh","ehirt|their,hire,tire,her,hit,the,tie|eth,heir,het,hie,ire,ither,reh,rei,ret,rit,rite,tehr,thir,tier,trie","eehrt|there,three,here,tree,her,the|ere,eth,ethe,ether,het,hete,ree,reh,ret,rete,tee,teer,tehr,thee","hiknt|think,hint,knit,thin,hit,ink,kin,kit,tin|hin,khi,kith,nit,nth,tik,tink","dhirt|third,dirt,hid,hit,rid|dit,rit,thir,thrid,tid","ehost|those,hose,host,shoe,hot,set,she,the,toe|ehs,est,eth,ethos,eths,hes,hest,het,hets,hoe,hoes,hos,hote,hots,oes,ohs,ose,shet,sho,shote,soh,sot,soth,tes,tho,toes,tose,tosh","hortw|throw,worth,hot,how,rot,row,tow,two,who|ort,owt,rho,rowt,rowth,tho,thro,tor,trow,whort,whot,wort,wot,wroth","bhmtu|thumb,but,hub,hum,hut,tub|bhut,bum,mut,tum","egirt|tiger,tire,get,rig,tie|erg,geit,ger,gert,gie,girt,git,gite,grit,ire,reg,rei,ret,rit,rite,teg,tier,tig,tige,trie,trig","eilst|tiles,list,site,tile,its,let,lie,lit,set,sit,tie|els,elt,elts,est,isle,islet,istle,lei,leis,les,lest,lets,lies,lis,lite,lites,lits,sei,seil,sel,sile,silt,slit,stie,stile,teil,teils,tel,tels,tes,ties,til,tils,tis","deirt|tired,tried,diet,dirt,ride,tide,tire,red,rid,tie|dei,dire,dit,dite,edit,ide,ire,ired,rei,ret,rit,rite,ted,tid,tied,tier,tride,trie","eirst|tires,rest,rise,site,stir,tire,its,set,sir,sit,tie|ers,erst,est,ire,ires,rei,reis,reist,res,resit,ret,rets,rit,rite,rites,rits,sei,seir,ser,sire,sri,stie,tes,tier,tiers,ties,tis,tres,trie,tries","eiltt|title,tile,let,lie,lit,tie|elt,lei,lite,teil,tel,telt,tet,til,tilt,tite","adost|toads,toad,dot,oat,sad,sat,sod|ado,ados,ads,ats,das,dato,datos,doat,doats,dos,dosa,dost,dots,dso,oast,oats,oda,odas,ods,sado,soda,sot,stoa,tad,tads,tao,taos,tas,tod,tods,tosa","adoty|today,toad,day,dot,oat,toy|ado,dato,doat,doty,doy,oaty,oda,tad,tao,tay,toady,tod,tody,yad,yod","eknot|token,knot,note,tone,net,not,one,ten,toe,ton|eon,ken,keno,kent,ket,keto,kon,nek,oke,tonk","ciopt|topic,cot,opt,pit,pot,tip,top|cit,cito,coit,cop,optic,otic,pic,picot,poi,tic,toc,topi","chotu|touch,cot,cut,hot,hut,out|chou,chout,chut,coth,couth,hoc,hout,och,ouch,tho,thou,toc","orstu|tours,rust,sort,sour,tour,our,out,rot,rut|ors,ort,orts,ours,ous,oust,outs,rost,rots,roust,rout,routs,ruts,sot,sou,sout,stour,sutor,tor,tors,torus,trou,uts","elotw|towel,let,lot,low,owe,owl,toe,tow,two,wet,woe|elt,ewt,lew,lote,lowe,lowt,ole,owlet,owt,tel,tew,tole,welt,wot","eortw|tower,wrote,wore,ore,owe,rot,row,toe,tow,two,wet,woe|ewt,ort,ower,owre,owt,reo,ret,rew,roe,rote,rowt,tew,tor,tore,trew,trow,twoer,wero,wert,wort,wot","nostw|towns,snow,town,not,now,own,son,sow,ton,tow,two,won|nos,nows,nowt,nowts,ons,onst,owns,owt,owts,snot,sot,sown,stow,stown,swot,tons,tows,twos,wons,wont,wonts,wos,wost,wot,wots","ackrt|track,cart,rack,act,arc,art,car,cat,rat,tar|ark,cark,kart,kat,tack,tak","adert|trade,dare,dart,date,dear,rate,read,tear,are,art,ate,ear|ard,ared,aret,dae,dater,derat,drat,eard,eat,era,eta,rad,rade,rat,rated,red,ret,tad,tae,taed,tar,tare,tared,tea,tead,ted,trad,tread","ailrt|trail,rail,tail,air,art,lit,rat,tar|ail,airt,ait,alit,alt,aril,arti,ita,lair,lar,lari,lat,lati,liar,liart,lira,rai,rait,ria,rial,rit,tai,tali,tiar,til,tirl,trial","ainrt|train,rain,air,ant,art,ran,rat,tan,tar,tin|ain,airn,airt,ait,ani,anti,arti,ita,nat,nit,rai,rait,rani,rant,ria,riant,rin,rit,rna,tai,tain,tarn,tian,tiar,tina,trin","arsty|trays,star,stay,tray,art,rat,ray,sat,say,sty,tar,try|ars,arsy,arts,artsy,arty,ary,ats,ays,ras,rats,rays,rya,ryas,sar,satyr,stray,tars,tas,tay,tays,tsar,yar,yas","aertt|treat,rate,tear,are,art,ate,ear,eat,era,rat,tar,tea|aret,att,eta,etat,ret,tae,tare,tart,tat,tate,tater,teat,tet,tetra,trat,tret","eerst|trees,rest,tree,see,set|ere,eres,ers,erst,ese,est,ester,ree,rees,reest,res,reset,ret,rete,retes,rets,seer,ser,sere,stee,steer,stere,tee,teer,teers,tees,teres,terse,tes,tres","imrst|trims,mist,stir,trim,its,rim,sir,sit|ism,mir,mirs,mis,rims,rit,rits,sim,smir,smit,sri,stim,strim,tis","knrtu|trunk,turn,nut,run,rut,urn|knur,knut,nur,runt,tun,turk","bestu|tubes,best,tube,bet,bus,but,set,sub,tub,use|bes,bets,bust,bute,butes,buts,est,stub,sue,suet,tes,tubs,ute,utes,uts","ilptu|tulip,lip,lit,pit,put,tip|litu,piu,plu,ptui,pul,puli,til,tui,tup,uplit","enstu|tunes,nest,sent,tune,net,nut,set,sun,ten,use|ens,est,nets,nus,nuts,sen,sten,stun,sue,suent,suet,tens,tes,tun,tuns,uns,unset,ute,utes,uts","nrstu|turns,rust,turn,nut,run,rut,sun,urn|nur,nurs,nus,nuts,runs,runt,runts,ruts,stun,tun,tuns,uns,urns,uts","ceitw|twice,ice,tie,wet,wit|cit,cite,etic,ewt,tec,tew,tic,tice,wice,wite","instw|twins,twin,its,sit,tin,win,wit|ins,nis,nit,nits,sin,snit,tins,tis,wins,wis,wist,wits","epsty|types,pest,step,type,pet,set,spy,sty,yes,yet|espy,est,pes,pesty,pets,pst,pye,pyes,pyet,pyets,sept,sey,spet,stey,stye,sye,sype,tes,tye,tyes,yep,yeps,yest","denru|under,dune,rude,den,due,end,red,run,urn|dern,dun,dure,durn,ern,ned,nerd,nuder,nur,nurd,ren,rend,rud,rue,rued,rund,rune,runed,unde,unred,urd,urde,ure","instu|units,suit,unit,its,nut,sit,sun,tin|ins,inust,nis,nit,nits,nus,nuts,sin,situ,snit,stun,sui,suint,tins,tis,tui,tuis,tun,tuns,uni,unis,uns,utis,uts","ilntu|until,unit,lit,nut,tin|lin,lint,litu,lun,lunt,nil,nit,til,tui,tun,uni,unlit","epstu|upset,pest,step,pet,put,set,use|est,pes,pets,pst,pus,puts,sept,setup,spet,spue,stupe,sue,suet,sup,supe,tes,tup,tups,ups,ute,utes,uts","aegnv|vegan,gave,age,nag,van|agen,ane,ave,ean,eng,gae,gaen,gan,gane,ganev,gean,gen,gena,nae,nav,nave,neg,vae,vag,vane,vang,veg,vega,vena","adesw|wades,wade,awe,dew,sad,saw,sea,sew,was,wed|ads,awed,awes,dae,daes,das,daw,daws,deaw,deaws,dews,eas,eds,sade,sae,sawed,sed,swad,wad,wads,wae,waes,wase,weds","agnow|wagon,gown,ago,nag,now,own,wag,won|agon,anow,awn,gan,gaw,gnaw,gnow,goa,gon,gowan,naw,nog,wan,wang,wog,wonga","aistw|waist,waits,wait,its,sat,saw,sit,was,wit|ais,ait,aits,ats,ita,itas,sai,sati,staw,swat,tai,tais,tas,taw,taws,tis,twa,twas,wai,wais,wast,wat,wats,wis,wist,wits","aeksw|wakes,sake,wake,weak,ask,awe,saw,sea,sew,was|ake,akes,askew,awes,awk,eas,ewk,ewks,kae,kaes,kas,kaw,kaws,kea,keas,sae,ska,skaw,skew,wae,waes,wase,weka,wekas","aklsw|walks,walk,ask,law,saw,was|als,awk,awl,awls,kas,kaw,kaws,las,lawk,lawks,laws,sal,ska,skaw,slaw","allsw|walls,wall,all,law,saw,was|alls,als,awl,awls,las,laws,sal,sall,slaw","anstw|wants,swan,want,ant,sat,saw,tan,was|ans,ants,ats,awn,awns,nas,nat,nats,naw,san,sant,sawn,snaw,staw,swat,tans,tas,taw,taws,twa,twas,wan,wans,wast,wat,wats","amrsw|warms,warm,arm,ram,raw,saw,war,was|arms,ars,mar,mars,mas,maw,mawr,mawrs,maws,rams,ras,raws,sam,sar,sma,swam,swarm,wars,wasm","anrsw|warns,swan,warn,ran,raw,saw,war,was|ans,ars,awn,awns,nas,naw,ras,rawn,rawns,raws,rna,san,sar,sawn,snar,snaw,wan,wans,wars","achtw|watch,chat,what,act,cat,hat|ach,caw,cha,chaw,haw,tach,taw,thaw,twa,wah,wat,wha","aertw|water,rate,tear,wear,are,art,ate,awe,ear,eat,era,rat|aret,arew,eta,ewt,raw,ret,rew,tae,tar,tare,taw,tawer,tea,tew,trew,twa,twae,wae,war,ware,wart,wat,wate,wert,wet,weta","aesvw|waves,save,vase,wave,awe,saw,sea,sew,was|ave,aves,awes,eas,sae,sav,sev,vae,vaes,vas,vaw,vaws,wae,waes,wase","aeswx|waxes,awe,axe,saw,sea,sew,was,wax|awes,axes,eas,sae,sax,saxe,wae,waes,wase,wex","aersw|wears,wear,are,awe,ear,era,raw,saw,sea,sew,war,was|ares,arew,ars,awes,ears,eas,eras,ers,ras,rase,raws,res,resaw,rew,rews,sae,sar,sawer,sear,ser,sera,sewar,sware,swear,wae,waes,ware,wares,wars,wase","eeksw|weeks,seek,week,ewe,see,sew|eek,eew,eke,ekes,ese,ewes,ewk,ewks,skee,skew,swee,wee,wees","aehtw|wheat,heat,what,ate,awe,eat,hat,tea,the,wet|eath,eta,eth,ewt,hae,haet,haw,het,hew,tae,taw,tew,thae,thaw,thew,twa,twae,wae,wah,wat,wate,weta,wha,whae,whet","eehrw|where,here,were,ewe,her|eew,ere,ewer,hew,hewer,ree,reh,rew,wee,weer,whee","hipsw|whips,ship,whip,wish,hip,his,sip|hips,ish,phi,phis,pis,pish,psi,wis,wisp","ehitw|white,with,hit,the,tie,wet,wit|eth,ewt,het,hew,hie,tew,thew,whet,whit,wite,withe","ehlow|whole,hole,how,low,owe,owl,who,woe|helo,hew,hoe,howe,howl,lew,lowe,ole","ehosw|whose,hose,shoe,show,how,owe,sew,she,sow,who,woe|ehs,hes,hew,hews,hoe,hoes,hos,howe,howes,hows,oes,ohs,ose,owes,owse,shew,sho,soh,woes,wos","deirw|wider,drew,ride,wide,wire,dew,red,rid,wed|dei,dire,ide,ire,ired,rei,rew,weid,weir,weird,wired,wried","einsw|wines,wise,new,sew,win|ens,ins,news,nie,nies,nis,sei,sen,sewin,sewn,sien,sin,sine,sinew,swine,wen,wens,wins,wis","iknsw|winks,sink,skin,wink,ink,kin,ski,win|inks,ins,kins,kis,nis,sik,sin,swink,wins,wis","eipsw|wipes,wipe,wise,pie,sew,sip|pes,pew,pews,pies,pis,pise,psi,sei,sipe,spew,spie,swipe,wis,wisp","eirsw|wires,rise,wire,wise,sew,sir|ers,ire,ires,rei,reis,res,rew,rews,sei,seir,ser,sire,sri,sweir,swire,weir,weirs,wis,wiser,wries","amnow|woman,man,now,own,won|anow,awn,mano,maw,mawn,mna,moa,moan,mon,mona,mow,mowa,mown,nam,naw,nom,noma,oma,wan","emnow|women,men,new,now,one,owe,own,woe,won|emo,enow,eon,meno,meow,mew,moe,mon,mow,mown,nom,nome,omen,wem,wen,wone","doosw|woods,wood,sod,sow,woo|doo,doos,dos,dow,dows,dso,ods,odso,oos,woos,wos","loosw|wools,slow,wool,low,owl,sow,woo|loo,loos,los,lows,oos,owls,sol,solo,sool,sowl,woos,wos","dorsw|words,word,rod,row,sod,sow|dor,dors,dos,dow,dows,drow,drows,dso,ods,ord,ords,ors,rods,rows,sord,sword,wos","korsw|works,work,row,sow,wok|kor,kors,kos,kow,kows,ors,rok,roks,rows,woks,wos","dlorw|world,lord,word,low,old,owl,rod,row|dol,dor,dow,dowl,drow,lod,lor,ord,wold","eorsw|worse,rose,sore,wore,ore,owe,row,sew,sow,woe|eros,ers,oes,ores,ors,ose,ower,owes,owre,owres,owse,reo,reos,res,resow,rew,rews,roe,roes,rows,ser,serow,sower,swore,wero,weros,woes,wos","orstw|worst,sort,rot,row,sow,tow,two|ors,ort,orts,owt,owts,rost,rots,rows,rowt,rowts,sot,stow,strow,swot,tor,tors,tows,trow,trows,twos,wort,worts,wos,wost,wot,wots","dlouw|would,loud,low,old,owl|dol,dow,dowl,duo,lod,lou,lud,ludo,oud,ould,udo,wold,wud","dnouw|wound,down,nod,now,own,won|don,doun,dow,dun,duo,oud,udo,udon,undo,wud","aprsw|wraps,swap,wrap,paw,rap,raw,sap,saw,spa,war,was|ars,asp,par,pars,pas,paws,raps,ras,rasp,raws,sar,spar,spaw,wap,waps,warp,warps,wars,wasp","eirtw|write,tire,wire,tie,wet,wit|ewt,ire,rei,ret,rew,rit,rite,tew,tier,trew,trie,twier,twire,weir,wert,wite,writ","achty|yacht,chat,act,cat,hat,hay|ach,achy,cay,cha,chay,tach,tay,thy,yah","adrsy|yards,yard,day,dry,ray,sad,say|adry,ads,ard,ards,ars,arsy,ary,ays,das,days,dray,drays,dryas,drys,rad,rads,ras,rays,rya,ryas,sar,sard,yad,yads,yar,yas","anrsy|yarns,yarn,any,ran,ray,say|ans,ars,arsy,ary,ays,nary,nas,nay,nays,nyas,nys,ras,rays,rna,rya,ryas,san,sar,snar,snary,sny,syn,yar,yas","answy|yawns,swan,yawn,any,saw,say,was,way|ans,awn,awns,awny,ays,nas,naw,nay,nays,nyas,nys,san,sawn,snaw,sny,sway,swy,syn,wan,wans,wany,ways,wyn,wyns,yas,yaw,yaws","aenry|yearn,earn,near,yarn,year,any,are,ear,era,ran,ray|aery,ane,ary,aye,ayre,ean,ern,eyra,nae,nare,nary,nay,nye,rayne,rean,ren,renay,reny,rna,rya,rye,yae,yar,yare,yea,yean,yen,yer","aersy|years,easy,year,are,ear,era,ray,say,sea,yes|aery,ares,ars,arsey,arsy,ary,aye,ayes,ayre,ayres,ays,ears,eas,eras,ers,eyas,eyra,eyras,ras,rase,rays,res,resay,rya,ryas,rye,ryes,sae,sar,sayer,sear,ser,sera,sey,sye,yae,yar,yare,yas,yea,yeas,yer","ellsy|yells,sell,yell,sly,yes|ell,ells,els,les,ley,leys,lye,lyes,lyse,sel,sey,sley,sye","deily|yield,dye,led,lid,lie|dei,deil,del,deli,dey,diel,eild,eld,ide,idle,idly,idyl,lei,ley,lied,lye,yeld,yid","agosy|yogas,yoga,ago,gas,sag,say,soy|ags,ays,gay,gays,goa,goas,gos,goy,goys,oys,sago,sagy,sog,soya,yag,yags,yas,ygo","orsuy|yours,rosy,sour,your,our,soy,you|ors,ours,ous,oys,ryu,ryus,sou,yous,yus","hotuy|youth,hot,hut,out,toy,you|hout,hoy,tho,thou,thy","aberz|zebra,bare,bear,are,bar,ear,era|arb,bez,brae,braze,raze,reb,rez,zea","eorsz|zeros,rose,sore,zero,ore|eros,ers,oes,ores,ors,ose,reo,reos,res,rez,roe,roes,ser,sez,soz,zos","enosz|zones,nose,zone,one,son|ens,eon,eons,noes,nos,oes,ones,ons,ose,sen,sez,sone,soz,zos"],"6":["adlstu|adults,adult,dust,last,salt,lad,sad,sat|ads,adust,als,alt,alts,alu,alus,ats,auld,dal,dals,dalt,dalts,das,datu,daut,dauts,dual,duals,lads,las,lat,lats,latu,laud,lauds,lud,luds,sal,salut,sau,saul,sault,saut,slat,stud,sud,tad,tads,talus,tas,tau,tauld,taus,udal,uds,uta,utas,uts","aelrst|alerts,alert,laser,later,least,east,last,late,rate,real,rest,sale,salt,seal,seat,star|ale,ales,als,alt,alter,alters,alts,are,ares,aret,arets,arle,arles,ars,art,artel,artels,arts,aster,ate,ates,ats,ear,earl,earls,ears,earst,eas,eat,eats,els,elt,elts,era,eras,ers,erst,est,estral,eta,etas,laer,laers,lar,lare,lares,lars,las,lase,laster,lat,lats,lea,lear,lears,leas,leat,leats,les,lest,let,lets,rale,rales,ras,rase,rat,ratel,ratels,rates,rats,reals,reast,res,resat,ret,rets,sae,sal,salet,salter,sar,sat,sate,sea,sear,sel,ser,sera,seral,set,seta,setal,slae,slat,slate,slater,stale,staler,stare,steal,stela,stelar,strae,tae,tael,taels,taes,tale,taler,talers,tales,tar,tare,tares,tars,tas,tase,taser,tea,teal,teals,tear,tears,teas,tel,tela,tels,teras,tes,tesla,tres,tsar","aeglns|angels,angel,lane,lean,lens,sage,sale,sang,seal,age,gas,gel,lag,leg,nag,sag|agen,ages,ags,ale,ales,als,ane,anes,angle,angles,ans,ean,eans,eas,egal,elan,elans,els,eng,engs,ens,gae,gaen,gaes,gal,gale,gales,gals,gan,gane,gans,geal,geals,gean,geans,gels,gen,gena,genal,genas,gens,glans,glean,gleans,glen,glens,lags,lanes,lang,las,lase,lea,leans,leas,legs,leng,lengs,les,nae,naes,nags,nas,neal,neals,neg,negs,sae,sal,san,sane,sea,sean,seg,sel,sen,sena,slae,slag,slane,slang,snag","aegnrs|angers,ranges,anger,range,earn,gear,near,rage,rang,sage,sang,age,are,ear,era,gas|agen,ager,agers,ages,ags,ane,anes,ans,areg,ares,ars,ean,eans,earns,ears,eas,eng,engs,ens,eras,erg,ergs,ern,erns,ers,gae,gaen,gaes,gan,gane,gans,gar,gare,gars,gean,geans,gears,gen,gena,genas,gens,ger,gnar,gnars,gran,grans,gren,grens,nae,naes,nag,nags,nare,nares,nas,nears,neg,negs,rag,rages,rags,ran,rangs,ras,rase,rean,reans,reg,regna,regs,ren,renga,rens,res,rna,sae,sag,sager,san,sane,saner,sanger,sar,sarge,sea,sean,sear,seg,segar,sen,sena,ser,sera,serang,snag,snar,snare","aeklns|ankles,ankle,snake,sneak,lake,lane,leak,lean,lens,sake,sale,sank,seal,ask,elk,sea|ake,akes,ale,ales,als,ane,anes,ans,ean,eans,eas,elan,elans,elks,els,ens,kae,kaes,kale,kales,kan,kane,kanes,kans,kas,kea,keas,ken,kens,lakes,lanes,lank,lanks,las,lase,lea,leaks,leans,leas,lek,leks,les,lesk,nae,naes,nas,neal,neals,nek,neks,sae,sal,san,sane,sean,sel,sen,sena,ska,skean,sken,slae,slake,slane,slank","aelpps|apples,apple,leap,pale,sale,seal,ape,lap,pal,pea,sap,sea,spa|ale,ales,alp,alps,als,apes,app,appel,appels,apps,apse,asp,eas,els,laps,lapse,las,lase,lea,leaps,leas,lep,leps,les,pales,palp,palps,pals,pap,pape,papes,paps,pas,pase,peal,peals,peas,pel,pela,pelas,pels,pep,pepla,peps,pes,plap,plaps,plea,pleas,sae,sal,salep,salp,sel,sepal,slae,slap,spae,spale,speal","anoprs|aprons,apron,snap,soap,span,nap,nor,oar,pan,pro,ran,rap,sap,son,spa|ans,apo,apos,apso,ars,arson,asp,aspro,naos,naps,nas,nos,oars,ons,opa,opas,ops,ora,ors,osar,pans,par,pars,parson,pas,poa,poas,pons,pos,prao,praos,proa,proas,pros,psora,raps,ras,rasp,rna,roan,roans,san,sapor,sar,snar,soar,sonar,sop,sopra,sora,sorn,spar","acehrs|arches,chase,crash,reach,scare,share,ache,acre,arch,care,case,cash,each,hear,race,rash|ace,acer,acers,aces,ach,aches,acres,aesc,ahs,arc,arcs,are,ares,ars,ash,car,cares,cars,carse,cha,char,chare,chares,chars,chas,chaser,che,cher,ear,ears,eas,ech,ehs,era,eras,ers,escar,eschar,hae,haes,hare,hares,has,hears,her,hers,hes,races,rach,rache,rah,rahs,ras,rase,rec,recs,reh,rehs,res,resh,rhea,rheas,sac,sacre,sae,sar,scar,sea,sear,search,sec,sech,ser,sera,serac,sha,she,shea,shear","aorrsw|arrows,arrow,roar,oar,raw,row,saw,sow,war,was|arow,ars,oars,ora,orra,ors,osar,ras,raws,roars,rows,sar,soar,sora,sorra,sowar,wars,wos","adeiss|asides,aside,idea,said,side,aid,sad,sea|ads,aide,aides,aids,ais,assed,dae,daes,dais,daises,das,dassie,dei,desi,desis,dis,disa,disas,diss,eas,eds,ess,ide,ideas,ides,ids,sade,sades,sadi,sadis,sads,sae,sai,saids,sais,seas,sed,sei,seis,sida,sidas,sides,sies,sis","amntuu|autumn,aunt,tuna,ant,man,mat,nut,tan|amu,maun,maut,mna,mun,munt,mut,nam,namu,nat,tam,tau,tuan,tum,tun,umu,unau,uta,utu","aadrsw|awards,award,draw,raw,sad,saw,war,was|aas,adaw,adaws,ads,ard,ards,ars,asar,awa,das,daw,daws,draws,rad,rads,ras,raws,sar,sard,swad,sward,wad,wads,ward,wards,wars","abdegs|badges,badge,aged,base,bead,sage,age,bad,bag,bed,beg,dab,gas,sad,sag,sea|abed,abs,ads,ages,ags,bade,bads,bags,bas,based,beads,beds,begad,begs,bes,dabs,dae,daes,dag,dags,das,deb,debag,debags,debs,deg,degas,degs,eas,eds,egad,egads,gab,gabs,gad,gade,gades,gads,gae,gaed,gaes,ged,geds,sab,sabe,sabed,sade,sae,sed,seg","abekrs|bakers,brakes,breaks,baker,brake,break,bake,bare,bark,base,beak,bear,rake,sake,are,ask|abs,ake,akes,arb,arbs,ares,ark,arks,ars,asker,bakes,bar,bares,barks,bars,bas,baser,bask,beaks,bears,berk,berks,bes,brae,braes,brak,ear,ears,eas,era,eras,erk,erks,ers,eskar,kab,kabs,kae,kaes,kas,kbar,kbars,kea,keas,keb,kebar,kebars,kebs,kerb,kerbs,kesar,krab,krabs,ksar,rakes,ras,rase,reak,reaks,reb,rebs,res,sab,sabe,saber,sabre,sae,saker,sar,sark,sea,sear,ser,sera,serk,ska,sker","abekst|basket,beast,skate,bake,base,beak,beat,best,east,sake,seat,take,task,ask,ate,bat|abet,abets,abs,ake,akes,ates,ats,bakes,bas,bask,bast,baste,bate,bates,bats,beaks,beats,bes,bet,beta,betas,bets,eas,eat,eats,esbat,est,eta,etas,kab,kabs,kae,kaes,kas,kat,kats,kea,keas,keb,kebs,kest,ket,keta,ketas,kets,sab,sabe,sae,sat,sate,sea,sekt,set,seta,ska,skat,sket,stake,steak,tab,tabes,tabs,tae,taes,tak,takes,taks,tas,tase,tea,teak,teaks,teas,tes,tsk","abders|beards,breads,beard,bread,bare,base,bead,bear,dare,dear,read,are,bad,bar,bed,dab|abed,abs,ads,arb,arbs,ard,ardeb,ardebs,ards,ared,ares,ars,arsed,bade,bads,bard,barde,bardes,bards,bared,bares,bars,bas,based,baser,beads,bears,beds,bes,brad,brads,brae,braes,bred,dabs,dae,daes,darb,darbs,dares,das,dears,deb,debar,debars,debs,drab,drabs,ear,eard,eards,ears,eas,eds,era,eras,ers,rad,rade,rads,ras,rase,rased,reads,reb,rebs,red,reds,res,sab,sabe,sabed,saber,sabre,sabred,sad,sade,sae,sar,sard,sea,sear,sed,ser,sera,serdab","abesst|beasts,beast,base,beat,best,east,seat,ate,bat,bet,eat,sat,sea,set,tab,tea|abet,abets,abs,asset,ates,ats,bas,bases,basest,bass,basse,basset,bast,baste,bastes,basts,bate,bates,bats,beats,bes,bests,beta,betas,bets,eas,easts,eats,esbat,ess,est,ests,eta,etas,sab,sabe,sabes,sabs,sae,sate,sates,seas,seats,seta,sets,stabs,tabes,tabs,tae,taes,tas,tase,tases,tass,tasse,teas,tes","bhirst|births,birth,shirt,stir,this,bit,his,hit,its,rib,sir,sit|bis,bish,bist,bits,bris,brit,brith,briths,brits,hist,hits,ish,ribs,rit,rits,shir,shri,sib,sihr,sith,sri,thir,tis","abdels|blades,blade,able,bald,base,bead,deal,lead,sale,seal,slab,sled,bad,bed,dab,lab|abed,abled,ables,abs,ads,alb,albe,albs,ale,ales,als,bade,bads,bael,baels,bal,balds,bale,baled,bales,bals,bas,based,beads,beal,beals,beds,bel,bels,bes,blad,blads,blae,blaes,blase,bled,dabs,dae,daes,dal,dale,dales,dals,das,deals,deb,debs,del,dels,eas,eds,eld,elds,els,labs,lad,lade,lades,lads,las,lase,lased,lea,leads,leas,led,les,sab,sabe,sabed,sable,sad,sade,sae,sal,sea,sed,sel,seld,slade,slae,sleb","abelms|blames,blame,able,base,beam,lamb,male,meal,sale,same,seal,seam,slab,elm,lab,sea|ables,abs,alb,albe,albs,ale,ales,alme,almes,alms,als,amble,ambles,ame,bael,baels,bal,bale,bales,balm,balms,bals,bam,bams,bas,beal,beals,beams,bel,bels,bema,bemas,bes,blae,blaes,blam,blams,blase,eas,elms,els,ems,labs,lam,lambs,lame,lames,lams,las,lase,lea,leam,leams,leas,les,mabe,mabes,mae,maes,mal,males,mals,mas,mase,meals,mel,mela,melas,melba,mels,mes,mesa,mesal,sab,sabe,sable,sae,sal,sam,sel,slae,slam,sleb,sma","abklns|blanks,blank,bank,sank,slab,ask,ban,lab,nab|abs,alb,albs,als,ans,bal,balk,balks,bals,banks,bans,bas,bask,kab,kabs,kan,kans,kas,labs,lank,lanks,las,nabk,nabks,nabs,nas,sab,sal,san,ska,slank,snab","ablsst|blasts,blast,last,salt,slab,bat,lab,sat,tab|abs,alb,albs,als,alt,alts,ats,bal,bals,bas,bass,bast,basts,bats,blat,blats,labs,las,lass,lasts,lat,lats,sab,sabs,sal,sals,salts,slabs,slat,slats,stabs,tabs,tas,tass","abelsz|blazes,blaze,able,base,sale,seal,slab,lab,sea|ables,abs,alb,albe,albs,ale,ales,als,bael,baels,bal,bale,bales,bals,bas,beal,beals,bel,bels,bes,bez,blae,blaes,blase,eas,els,labs,las,lase,laze,lazes,lea,leas,les,lez,sab,sabe,sable,sae,sal,saz,sel,sez,slae,sleb,zas,zea,zeal,zeals,zeas,zel,zels","bdelns|blends,blend,bend,lend,lens,send,sled,bed,den,end,led|beds,bel,bels,ben,bends,bens,bes,bled,deb,debs,del,dels,dens,eds,eld,elds,els,ends,ens,lends,les,neb,nebs,ned,neds,sed,sel,seld,sen,sleb,sneb,sned","abdors|boards,board,broad,boar,road,bad,bar,dab,oar,orb,rob,rod,sad,sob,sod|abo,abord,abos,abs,ado,ados,ads,adsorb,arb,arbs,ard,ards,ars,bads,bard,bards,bars,bas,boa,boars,boas,bod,bods,bor,bora,boras,bord,bords,bors,bos,brad,brads,bro,broads,brod,brods,bros,dabs,darb,darbs,das,doab,doabs,dob,dobra,dobras,dobs,dor,dorb,dorbs,dors,dorsa,dos,dosa,drab,drabs,dso,oars,oba,obas,obs,oda,odas,ods,ora,orad,orbs,ord,ords,ors,osar,rad,rads,ras,roads,robs,rods,sab,sado,sar,sard,sarod,soar,soba,soda,sora,sorb,sord,sorda","abosst|boasts,boast,boat,boss,bat,oat,sat,sob,tab|abo,abos,abs,assot,ats,bas,bass,basso,bast,basto,basts,bats,boa,boas,boats,bos,bot,bota,botas,bots,oast,oasts,oats,oba,obas,obs,ossa,sab,sabot,sabots,sabs,soba,sobas,sobs,sos,sot,sots,stabs,stoa,stoas,stob,stobs,tabs,tao,taos,tas,tass,tasso,tosa,tosas,toss","belott|bottle,belt,bolt,bet,let,lot,toe,tot|bel,blet,blot,boet,bole,bot,bote,botel,bott,elt,lob,lobe,lote,lotte,obe,ole,tel,telt,tet,tole,tolt,tote","abinrs|brains,brain,barn,rain,air,ban,bar,bin,nab,ran,rib,sir|abri,abrin,abris,abs,ain,ains,airn,airns,airs,ais,ani,anis,ans,arb,arbs,aris,ars,bairn,bairns,bani,bans,barns,bars,bas,basin,bias,bins,bis,bran,brans,brin,brins,bris,ins,isba,nabi,nabis,nabs,naris,nas,nib,nibs,nis,rabi,rabis,rai,rains,rais,rani,ranis,ras,ria,rias,riba,ribas,ribs,rin,rins,rna,sab,sabin,sabir,sai,sain,sair,san,sar,sari,sarin,sib,sin,snab,snar,snib,sri","abchnr|branch,ranch,arch,barn,crab,arc,ban,bar,cab,can,car,nab,ran|ach,arb,bac,bach,bah,banc,brach,bran,carb,carn,cha,char,cran,han,harn,nach,nah,narc,rach,rah,rna","bcikrs|bricks,brick,crib,risk,sick,rib,sir,ski|birk,birks,bis,bisk,brik,briks,bris,brisk,cis,cribs,cris,ick,icks,irk,irks,kir,kirs,kis,kris,ribs,rick,ricks,sib,sic,sik,sri","bdeirs|brides,bride,bird,ride,rise,side,bed,bid,red,rib,rid,sir|beds,bes,bide,bider,biders,bides,bids,bier,biers,birds,birse,bis,bise,bred,brei,breis,brie,bries,bris,brise,deb,debris,debs,dei,desi,dib,dibs,dieb,diebs,dire,dis,drib,dribs,dries,eds,ers,ide,ides,ids,ire,ired,ires,reb,rebid,rebids,rebs,reds,rei,reis,res,resid,ribes,ribs,rides,rids,sed,sei,seir,ser,sib,sider,sire,sired,sri","bdegir|bridge,bride,ridge,bird,grid,ride,bed,beg,bid,big,dig,red,rib,rid,rig|begird,berg,bide,bider,bier,bred,brei,brie,brig,deb,deg,dei,dib,dieb,dire,dirge,dreg,drib,erg,ged,ger,gib,gibe,gibed,giber,gid,gie,gied,gird,gride,ide,ire,ired,reb,rebid,reg,rei","befirs|briefs,brief,fries,fire,rise,fir,rib,sir|bes,bier,biers,birse,bis,bise,brei,breis,brie,bries,bris,brise,efs,erf,ers,feis,fer,fes,fib,fiber,fibers,fibre,fibres,fibs,fie,fier,fiers,fires,firs,frib,fribs,fris,frise,ifs,ire,ires,reb,rebs,ref,refs,rei,reif,reifs,reis,res,ribes,ribs,rif,rife,rifs,sei,seif,seir,ser,serf,serif,sib,sif,sire,sri","bghirt|bright,birth,right,big,bit,hit,rib,rig|bight,brig,brit,brith,ghi,gib,girt,girth,git,grit,grith,rit,thig,thir,tig,trig","bginrs|brings,bring,grin,ring,sign,sing,big,bin,rib,rig,sir|bigs,bing,bings,bins,bis,brig,brigs,brin,brins,bris,gib,gibs,gins,girn,girns,gis,grins,gris,ing,ings,ins,nib,nibs,nis,ribs,rigs,rin,rings,rins,sib,sig,sin,snib,snig,sri","bmoors|brooms,broom,room,mob,orb,rob,sob|boo,boom,booms,boor,boors,boos,bor,borm,borms,bors,bos,bro,bromo,bromos,broo,broos,bros,mobs,moo,moor,moors,moos,mor,mors,mos,obo,obos,obs,oms,oom,ooms,oor,oos,orbs,ors,robs,rom,roms,roo,rooms,roos,smoor,som,soom,sorb","bcektu|bucket,cube,cute,tube,tuck,bet,but,cub,cue,cut,tub|beck,buck,buke,bute,cuke,ecu,euk,keb,ket,kue,tec,uke,ute","bdilsu|builds,build,slid,bid,bud,bus,dub,lid,sub|bids,bis,bluid,budi,budis,buds,dib,dibs,dis,dubs,dui,ids,lib,libs,lids,lis,lud,luds,sib,sild,slub,sud,sui,suid,uds","brsstu|bursts,burst,rust,bus,but,rub,rut,sub,tub|bru,brus,brust,brut,bruts,bur,burs,buss,bust,busts,buts,rubs,rusts,ruts,stub,stubs,subs,sus,truss,tubs,urb,urbs,uts","behssu|bushes,buses,bush,bus,hub,hue,she,sub,use|bes,buss,ehs,ess,hes,hubs,hues,huss,sesh,shes,subs,sue,sues,sus,uses","berttu|butter,true,tube,bet,but,rub,rut,tub|bru,brut,brute,bur,buret,bute,butte,reb,rebut,ret,rube,rue,tet,tret,tuber,tut,urb,ure,ute,utter","bnottu|button,bun,but,not,nut,out,ton,tot,tub|bon,bot,bott,boun,bout,bunt,nob,nott,nout,nub,toun,tout,tun,tut,unto","abcins|cabins,cabin,scan,ban,bin,cab,can,nab|abs,ain,ains,ais,ani,anis,ans,asci,bac,bacs,banc,bancs,bani,bans,bas,basic,basin,bias,bins,bis,cabs,cain,cains,cans,cis,ins,isba,nabi,nabis,nabs,nas,nib,nibs,nis,sab,sabin,sac,sai,saic,sain,san,scab,sib,sic,sin,snab,snib","acelms|camels,camel,scale,calm,came,case,clam,lace,male,meal,sale,same,seal,seam,ace,elm|aces,acme,acmes,aesc,ale,alec,alecs,ales,alme,almes,alms,als,ame,cal,calms,cals,cam,cames,cams,cel,cels,claes,clame,clams,clem,clems,eas,elms,els,emacs,ems,lac,laces,lacs,lam,lame,lames,lams,las,lase,lea,leam,leams,leas,les,mac,mace,maces,macle,macles,macs,mae,maes,mal,males,mals,mas,mascle,mase,meals,mel,mela,melas,mels,mes,mesa,mesal,mescal,sac,sae,sal,sam,scam,sea,sec,sel,slae,slam,sma","aacemr|camera,cream,acre,area,came,care,mare,race,ace,arc,are,arm,car,ear,era,ram|acer,acme,ama,ame,arame,areca,caa,cam,cama,cram,crame,crem,erm,maa,maar,mac,mace,macer,mae,mar,mara,marae,marc,merc,raca,ream,rec,rem","acdeln|candle,clean,dance,cane,deal,lace,land,lane,lead,lean,lend,ace,and,can,den,end|aced,acne,acned,ale,alec,ance,ancle,ane,cad,cade,cal,caned,cel,clad,clade,clan,dace,dae,dal,dale,dan,dean,decal,decan,del,dna,ean,ecad,elan,eland,eld,lac,laced,lad,lade,laden,lance,lanced,lande,lea,led,nae,naled,neal,ned","acenos|canoes,oceans,canoe,ocean,cane,case,cone,nose,once,scan,ace,can,one,sea,son|aces,acne,acnes,aeon,aeons,aesc,ance,ane,anes,ans,ascon,canes,cans,canso,cens,con,cones,cons,cos,cosa,cose,ean,eans,eas,eco,ecos,ens,eoan,eon,eons,nae,naes,naos,nas,noes,nos,oca,ocas,oes,onces,ones,ons,ose,sac,sae,san,sane,scena,scone,sean,sec,seco,sen,sena,soc,soca,sone","acorrt|carrot,cart,coat,roar,act,arc,art,car,cat,cot,oar,oat,rat,rot,tar|acro,actor,arco,atoc,carr,cor,oca,octa,ora,orc,orca,orra,ort,rato,roc,rort,rota,taco,tao,taro,taroc,toc,tor,tora,torc,torr,trocar","acehss|cashes,chases,ashes,chase,chess,ache,case,cash,each,ace,ash,has,sea,she|aces,ach,aches,aesc,ahs,cases,cess,cha,chas,chasse,che,eas,ech,ehs,ess,hae,haes,hass,hes,sac,sacs,sae,sash,seas,sec,sech,sechs,secs,sesh,sha,shea,sheas,shes","acelst|castle,least,scale,case,cast,east,lace,last,late,sale,salt,seal,seat,tale,ace,act|aces,acts,aesc,ale,alec,alecs,ales,als,alt,alts,ate,ates,ats,cal,cals,caste,cat,cate,cates,cats,cel,cels,celt,celts,cesta,claes,clast,clat,clats,cleat,cleats,eas,eat,eats,eclat,eclats,els,elt,elts,est,eta,etas,lac,laces,lacet,lacs,las,lase,lat,lats,lea,leas,leat,leats,les,lest,let,lets,sac,sae,sal,salet,sat,sate,scat,sceat,sclate,sea,sec,sect,sel,set,seta,setal,slae,slat,slate,stale,steal,stela,tace,taces,tae,tael,taels,taes,talc,talcs,tales,tas,tase,tea,teal,teals,teas,tec,tecs,tel,tela,tels,tes,tesla","acessu|causes,sauces,cause,sauce,case,ace,cue,sea,use|aces,aesc,ascus,aue,cases,casus,cess,cues,cuss,eas,eau,eaus,ecu,ecus,ess,sac,sacs,sae,sau,scuse,seas,sec,secs,sue,sues,sus,uses","achins|chains,chain,cash,chin,inch,scan,ash,can,has,his|ach,ahi,ahis,ahs,ain,ains,ais,ani,anis,ans,asci,cain,cains,cans,cha,chai,chais,chas,chi,chia,chias,china,chinas,chins,chis,cis,hain,hains,han,hic,hin,hins,hisn,ich,ichs,ins,ish,nach,nah,nas,nis,nish,sac,sai,saic,sain,san,sha,shan,shin,sic,sich,sin,sinh","achirs|chairs,chair,crash,arch,cash,hair,rash,rich,air,arc,ash,car,has,his,sir|ach,ahi,ahis,ahs,airs,ais,archi,arcs,aris,arish,ars,asci,cars,cha,chai,chais,char,chars,chas,chi,chia,chias,chis,cis,cria,cris,hairs,hic,ich,ichs,ish,rach,rachis,rah,rahs,rai,rais,ras,ria,rias,sac,sai,saic,sair,sar,sari,scar,sha,shir,shri,sic,sich,sihr,sri","achkls|chalks,chalk,cash,lack,ash,ask,has|ach,ahs,als,cal,calk,calks,cals,cask,cha,chal,chals,chas,clash,hack,hacks,hask,kas,lac,lacks,lacs,lah,lahs,lakh,lakhs,las,lash,sac,sack,sal,sha,shack,ska,slack","achmrs|charms,charm,crash,march,marsh,arch,cash,harm,rash,arc,arm,ash,car,ham,has,ram|ach,ahs,arcs,arms,ars,cam,cams,cars,cha,cham,chams,char,chars,chas,chasm,cram,crams,hams,harms,mac,mach,machs,macs,mar,marc,marcs,mars,mas,mash,rach,rah,rahs,rams,ras,sac,sam,sar,scam,scar,scram,sha,sham,sma","achrst|charts,chart,crash,arch,cart,cash,cast,chat,rash,star,act,arc,art,ash,car,cat|ach,acts,ahs,arcs,ars,arts,ats,cars,carts,cats,cha,char,chars,chas,chats,hart,harts,has,hast,hat,hats,rach,rah,rahs,ras,rat,ratch,rath,raths,rats,sac,sar,sat,scar,scart,scat,scath,scrat,sha,shat,starch,tach,tachs,tahr,tahrs,tar,tars,tas,tash,thar,trash,tsar","cefhis|chiefs,chief,chef,fish,his,ice,she|che,chefs,chi,chis,cis,ech,efs,ehs,eish,feh,fehs,feis,fes,fice,fices,fiche,fiches,fie,fisc,hes,hic,hie,hies,ices,ich,iches,ichs,ifs,ish,sec,sech,sei,seif,sic,sice,sich,sif","cdeirs|ciders,cider,dice,rice,ride,rise,side,ice,red,rid,sir|cedi,cedis,cid,cides,cids,cire,cires,cis,cred,creds,cried,cries,cris,dei,desi,dicer,dicers,dices,dire,dis,disc,dries,eds,eric,erics,ers,iced,icer,icers,ices,ide,ides,ids,ire,ired,ires,rec,recs,reds,rei,reis,res,resid,riced,rices,rides,rids,scried,sec,sed,sei,seir,ser,seric,sic,sice,sider,sire,sired,sri","acilms|claims,claim,calm,clam,mail,sail,slim,aim|ail,ails,aims,ais,alms,als,ami,amis,asci,cal,calms,cals,cam,cami,camis,cams,cis,clams,ism,lac,lacs,laic,laics,lam,lams,las,lias,lima,limas,lis,mac,macs,mails,mal,mali,malic,malis,mals,mas,mic,mica,micas,mics,mil,mils,mis,sac,sai,saic,saim,sal,salic,salmi,sam,scam,sial,sic,sim,sima,slam,sma","acelns|cleans,clean,scale,cane,case,lace,lane,lean,lens,sale,scan,seal,ace,can,sea|aces,acne,acnes,aesc,ale,alec,alecs,ales,als,ance,ancle,ane,anes,ans,cal,cals,canes,cans,cel,cels,cens,claes,clan,clans,ean,eans,eas,elan,elans,els,ens,lac,laces,lacs,lance,lances,lanes,las,lase,lea,leans,leas,les,nae,naes,nas,neal,neals,sac,sae,sal,san,sane,scena,sean,sec,sel,sen,sena,slae,slane","acelrs|clears,clear,laser,scale,scare,acre,care,case,lace,race,real,sale,seal,ace,arc,are|acer,acers,aces,acres,aesc,ale,alec,alecs,ales,als,arcs,ares,arle,arles,ars,cal,cals,car,cares,carl,carle,carles,carls,cars,carse,cel,cels,claes,ear,earl,earls,ears,eas,els,era,eras,ers,escar,lac,lacer,lacers,laces,lacs,laer,laers,lar,lare,lares,lars,las,lase,lea,lear,lears,leas,les,races,rale,rales,ras,rase,reals,rec,recs,res,sac,sacre,sae,sal,sar,scaler,scar,sclera,sea,sear,sec,sel,ser,sera,serac,seral,slae","celoss|closes,close,cole,less,lose,loss,sole|cel,cels,cess,col,coles,cols,cos,cose,coses,coss,eco,ecos,els,ess,les,loess,los,loses,oes,ole,oles,ose,oses,sec,seco,secs,sel,sels,sloe,sloes,soc,soces,socle,socles,socs,sol,soles,sols,sos","celost|closet,close,cole,colt,cost,lose,lost,slot,sole,cot,let,lot,set,toe|cel,cels,celt,celts,clot,clote,clots,col,coles,cols,colts,cos,cose,coset,cote,cotes,cots,eco,ecos,els,elt,elts,escot,est,estoc,les,lest,lets,los,lote,lotes,lots,oes,ole,oles,ose,scot,sec,seco,sect,sel,sloe,soc,socle,sol,sot,stole,tec,tecs,tel,telco,telcos,telos,tels,tes,toc,tocs,toes,tole,toles,tose","chlost|cloths,cloth,colt,cost,host,lost,slot,cot,hot,lot|clot,clots,col,cols,colts,cos,cosh,coth,coths,cots,hoc,hols,holt,holts,hos,hots,loch,lochs,los,losh,loth,lots,och,ohs,scot,sho,sloth,soc,soh,sol,sot,soth,tho,toc,tocs,tosh","cdlosu|clouds,cloud,could,cold,loud,sold,cod,old,sod|clod,clods,clou,clous,cods,col,colds,cols,cos,cud,cuds,doc,docs,dol,dols,dos,douc,doucs,dso,duo,duos,locus,lod,lods,los,lou,lous,lud,ludo,ludos,luds,ods,olds,oud,ouds,ould,ous,scold,scud,scudo,scul,soc,sol,sou,soul,sud,udo,udos,uds","clnosw|clowns,clown,slow,snow,cow,low,now,owl,own,son,sow,won|clon,clons,clow,clows,col,cols,con,cons,cos,cowl,cowls,cows,los,lown,lowns,lows,nos,nowl,nowls,nows,ons,owls,owns,scow,scowl,soc,sol,sowl,sown,swoln,wons,wos","acosst|coasts,coast,cast,coat,cost,act,cat,cot,oat,sat|acts,ascot,ascots,assot,atoc,atocs,ats,casts,cats,coats,cos,cosa,coss,costa,costs,cots,oast,oasts,oats,oca,ocas,octa,octas,ossa,sac,sacs,scat,scats,scot,scots,soc,soca,socas,socs,sos,sot,sots,stoa,stoas,taco,tacos,tao,taos,tas,tass,tasso,toc,tocs,tosa,tosas,toss","cemost|comets,comet,come,cost,most,some,stem,cot,met,set,toe|com,comes,coms,comte,comtes,cos,cose,coset,cote,cotes,cots,eco,ecos,emo,emos,ems,escot,est,estoc,mes,mesto,mets,moc,mocs,moe,moes,mos,mose,moste,mot,mote,motes,mots,oes,oms,ose,scot,sec,seco,sect,smote,soc,som,sot,tec,tecs,tems,tes,toc,tocs,toes,tom,tome,tomes,toms,tose","aclors|corals,coral,solar,also,coal,arc,car,oar|acro,acros,alco,alcos,als,arco,arcs,ars,cal,calo,calos,cals,carl,carls,carol,carols,cars,claro,claros,coals,col,cola,colas,cols,cor,cors,cos,cosa,lac,lacs,lar,lars,las,loca,lor,los,oars,oca,ocas,ora,oral,orals,orc,orca,orcas,orcs,ors,osar,oscar,ras,roc,rocs,sac,sal,sar,scar,soar,soc,soca,sol,sola,sora","cenorr|corner,cone,core,corn,once,nor,one,ore|cero,con,cor,corer,crone,crore,eco,eon,ern,err,oncer,oner,orc,rec,recon,ren,reno,reo,roc,roe,rone,rore","cnostu|counts,count,scout,cost,cot,cut,not,nut,out,son,sun,ton|con,cons,conus,cos,cots,cuts,nos,nous,nout,nus,nuts,nutso,ons,onst,onus,ous,oust,outs,scot,scut,snot,snout,soc,sot,sou,sout,stun,toc,tocs,tons,tonus,toun,touns,tun,tuns,unco,uncos,uns,unto,uts","cnotuy|county,count,cot,coy,cut,not,nut,out,ton,toy,you|con,cony,cyton,nout,noy,ony,toc,tony,toun,tun,tuny,unco,uncoy,unto,yon,yont","ceorsv|covers,cover,score,core,over,rose,sore,ore|cero,ceros,cor,cores,cors,corse,corves,cos,cose,cove,coves,eco,ecos,eros,ers,evo,evos,oes,orc,orcs,ores,ors,ose,overs,rec,recs,reo,reos,res,rev,revs,roc,rocs,roe,roes,rove,roves,sec,seco,ser,servo,sev,soc,sov,vers,verso,voces,voe,voes,vor,vors","acdelr|cradle,clear,acre,card,care,dare,deal,dear,lace,lead,race,read,real,ace,arc,are|aced,acer,acred,alder,ale,alec,arced,ard,ared,arle,cad,cade,cadre,cal,car,cared,carl,carle,cedar,cel,clad,clade,cred,credal,dace,dae,dal,dale,decal,del,drac,ear,eard,earl,ecad,eld,era,lac,laced,lacer,lad,lade,lader,laer,lar,lard,lare,lea,lear,led,raced,rad,rade,rale,rec,reclad,red","acenrs|cranes,crane,scare,acre,cane,care,case,earn,near,race,scan,ace,arc,are,can,car|acer,acers,aces,acne,acnes,acres,aesc,ance,ane,anes,ans,arcs,ares,ars,caner,caners,canes,cans,cares,carn,carns,cars,carse,casern,cens,cran,crans,crena,ean,eans,ear,earns,ears,eas,ens,era,eras,ern,erns,ers,escar,nacre,nacres,nae,naes,narc,narcs,nare,nares,nas,nears,races,ran,rance,rances,ras,rase,rean,reans,rec,recs,ren,rens,res,rna,sac,sacre,sae,san,sane,saner,sar,scar,scena,scran,sea,sean,sear,sec,sen,sena,ser,sera,serac,snar,snare","aclrsw|crawls,crawl,claw,arc,car,law,raw,saw,war,was|als,arcs,ars,awl,awls,cal,cals,carl,carls,cars,caw,caws,claws,craw,craws,lac,lacs,lar,lars,las,laws,ras,raws,sac,sal,sar,scar,scaw,scraw,scrawl,slaw,wars","acnory|crayon,corn,yarn,any,arc,can,car,coy,cry,nor,oar,ran,ray|acorn,acro,arco,ary,cany,carn,carny,caron,cay,con,cony,cor,corny,cory,cran,cray,crony,cyan,cyano,narc,narco,nary,nay,noy,oary,oca,ony,ora,oracy,orc,orca,racon,racy,rayon,rna,roan,roc,rya,yar,yarco,yon","acemrs|creams,cream,scare,acre,came,care,case,mare,race,same,seam,ace,arc,are,arm,car|acer,acers,aces,acme,acmes,acres,aesc,ame,arcs,ares,arms,ars,cam,cames,cams,cares,cars,carse,cram,crame,crams,crem,crems,ear,ears,eas,emacs,ems,era,eras,erm,ers,escar,mac,mace,macer,macers,maces,macs,mae,maes,mar,marc,marcs,mares,mars,marse,mas,mase,maser,merc,mercs,mes,mesa,races,ram,rams,ras,rase,ream,reams,rec,recs,rem,rems,res,sac,sacre,sae,sam,sar,scam,scar,scram,scream,sea,sear,sec,ser,sera,serac,sma,smear","cdorsw|crowds,crowd,cord,crow,word,cod,cow,rod,row,sod,sow|cods,cor,cords,cors,cos,cows,crows,doc,docs,dor,dors,dos,dow,dows,drow,drows,dso,ods,orc,orcs,ord,ords,ors,roc,rocs,rods,rows,scow,scrod,scrow,soc,sord,sword,words,wos","cnorsw|crowns,crown,corn,crow,snow,cow,nor,now,own,row,son,sow,won|con,cons,cor,corns,cors,cos,cows,crows,nos,nows,ons,orc,orcs,ors,owns,roc,rocs,rows,scorn,scow,scrow,soc,sorn,sown,sworn,wons,worn,wos","bcmrsu|crumbs,crumb,bus,cub,rub,sub,sum|bru,brus,bum,bums,bur,burs,cru,crus,cubs,cum,cums,cur,curb,curbs,curs,mus,rubs,ruc,rucs,rums,scrub,scrum,scur,smur,ums,urb,urbs","cersuv|curves,curve,cure,sure,user,cue,use|cru,crue,crues,crus,cruse,cruve,cues,cur,cures,curs,curse,ecru,ecrus,ecu,ecus,ers,eruv,eruvs,rec,recs,res,rev,revs,ruc,rucs,rue,rues,ruse,scur,sec,ser,sev,sucre,sue,suer,ure,ures,vers","acdens|dances,dance,cane,case,sand,scan,send,ace,and,can,den,end,sad,sea|aced,aces,acne,acned,acnes,ads,aesc,ance,ands,ane,anes,ans,ascend,cad,cade,cades,cads,caned,canes,cans,cased,cens,dace,daces,dae,daes,dan,dans,das,dean,deans,decan,decans,dens,dna,ean,eans,eas,ecad,ecads,eds,ends,ens,nae,naes,nas,ned,neds,sac,sade,sae,san,sane,saned,scad,scena,scend,sean,sec,sed,sedan,sen,sena,snead,sned","adehss|dashes,shades,ashes,shade,dash,head,shed,ash,had,has,sad,sea,she|ads,ahed,ahs,ashed,assed,dae,daes,dah,dahs,das,deash,eas,edh,edhs,eds,ehs,ess,hade,hades,hads,hae,haed,haes,hass,heads,hes,sade,sades,sadhe,sadhes,sads,sae,sash,sashed,seas,sed,sesh,sha,shad,shads,shea,sheas,sheds,shes","deinnr|dinner,inner,dine,nine,ride,den,end,inn,red,rid|dei,deni,dern,din,diner,dire,endrin,ern,ide,inned,ire,ired,ned,nerd,nid,nide,nie,nied,niner,rei,rein,ren,rend,renin,rin,rind,rine","dehiss|dishes,dish,hide,shed,side,hid,his,she|dei,deshi,deshis,desi,desis,dis,diss,edh,edhs,eds,ehs,eish,ess,heid,heids,hes,hides,hie,hied,hies,hiss,hissed,ide,ides,ids,ish,ishes,sed,sei,seis,sesh,sheds,shes,shied,shies,sides,sidh,sidhe,sies,sis","cdoort|doctor,cord,door,root,cod,cot,dot,rod,rot,too|coo,coot,cor,doc,doco,doo,dor,dort,odor,oor,oot,orc,ord,ordo,ort,roc,roo,rood,roto,toc,toco,tod,tor,torc,toro,trod","ddegos|dodges,dodge,does,dose,goes,dog,odd,sod|deg,degs,dod,dods,doe,doge,doges,dogs,dos,dosed,dso,eddo,eds,ego,egos,ged,geds,geo,geos,god,gods,goe,gos,odds,ode,odes,ods,oes,ose,sed,seg,sego,sog","dginos|doings,doing,sign,sing,song,dig,dog,ion,nod,sod,son|digs,din,ding,dingo,dingos,dings,dino,dinos,dins,dis,dogs,don,dong,dongs,dons,dos,dosing,dso,gid,gids,gins,gio,gios,gis,god,gods,gon,gons,gos,ids,ing,ingo,ings,ins,ions,ios,iso,nid,nids,nis,nodi,nods,nog,nogs,nos,ods,ois,ons,sig,sin,sind,snig,snod,snog,sog","adllor|dollar,doll,load,lord,road,roll,all,lad,oar,old,rod|ado,aldol,allod,alod,ard,dal,dol,dor,droll,lar,lard,lod,lol,lor,loral,oda,odal,olla,ora,orad,oral,ord,rad","deknoy|donkey,done,node,den,dye,end,key,nod,one|deny,dey,doe,doek,doen,don,doy,doyen,dykon,dyne,eon,ked,ken,kendo,keno,kon,kye,kynd,kyne,ned,nek,noy,nye,nyed,ode,oke,ony,oye,yen,yod,yode,yok,yoke,yoked,yon,yond","dnostu|donuts,donut,sound,dust,dot,nod,not,nut,out,sod,son,sun,ton|don,dons,dos,dost,dots,doun,dout,douts,dso,dun,duns,dunt,dunts,duo,duos,nods,nodus,nos,nous,nout,nus,nuts,nutso,ods,ons,onst,onus,oud,ouds,ous,oust,outs,snod,snot,snout,sot,sou,sout,stond,stound,stud,stun,sud,tod,tods,tons,tonus,toun,touns,tun,tund,tunds,tuns,udo,udon,udons,udos,uds,undo,undos,uns,unto,uts","dghosu|doughs,dough,dog,dug,hog,hug,sod|dogs,doh,dohs,dos,dosh,dso,dugs,duh,duo,duos,dush,god,gods,gos,gosh,gus,gush,hod,hods,hogs,hos,hugs,huso,ods,ohs,oud,ouds,ous,sho,shod,shog,sog,soh,sou,sough,sud,sug,sugh,sugo,udo,udos,uds,ugh,ughs,ugs","denosz|dozens,dozen,does,done,dose,node,nose,send,zone,den,end,nod,one,sod,son|dens,doe,doen,don,dons,dos,doze,dozes,dso,dzo,dzos,eds,ends,ens,eon,eons,ned,neds,nodes,nods,noes,nos,nosed,ode,odes,ods,oes,ones,ons,ose,sed,sen,sez,sned,snod,sonde,sone,soz,zed,zeds,zendo,zendos,zoned,zones,zos","adfrst|drafts,draft,dart,fast,raft,star,art,far,fat,rat,sad,sat,tar|ads,aft,ard,ards,arf,arfs,ars,arts,ats,daft,darts,das,drat,drats,fad,fads,fard,fards,fars,fart,farts,fas,fats,fra,fras,frat,frats,rad,rads,rafts,ras,rats,saft,sar,sard,tad,tads,tars,tas,trad,trads,tsar","adgnor|dragon,grand,drag,rang,road,ago,and,dog,nag,nod,nor,oar,rag,ran,rod|ado,adorn,agon,agro,andro,ard,argon,dag,dan,dang,darg,dna,dogan,don,dona,dong,donga,dor,gad,gan,gar,gnar,goa,goad,god,gon,gonad,gor,gora,grad,gran,groan,nagor,nard,nog,oda,ora,orad,orang,ord,org,organ,rad,radon,rand,rna,roan,rong","adinrs|drains,drain,raid,rain,said,sand,aid,air,and,ran,rid,sad,sir|ads,aids,ain,ains,airn,airns,airs,ais,ands,ani,anis,ans,ard,ards,arid,aris,ars,dais,dan,dans,dari,daris,darns,das,din,dinar,dinars,dins,dis,disa,dna,ids,ins,nadir,nadirs,nard,nards,naris,nas,nid,nids,nis,rad,rads,rai,raids,rains,rais,rand,rands,rani,ranid,ranids,ranis,ras,ria,riad,rias,rids,rin,rind,rinds,rins,rna,sadi,sai,sain,sair,san,sar,sard,sari,sarin,sida,sin,sind,snar,sri","aadmrs|dramas,drama,arm,dam,mad,ram,sad|aas,ads,ama,amas,ard,ards,arms,ars,asar,damar,damars,dams,das,dram,drams,maa,maar,maars,maas,madras,mads,mar,mara,maras,mard,mars,mas,masa,rad,rads,rams,ras,sam,sama,sar,sard,sma","aderrw|drawer,dare,dear,draw,drew,rare,read,rear,wade,wear,are,awe,dew,ear,era,raw|ard,ared,arew,awed,dae,darer,daw,deaw,dewar,drear,eard,err,rad,rade,rared,rawer,red,redraw,rew,reward,wad,wader,wae,war,ward,warder,ware,wared,warre,warred,wed","ademrs|dreams,dream,dare,dear,made,mare,read,same,seam,are,arm,dam,ear,era,mad,ram|ads,ame,ard,ards,ared,ares,armed,arms,ars,arsed,dae,daes,dame,dames,dams,dares,das,dears,derm,derma,dermas,derms,dram,drams,eard,eards,ears,eas,eds,ems,eras,erm,ers,madre,madres,mads,mae,maes,mar,mard,mares,mars,marse,mas,mase,maser,mead,meads,med,meds,mes,mesa,rad,rade,rads,rams,ras,rase,rased,reads,ream,reams,red,reds,rem,rems,res,sad,sade,sae,sam,sar,sard,sea,sear,sed,ser,sera,sma,smear","dfirst|drifts,drift,first,dirt,fist,stir,fir,fit,its,rid,sir,sit|dif,difs,dirts,dis,dit,dits,fid,fids,firs,fits,fris,frist,frit,frits,ids,ifs,rids,rif,rifs,rift,rifts,rit,rits,sif,sift,sri,tid,tids,tis","dillrs|drills,drill,slid,ill,lid,rid,sir|dill,dills,dirl,dirls,dis,ids,ills,lids,lis,rids,rill,rills,sild,sill,sri","diknrs|drinks,drink,kind,risk,sink,skin,ink,kid,kin,rid,sir,ski|din,dink,dinks,dins,dirk,dirks,dis,disk,ids,inks,ins,irk,irks,kids,kinds,kins,kir,kirn,kirns,kirs,kis,kris,nid,nids,nis,rids,rin,rind,rinds,rink,rinks,rins,sik,sin,sind,skid,sri","deirsv|drives,drive,dive,ride,rise,side,red,rid,sir|dei,derv,dervs,desi,dev,devi,devis,devs,dire,dis,div,diver,divers,dives,divs,dries,eds,ers,ide,ides,ids,ire,ired,ires,reds,rei,reis,res,resid,rev,revs,rides,rids,rive,rived,rives,sed,sei,seir,ser,sev,sider,sire,sired,siver,sri,verd,vers,vid,vide,vids,vie,vied,vier,viers,vies,vire,vires,vis,vise,vised","deorsv|droves,drove,does,dose,dove,over,rode,rose,sore,ore,red,rod,sod|dero,deros,derv,dervs,dev,devs,doe,doer,doers,dor,dore,dores,dors,dorse,dos,doser,doves,dso,eds,eros,ers,evo,evos,ode,odes,ods,oes,ord,ords,ores,ors,ose,overs,redo,redos,reds,reo,reos,res,resod,rev,revs,rodes,rods,roe,roed,roes,rosed,rove,roved,roves,sed,ser,servo,sev,sord,sored,sov,verd,vers,verso,voe,voes,vor,vors","aeegls|eagles,eagle,ease,else,sage,sale,seal,age,gas,gel,lag,leg,sag,sea,see|agee,ages,aglee,ags,ale,alee,ales,als,eale,eales,eas,easel,eel,eels,egal,els,ese,gae,gaes,gal,gale,gales,gals,geal,geals,gee,gees,gels,glee,glees,lags,las,lase,lea,leas,lease,lee,lees,leges,legs,les,sae,sal,seel,seg,sel,sele,slae,slag,slee","aehrst|earths,hearts,earth,heart,share,east,hear,heat,rash,rate,rest,seat,star,tear,are,art|ahs,ares,aret,arets,ars,arts,ash,ashet,aster,ate,ates,ats,ear,ears,earst,eas,eat,eath,eats,ehs,era,eras,ers,erst,est,eta,etas,eth,eths,hae,haes,haet,haets,hare,hares,hart,harts,has,hast,haste,hat,hater,haters,hats,hears,heats,her,hers,hes,hest,het,hets,rah,rahs,ras,rase,rat,rates,rath,rathe,raths,rats,reast,reh,rehs,res,resat,resh,ret,rets,rhea,rheas,sae,sar,sat,sate,sea,sear,ser,sera,set,seta,sha,shat,she,shea,shear,shet,stare,strae,tae,taes,tahr,tahrs,tar,tare,tares,tars,tas,tase,taser,tash,tea,tears,teas,tehr,tehrs,teras,tes,thae,thar,the,trash,tres,tsar","aeilsy|easily,easy,sail,sale,seal,lay,lie,say,sea,sly,yes|ail,ails,ais,aisle,ale,ales,als,aye,ayes,ays,eas,els,eyas,ilea,isle,las,lase,lays,lea,leas,lei,leis,les,ley,leys,lias,liase,lies,lis,lyase,lye,lyes,lyse,sae,sai,sal,sei,seil,sel,sey,sial,sile,slae,slay,sley,sye,syli,yae,yale,yales,yas,yea,yeas","eghist|eights,eight,sight,sigh,site,this,get,his,hit,its,set,she,sit,the,tie|egis,ehs,eish,est,eth,eths,geist,geit,geits,gest,gets,ghi,ghis,gie,gies,gis,gist,git,gite,gites,gits,heist,hes,hest,het,hets,hie,hies,hist,hits,ish,seg,sei,shet,sig,sith,sithe,stie,teg,tegs,tes,thig,thigs,ties,tig,tige,tiges,tigs,tis","belosw|elbows,elbow,blew,blow,bowl,lose,slow,sole,bow,low,owe,owl,sew,sob,sow,web|bel,below,belows,bels,bes,blows,blowse,bole,boles,bos,bowe,bowel,bowels,bowes,bowls,bows,bowse,els,les,lesbo,lew,lob,lobe,lobes,lobs,los,lowe,lowes,lows,lowse,obe,obes,obs,oes,ole,oles,ose,owes,owls,owse,sel,sleb,slew,slob,sloe,sol,sowl,sowle,swob,webs,wels,woe,woes,wos","deelrs|elders,elder,deer,else,seed,sled,led,red,see|dee,deers,dees,del,dele,deles,dels,dere,deres,dree,drees,eds,eel,eels,eld,elds,els,ere,ered,eres,ers,ese,lede,ledes,lee,leed,leer,leers,lees,lere,lered,leres,les,rede,redes,reds,ree,reed,reeds,reel,reels,rees,res,sed,seder,seel,seer,sel,seld,sele,ser,sere,sered,slee,sleer","deginn|ending,dine,nine,den,dig,end,inn|deg,dei,deign,deni,din,ding,dinge,eng,ged,gen,gid,gie,gied,gien,ginn,ginned,ide,ing,inned,ned,neg,nid,nide,nie,nied","ejnosy|enjoys,enjoy,nose,joy,one,son,soy,yes|ens,eon,eons,jeon,joe,joes,joey,joeys,jones,joys,noes,nos,nosey,nosy,noy,noyes,noys,nye,nyes,nys,oes,ones,ons,ony,ose,oye,oyes,oys,sen,sey,sjoe,sny,snye,sone,sye,syen,syn,syne,yen,yens,yon","eenrst|enters,enter,nest,rent,rest,seen,sent,tree,net,see,set,ten|een,ene,enes,ens,ere,eres,ern,erne,ernes,erns,ers,erst,ese,esne,est,ester,eten,etens,nee,nerts,nester,nete,netes,nets,ree,reen,reens,rees,reest,ren,renest,rens,rente,rentes,rents,res,resent,reset,ret,rete,retes,rets,seer,sen,sene,sente,ser,sere,snee,sneer,stee,steer,sten,stere,stern,tee,teen,teens,teer,teers,tees,tene,tenes,tens,tense,tenser,teres,tern,terne,ternes,terns,terse,tes,treen,treens,trees,tres","eenstv|events,event,seven,even,nest,seen,sent,vest,eve,net,see,set,ten,vet|een,eevn,eevns,ene,enes,ens,ese,esne,est,eten,etens,evens,eves,evet,evets,nee,nete,netes,nets,neve,neves,sen,sene,sente,sev,snee,stee,sten,steven,tee,teen,teens,tees,tene,tenes,tens,tense,tes,vee,vees,vent,vents,vets","eoprtx|export,poet,port,rope,opt,ore,pet,pot,pro,rot,toe,top|exo,expo,ope,ort,oxer,oxter,per,pert,pore,pote,pox,pre,prex,reo,rep,repo,repot,ret,rex,roe,rote,tex,tope,toper,tor,tore,trop,trope","aerstx|extras,extra,east,rate,rest,seat,star,tear,are,art,ate,axe,ear,eat,era,rat|ares,aret,arets,ars,arts,aster,ates,ats,axes,ears,earst,eas,eats,eras,ers,erst,est,eta,etas,ras,rase,rates,rats,rax,raxes,reast,res,resat,ret,retax,rets,rex,sae,sar,sat,sate,sax,saxe,sea,sear,ser,sera,set,seta,sext,stare,strae,tae,taes,tar,tare,tares,tars,tas,tase,taser,tax,taxer,taxers,taxes,tea,tears,teas,teras,tes,tex,texas,tres,tsar","abefls|fables,fable,false,able,base,leaf,safe,sale,seal,self,slab,elf,lab,sea|ables,abs,alb,albe,albs,ale,alef,alefs,ales,alf,alfs,als,bael,baels,bal,bale,bales,bals,bas,beal,beals,bel,bels,bes,blae,blaes,blase,eas,efs,elfs,els,fab,fabs,fae,fas,feal,feals,fes,flab,flabs,flea,fleas,labs,las,lase,lea,leafs,leas,les,sab,sabe,sable,sae,sal,sel,slae,sleb","afilmy|family,fail,film,mail,aim,fly,lay,may,yam|ail,alf,alif,ami,amyl,fay,fil,fila,filmy,flam,flamy,flay,flim,lam,lima,limy,lyam,lym,mal,mali,mil,myal","aefmrr|farmer,frame,fame,farm,fear,mare,rare,rear,are,arm,ear,era,far,ram|ame,arf,armer,emf,erf,erm,err,fae,fare,farer,fem,fer,ferm,fra,frae,framer,mae,mar,ream,rearm,ref,rem","aefhrt|father,after,earth,heart,fate,fear,hear,heat,raft,rate,tear,are,art,ate,ear,eat|aft,aret,arf,eath,eft,era,erf,eta,eth,fae,fah,far,fare,fart,fat,feat,feh,fer,fet,feta,fra,frae,frat,frate,fret,hae,haet,haft,hafter,hare,hart,hat,hater,heft,her,het,rah,rat,rath,rathe,ref,reft,reh,ret,rhea,tae,tahr,tar,tare,tea,tef,tehr,terf,thae,thar,the,tref,trefa,trefah","aefsst|feasts,feast,east,fast,fate,safe,seat,ate,eat,fat,sat,sea,set,tea|aft,asset,ates,ats,eas,easts,eats,efs,eft,efts,ess,est,ests,eta,etas,fae,fas,fasts,fates,fats,feat,feats,fes,fess,fest,festa,festas,fests,fet,feta,fetas,fets,sae,safes,safest,saft,sate,sates,seas,seats,seta,sets,tae,taes,tas,tase,tases,tass,tasse,teas,tef,tefs,tes","eefrsv|fevers,fever,ever,free,eve,fee,see|efs,ere,eres,erev,erevs,erf,ers,ese,eves,feer,feers,fees,fer,fere,feres,fes,frees,ree,reef,reefs,rees,ref,refs,res,rev,revs,seer,ser,sere,serf,serve,sev,sever,vee,veer,veers,vees,vers,verse","defils|fields,field,slide,file,fled,life,self,side,sled,slid,elf,fed,led,lid,lie|def,defi,defis,dei,deif,deil,deils,del,delf,delfs,deli,delis,dels,desi,diel,dif,difs,dis,eds,efs,eild,eilds,eld,elds,elfs,els,feds,feis,felid,felids,fes,fid,fids,fie,fil,filed,files,fils,flied,flies,ide,ides,idle,idles,ids,ifs,isle,isled,lei,leis,les,lids,lied,lief,lies,lifes,lis,sed,sei,seif,seil,sel,seld,sidle,sif,sild,sile","ffhist|fifths,fifth,fish,fist,this,fit,his,hit,its,sit|fits,hist,hits,iff,ifs,ish,shift,sif,sift,sith,stiff,tiff,tiffs,tis","fghist|fights,fight,sight,fish,fist,gift,sigh,this,fig,fit,his,hit,its,sit|figs,fits,ghi,ghis,gif,gifs,gifts,gis,gist,git,gits,hist,hits,ifs,ish,shift,sif,sift,sig,sith,thig,thigs,tig,tigs,tis","afilns|finals,final,nails,snail,fail,sail,fan,fin|ail,ails,ain,ains,ais,alf,alfs,alif,alifs,als,ani,anil,anils,anis,ans,fails,fain,fains,fans,fas,fil,fila,fils,fins,flan,flans,ifs,ins,lain,las,lias,lin,lins,lis,naif,naifs,nail,nas,nil,nils,nis,sai,sain,sal,san,sial,sif,sin,slain","efginr|finger,fern,fine,fire,grin,ring,fig,fin,fir,rig|eng,erf,erg,ern,feg,feign,fen,feni,fer,fie,fier,finer,firn,fringe,gen,ger,gie,gien,gif,girn,gren,grief,infer,ing,ire,nef,neg,neif,nie,nief,nife,niger,ref,reg,rei,reif,reign,rein,ren,renig,rif,rife,rin,rine","aeflms|flames,false,flame,fame,leaf,male,meal,safe,sale,same,seal,seam,self,elf,elm,sea|ale,alef,alefs,ales,alf,alfs,alme,almes,alms,als,ame,eas,efs,elfs,elms,els,emf,emfs,ems,fae,fames,fas,feal,feals,fem,fems,fes,flam,flams,flea,fleam,fleams,fleas,lam,lame,lames,lams,las,lase,lea,leafs,leam,leams,leas,les,mae,maes,mal,males,mals,mas,mase,meals,mel,mela,melas,mels,mes,mesa,mesal,sae,sal,sam,sel,slae,slam,sma","dfloos|floods,flood,fold,food,fool,sold,old,sod|dof,dol,dolos,dols,doo,dool,dools,doos,dos,dso,folds,foo,foods,fools,foos,lod,lods,loo,loof,loofs,loos,los,ods,odso,olds,oof,oofs,oos,sol,soldo,solo,sool","florsu|flours,flour,foul,four,sour,flu,for,fur,our|flor,flors,fluor,fluors,flus,fou,fouls,fours,fous,fro,fros,furl,furls,furs,lor,los,lou,lour,lours,lous,lur,lurs,orf,orfs,ors,ours,ous,rolf,rolfs,roul,rouls,slur,sol,sou,soul,sulfo,surf,ufo,ufos","eflorw|flower,flew,flow,role,wolf,wore,elf,few,foe,for,low,ore,owe,owl,row,woe|eorl,erf,fer,floe,flor,fore,forel,fowl,fowler,fro,froe,frow,lew,lor,lore,lowe,lower,ole,orf,orfe,orle,ower,owler,owre,ref,reflow,reo,rew,roe,rolf,rowel,wero,wof,wolfer","eflstu|flutes,flute,felt,fuel,fuse,left,self,elf,flu,let,set,use|efs,eft,efts,elfs,els,elt,elts,est,felts,fes,fest,fet,fets,fetus,feu,feus,flue,flues,flus,fuels,fusel,fust,lefts,les,lest,lets,leu,lues,lute,lutes,sel,slue,sue,suet,tef,tefs,tel,tels,tes,tule,tules,ule,ules,ute,utes,uts","cefors|forces,force,score,core,rose,sore,foe,for,ore|cero,ceros,cor,cores,corf,cors,corse,cos,cose,eco,ecos,efs,erf,eros,ers,fer,fes,foes,fore,fores,fresco,fro,froe,froes,fros,oes,orc,orcs,ores,orf,orfe,orfes,orfs,ors,ose,rec,recs,ref,refs,reo,reos,res,roc,rocs,roe,roes,sec,seco,ser,serf,soc","eforst|forest,frost,store,fort,rest,rose,soft,sore,sort,foe,for,oft,ore,rot,set,toe|efs,eft,efts,erf,eros,ers,erst,est,estro,fer,fes,fest,fet,fetor,fetors,fets,foes,fore,fores,forte,fortes,forts,foster,fret,frets,fro,froe,froes,fros,oes,ofter,ores,orf,orfe,orfes,orfs,ors,ort,orts,ose,ref,refs,reft,reo,reos,res,resto,ret,rets,roe,roes,roset,rost,rote,rotes,rots,ser,serf,softer,sot,tef,tefs,terf,terfs,tes,toes,tor,tore,tores,tors,torse,tose,tref,tres","aefmrs|frames,frame,fame,farm,fear,mare,safe,same,seam,are,arm,ear,era,far,ram,sea|ame,ares,arf,arfs,arms,ars,ears,eas,efs,emf,emfs,ems,eras,erf,erm,ers,fae,fames,fare,fares,farms,fars,farse,fas,fears,fem,fems,fer,ferm,ferms,fes,fra,frae,fras,mae,maes,mar,mares,mars,marse,mas,mase,maser,mes,mesa,rams,ras,rase,ream,reams,ref,refs,rem,rems,res,sae,safer,sam,sar,sear,ser,sera,serf,sma,smear","definr|friend,dine,fern,find,fine,fire,ride,den,end,fed,fin,fir,red,rid|def,defi,dei,deif,deni,dern,dif,din,diner,dire,erf,ern,fen,fend,feni,fer,fid,fie,fiend,fier,finder,fined,finer,fired,firn,fried,ide,infer,ire,ired,ned,nef,neif,nerd,nid,nide,nie,nied,nief,nife,redfin,ref,refind,rei,reif,rein,ren,rend,rif,rife,rin,rind,rine","fnorst|fronts,front,frost,fort,soft,sort,torn,for,nor,not,oft,rot,son,ton|fon,fons,font,fonts,forts,fro,frons,fros,nos,ons,onst,orf,orfs,ors,ort,orts,ront,ronts,rost,rots,snort,snot,sorn,sot,tons,tor,tors,tron,trons","forsst|frosts,frost,fort,soft,sort,for,oft,rot|forts,foss,fro,fros,orf,orfs,ors,ort,orts,rost,rosts,rots,softs,sorts,sos,sot,sots,tor,tors,toss","efnorz|frozen,froze,fern,zero,zone,foe,for,nor,one,ore|eon,erf,ern,fen,fer,fez,foen,fon,fone,fore,freon,fro,froe,nef,oner,orf,orfe,ref,ren,reno,reo,rez,roe,rone,zoner","firstu|fruits,first,fruit,fist,rust,stir,suit,fir,fit,fur,its,rut,sir,sit|firs,fits,fris,frist,frit,frits,frust,furs,fust,ifs,rif,rifs,rift,rifts,rit,rits,ruts,sif,sift,situ,sri,sui,surf,tis,tui,tuis,turf,turfs,utis,uts","adegnr|garden,anger,grade,grand,range,aged,dare,dear,drag,earn,gear,near,rage,rang,read,age|agen,ager,and,ane,ard,are,ared,areg,dae,dag,dan,dang,danger,darg,dean,dearn,deg,den,denar,dern,dna,dreg,ean,ear,eard,egad,end,eng,era,erg,ern,gad,gade,gae,gaed,gaen,gan,gander,gane,gar,gare,gean,ged,gen,gena,ger,gnar,grad,gran,grande,gren,nae,nag,nard,nare,ned,neg,nerd,rad,rade,radge,rag,raged,ran,rand,ranged,rean,red,redan,reg,regna,ren,rend,renga,rna","eeglnt|gentle,gel,get,leg,let,net,ten|eel,een,elt,ene,eng,eten,gee,gelt,gen,gene,genet,gent,glee,gleet,glen,glent,lee,leet,leng,lent,nee,neg,nete,tee,teel,teen,teg,tel,tele,tene,tenge","aginst|giants,giant,sting,gain,sang,sign,sing,ant,gas,its,nag,sag,sat,sit,tag,tan|agin,agist,ags,ain,ains,ais,ait,aits,angst,ani,anis,ans,anti,antis,ants,ats,gains,gainst,gait,gaits,gan,gans,gant,gants,gast,gat,gats,gins,gis,gist,git,gits,gnat,gnats,ing,ings,ins,ita,itas,nags,nas,nat,natis,nats,nis,nit,nits,sai,sain,saint,san,sant,sati,satin,sating,sig,signa,sin,snag,snig,snit,stag,staig,stain,stang,tags,tai,taig,taigs,tain,tains,tais,tang,tangi,tangs,tans,tas,tasing,tian,tians,tig,tigs,tin,tina,ting,tings,tins,tis","beglos|globes,globe,goes,lose,sole,beg,gel,leg,log,sob|bego,begs,bel,bels,bes,blog,blogs,bog,bogle,bogles,bogs,bole,boles,bos,ego,egos,els,gels,geo,geos,glob,globs,gob,gobs,goe,goel,goels,gole,goles,gos,legs,les,lesbo,lob,lobe,lobes,lobs,loge,loges,logs,los,obe,obes,obs,oes,ogle,ogles,ole,oles,ose,seg,sego,sel,sleb,slob,sloe,slog,sog,sol","eglosv|gloves,glove,solve,goes,lose,love,sole,gel,leg,log|ego,egos,els,evo,evos,gels,geo,geos,goe,goel,goels,gole,goles,gos,gov,govs,legs,les,lev,levo,levs,loge,loges,logs,los,loves,oes,ogle,ogles,ole,oles,ose,ovel,ovels,seg,sego,sel,sev,sloe,slog,sog,sol,sov,veg,vego,vegos,vlog,vlogs,voe,voes,vog,vogs,vol,vole,voles,vols","deglno|golden,lodge,done,gold,gone,lend,long,node,den,dog,end,gel,led,leg,log,nod|deg,del,delo,doe,doen,doge,dol,dole,don,dong,dongle,ego,eld,eng,enol,eon,ged,geld,gen,geo,gled,glen,glode,god,goe,goel,gole,gon,leng,leno,lod,lode,loden,loge,lone,longe,longed,ned,neg,noel,nog,nole,ode,ogle,ogled,old,olde,olden,ole,one","acegrs|graces,grace,scare,acre,cage,care,case,gear,race,rage,sage,ace,age,arc,are,car|acer,acers,aces,acres,aesc,ager,agers,ages,ags,arcs,areg,ares,ars,cag,cager,cagers,cages,cags,cares,cars,carse,crag,crags,ear,ears,eas,era,eras,erg,ergs,ers,escar,gae,gaes,gar,gare,gars,gas,gears,ger,races,rag,rages,rags,ras,rase,rec,recs,reg,regs,res,sac,sacre,sae,sag,sager,sar,sarge,scag,scar,scrag,sea,sear,sec,seg,segar,ser,sera,serac","adegrs|grades,grade,aged,dare,dear,drag,gear,rage,read,sage,age,are,ear,era,gas,rag|ads,ager,agers,ages,ags,ard,ards,ared,areg,ares,ars,arsed,dae,daes,dag,dags,dares,darg,dargs,das,dears,deg,degas,degs,drags,dreg,dregs,eard,eards,ears,eas,eds,egad,egads,eras,erg,ergs,ers,gad,gade,gades,gads,gae,gaed,gaes,gar,gare,gars,gears,ged,geds,ger,grad,grads,rad,rade,radge,rads,raged,rages,rags,ras,rase,rased,reads,red,reds,reg,regs,res,sad,sade,sae,sag,sager,sar,sard,sarge,sea,sear,sed,seg,segar,ser,sera","aginrs|grains,grain,gain,grin,rain,rang,ring,sang,sign,sing,air,gas,nag,rag,ran,rig|agin,agrin,ags,ain,ains,airn,airns,airs,ais,ani,anis,ans,aris,ars,gains,gair,gairs,gan,gans,gar,gari,garis,garni,gars,gins,girn,girns,gis,gnar,gnars,gran,grans,grins,gris,ing,ings,ins,nags,naris,nas,nis,ragi,ragis,rags,rai,rains,rais,rangs,rani,ranis,ras,rasing,ria,rias,rigs,rin,rings,rins,rna,sag,sai,sain,sair,san,sar,sari,sarin,sig,signa,sin,sir,snag,snar,snig,sri","aegprs|grapes,grape,spare,gear,page,pear,rage,sage,age,ape,are,ear,era,gap,gas,pea|ager,agers,ages,ags,aper,apers,apes,apres,apse,areg,ares,ars,asp,asper,ears,eas,eras,erg,ergs,ers,gae,gaes,gape,gaper,gapers,gapes,gaps,gar,gare,gars,gasp,gasper,gears,ger,grasp,pager,pagers,pages,par,pare,pares,parge,parges,pars,parse,pas,pase,peag,peags,pears,peas,peg,pegs,per,pes,prase,pre,presa,rag,rages,rags,rap,raps,ras,rase,rasp,reap,reaps,reg,regs,rep,reps,res,sae,sag,sager,sap,sar,sarge,sea,sear,seg,segar,ser,sera,spa,spae,spaer,spag,spar,sparge,spear,sprag","eegrst|greets,greet,rest,tree,get,see,set|eger,egers,egest,egre,egret,egrets,ere,eres,erg,ergs,ers,erst,ese,est,ester,gee,gees,geest,ger,gere,geres,gert,gest,geste,gets,gree,grees,grese,ree,rees,reest,reg,reges,regest,regs,res,reset,ret,rete,retes,rets,seer,seg,ser,sere,serge,stee,steer,stere,tee,teer,teers,tees,teg,tegs,teres,terse,tes,trees,tres","dgnoru|ground,round,dog,dug,nod,nor,our,rod,rug,run,urn|don,dong,dor,doun,dour,dun,dung,duo,durn,duro,gnu,god,gon,gor,gourd,gur,gurn,nog,nug,nur,nurd,ord,org,oud,ourn,rong,rud,rund,rung,udo,udon,undo,ungod,urd","goprsu|groups,group,pour,soup,sour,our,pro,pug,rug|gor,gorp,gorps,gos,gup,gups,gur,gurs,gus,ops,opus,org,orgs,ors,ours,ous,pos,pours,prog,progs,pros,pugs,pur,purs,pus,roup,roups,rugs,sog,sop,sou,sprog,sprug,spug,spur,sug,sugo,sup,ugs,upgo,upo,ups,urp,urps","adgrsu|guards,guard,sugar,drag,dug,gas,rag,rug,sad,sag|ads,ags,ard,ards,argus,ars,dag,dags,darg,dargs,das,daur,daurs,drags,duar,duars,dugs,dura,duras,gad,gads,gar,gars,gau,gaud,gauds,gaur,gaurs,gaus,grad,grads,gradus,guar,guars,gur,gurs,gus,rad,rads,rags,ragu,ras,rud,rudas,ruds,ruga,rugs,rusa,sar,sard,sau,sud,sug,sura,surd,uds,ugs,urd,urds,ursa","egsstu|guests,guess,guest,get,gut,set,tug,use|ess,est,ests,gest,gests,gets,gue,gues,gus,gusset,gust,gusts,guts,seg,segs,sets,sue,sues,suet,suets,sug,sugs,sus,teg,tegs,tegu,tegus,tes,tugs,ugs,uses,ute,utes,uts","degisu|guides,guide,side,used,dig,due,dug,use|deg,degs,degu,dei,desi,deus,digs,dis,dues,dugs,dui,eds,egis,ged,geds,gid,gids,gie,gied,gies,gis,gude,gudes,gue,gues,guid,guids,guise,guised,gus,ide,ides,ids,sed,seg,sei,sig,sud,sue,sued,sug,sui,suid,uds,ugs","agirtu|guitar,air,art,gut,rag,rat,rig,rug,rut,tag,tar,tug|aguti,airt,ait,aitu,arti,gair,gait,gar,gari,gart,gat,gau,gaur,girt,git,grat,grit,guar,gur,ita,ragi,ragu,rai,rait,ratu,ria,rit,ruga,tai,taig,tau,tiar,tig,tragi,trig,trug,tui,uta","abhist|habits,habit,bait,bath,this,ash,bat,bit,has,hat,his,hit,its,sat,sit,tab|abs,absit,ahi,ahis,ahs,ais,ait,aits,ats,bah,baht,bahts,baith,baits,bas,bash,bast,baths,bats,bhat,bias,bis,bish,bist,bits,hast,hats,hist,hits,isba,ish,ita,itas,sab,sahib,sai,saith,sati,sha,shat,sib,sith,tabi,tabis,tabs,tai,tais,tas,tash,tis","aehmmr|hammer,harm,hear,mare,are,arm,ear,era,ham,her,ram|ahem,ame,emma,erm,hae,haem,hame,hare,harem,hem,herm,herma,hmm,mae,mam,mar,marm,meh,mem,rah,ream,reh,rem,rhea","aehnpp|happen,heap,pane,ape,hen,nap,pan,pea,pen|ane,app,ean,epha,hae,haen,han,hap,hep,nae,nah,nape,nappe,neap,nep,pah,pap,pape,pean,peh,pep","deeghs|hedges,hedge,edge,seed,shed,see,she|dee,dees,deg,degs,edges,edh,edhs,eds,ehed,ehs,ese,ged,geds,gee,geed,gees,ghee,ghees,heed,heeds,hes,sed,sedge,seg","ehllos|hellos,hello,shell,hole,hose,lose,sell,shoe,sole,she|ehs,ell,ells,els,hells,helo,helos,hes,hoe,hoes,holes,hols,hos,hosel,les,lol,los,losel,losh,oes,ohs,ole,oles,ose,sel,sheol,sho,sloe,soh,sol","eehlmt|helmet,heel,helm,meet,melt,them,elm,let,met,the|eel,elt,eme,eth,ethe,hele,hem,heme,het,hete,html,lee,leet,leme,lethe,mee,meh,mel,mete,tee,teel,teem,tel,tele,teme,thee,theme","hiopps|hippos,hippo,ship,shop,hip,his,hop,pop,sip|hips,hoi,hops,hos,ios,ish,iso,ohs,ois,ops,phi,phis,pho,phos,pip,pips,pis,pish,piso,poh,poi,pois,popish,pops,pos,posh,psi,sho,soh,sop,soph,sophi","ehnost|honest,stone,those,hose,host,nest,nose,note,sent,shoe,then,tone,hen,hot,net,not|ehs,ens,eon,eons,est,eth,ethnos,ethos,eths,hens,hent,hents,hes,hest,het,hets,hoe,hoes,hon,hone,hones,hons,hos,hosen,hote,hoten,hots,nesh,nets,noes,noh,nos,nosh,notes,nth,oes,ohs,one,ones,ons,onset,onst,ose,sen,set,seton,she,shen,shent,shet,sho,shone,shote,snot,soh,son,sone,sot,soth,sten,steno,ten,tens,tes,the,thens,tho,thon,toe,toes,ton,tones,tons,tose,tosh","ehnosy|honeys,honey,hose,nose,shoe,hen,hey,one,she,shy,son,soy,yes|ehs,ens,eon,eons,hens,hes,heys,hoe,hoes,hon,hone,hones,hons,hos,hosen,hosey,hoy,hoys,hye,hyen,hyens,hyes,hyson,nesh,noes,noh,nos,nosey,nosh,nosy,noy,noyes,noys,nye,nyes,nys,oes,ohs,ones,ons,ony,ose,oye,oyes,oys,sen,sey,shen,sho,shone,sny,snye,soh,sone,sye,syen,syn,syne,yeh,yen,yens,yon","ehorss|horses,shores,horse,shore,hero,hose,rose,shoe,sore,her,ore,she|ehs,eros,ers,ess,heros,hers,hes,hoe,hoer,hoers,hoes,hore,hors,hos,hoser,hosers,hoses,hoss,oes,ohs,ores,ors,ose,oses,reh,rehs,reo,reos,res,resh,rho,rhos,roe,roes,roses,ser,sers,sesh,shero,shes,sho,shoer,shoers,shoes,soh,sohs,sores,sos","ehlost|hotels,hotel,those,hole,hose,host,lose,lost,shoe,slot,sole,hot,let,lot,set,she|ehs,els,elt,elts,est,eth,ethos,eths,helo,helos,helot,helots,hes,hest,het,hets,hoe,hoes,holes,hols,holt,holts,hos,hosel,hostel,hote,hots,les,lest,lets,los,losh,lote,lotes,loth,lots,oes,ohs,ole,oles,ose,sel,sheol,shet,sho,shote,sloe,sloth,soh,sol,sot,soth,stole,tel,telos,tels,tes,the,tho,thole,tholes,toe,toes,tole,toles,tose,tosh","dhnosu|hounds,hound,sound,nod,sod,son,sun|doh,dohs,don,dons,dos,dosh,doun,dso,duh,dun,duns,dunsh,duo,duos,dush,hod,hods,hon,hond,honds,hons,hos,hun,huns,huso,nods,nodus,noh,nos,nosh,nous,nus,ods,ohs,ons,onus,oud,ouds,ous,sho,shod,shun,snod,soh,sou,sud,udo,udon,udons,udos,uds,undo,undos,uns,unshod","ehossu|houses,house,hose,shoe,hue,she,use|ehs,ess,hes,hoe,hoes,hos,hoses,hoss,hues,huso,husos,huss,oes,ohs,ose,oses,ous,sesh,shes,sho,shoes,soh,sohs,sos,sou,sous,souse,sue,sues,sus,uses","ahmnsu|humans,human,ash,ham,has,hum,man,sum,sun|ahs,amu,amus,ans,hams,han,huma,humas,hums,hun,huns,mans,manus,mas,mash,masu,maun,mna,mnas,mun,muns,mus,mush,musha,nah,nam,nams,namu,nas,nus,sam,san,sau,sha,sham,shan,shun,sma,ums,uns","aegims|images,image,game,sage,same,seam,age,aim,gas,gem,sag,sea|aegis,ageism,ages,agism,ags,aims,ais,ame,ami,amie,amies,amis,eas,egis,egma,egmas,ems,gae,gaes,gam,games,gams,gems,gie,gies,gis,gism,ism,mae,maes,mag,mage,mages,magi,mags,maise,mas,mase,meg,mega,megs,mes,mesa,mig,migs,mis,mise,sae,sai,saim,sam,seg,sei,semi,sig,sigma,sim,sima,sma","cehins|inches,shine,since,chin,inch,nice,hen,his,ice,she|cens,che,chi,chine,chines,chins,chinse,chis,cine,cines,cis,ech,ehs,eish,ens,hens,hes,hic,hie,hies,hin,hins,hisn,ices,ich,iches,ichs,ins,ish,nesh,niche,niches,nie,nies,nis,nish,sec,sech,sei,sen,shen,shin,sic,sice,sich,sien,sin,sine,sinh","inpstu|inputs,input,spin,suit,unit,its,nip,nut,pin,pit,pun,put,sip,sit,sun,tin|ins,inust,nips,nis,nit,nits,nus,nuts,pins,pint,pints,pis,pits,piu,psi,pst,ptui,puns,punt,punts,pus,puts,sin,situ,situp,snip,snit,spit,spun,stun,sui,suint,sup,tins,tip,tips,tis,tui,tuis,tun,tuns,tup,tups,uni,unis,units,uns,ups,utis,uts","adilns|island,nails,snail,dial,laid,land,said,sail,sand,slid,aid,and,lad,lid,sad|ads,aids,ail,ails,ain,ains,ais,als,ands,ani,anil,anils,anis,ans,dais,dal,dali,dalis,dals,dan,dans,das,dials,din,dins,dis,disa,dna,ids,ins,lads,lain,lands,las,lias,lids,lin,lind,linds,lins,lis,nail,nas,nid,nidal,nids,nil,nils,nis,sadi,sai,sain,sal,san,sial,sida,sild,sin,sind,slain","acejkt|jacket,cake,take,ace,act,ate,cat,eat,jet,tea|ake,cate,eta,jack,jak,jake,jeat,kae,kat,kea,ket,keta,tace,tack,tae,taj,tak,teak,tec","bjmosu|jumbos,jumbo,bus,job,mob,sob,sub,sum|bos,bum,bums,jobs,jus,mobs,mos,mou,mous,mus,muso,obs,ombu,ombus,oms,ous,soju,som,sou,soum,sumo,umbo,umbos,ums","eikntt|kitten,kite,knit,tent,ink,kin,kit,net,ten,tie,tin|eik,ettin,ken,kent,ket,kine,nek,nett,nie,nit,nite,tein,tet,tik,tike,tine,tink,tint,tite","abells|labels,label,able,ball,base,bell,sale,seal,sell,slab,all,lab,sea|ables,abs,alb,albe,albs,ale,ales,alls,als,bael,baels,bal,bale,bales,bals,bas,beal,beals,bel,bells,bels,bes,blae,blaes,blase,eas,ell,ells,els,labs,las,lase,lea,leal,leas,les,sab,sabe,sable,sae,sal,sall,salle,sel,slae,sleb","addelr|ladder,dared,dare,deal,dear,lead,read,real,add,are,dad,ear,era,lad,led,red|adder,addle,alder,ale,ard,ared,arle,dae,dal,dale,dedal,del,drad,dread,eard,earl,eld,lade,laded,lader,laer,lar,lard,larded,lare,lea,lear,rad,raddle,rade,rale,readd,redd","aelrss|lasers,laser,less,real,sale,seal,are,ear,era,sea|ale,ales,als,ares,arle,arles,ars,arses,earl,earls,ears,eas,els,eras,ers,ess,laer,laers,lar,lare,lares,lars,las,lase,lases,lass,lea,lear,lears,leas,les,rale,rales,ras,rase,rases,rasse,rassle,reals,res,sae,sal,sales,sals,salse,sar,sars,seals,sear,sears,seas,sel,sels,ser,sera,seral,sers,slae,slaes","aghlsu|laughs,laugh,ash,gas,has,hug,lag,sag|aglu,aglus,ags,ahs,als,alu,alus,augh,gal,gals,gash,gau,gaus,gul,gula,gulas,guls,gus,gush,gusla,hag,hags,haul,hauls,hugs,hula,hulas,lags,lah,lahs,las,lash,lug,lugs,lush,sal,sau,saugh,saul,sha,shaul,shul,slag,slug,sug,sugh,ugh,ughs,ugs","aelrsy|layers,early,laser,layer,easy,real,rely,sale,seal,year,are,ear,era,lay,ray,say|aery,ale,ales,als,ares,arle,arles,ars,arsey,arsy,ary,aryl,aryls,aye,ayes,ayre,ayres,ays,earl,earls,ears,eas,els,eras,ers,eyas,eyra,eyras,laer,laers,lar,lare,lares,lars,las,lase,lays,lea,lear,lears,leary,leas,les,ley,leys,lyase,lye,lyes,lyra,lyre,lyres,lyse,rale,rales,ras,rase,rayle,rays,reals,relay,relays,res,resay,rya,ryal,ryals,ryas,rye,ryes,sae,sal,sar,sayer,sea,sear,sel,ser,sera,seral,sey,slae,slay,slayer,sley,sly,slyer,sye,yae,yale,yales,yar,yare,yas,yea,years,yeas,yer,yes","aelnrs|learns,laser,learn,earn,lane,lean,lens,near,real,sale,seal,are,ear,era,ran,sea|ale,ales,als,ane,anes,ans,ares,arle,arles,ars,ean,eans,earl,earls,earns,ears,eas,elan,elans,els,ens,eras,ern,erns,ers,laer,laers,lanes,lar,lare,lares,larn,larns,lars,las,lase,lea,leans,lear,lears,leas,les,nae,naes,nare,nares,nas,neal,neals,nears,neral,rale,rales,ras,rase,reals,rean,reans,ren,renal,rens,res,rna,sae,sal,san,sane,saner,sar,sean,sear,sel,sen,sena,ser,sera,seral,slae,slane,snar,snare,snarl","aeelsv|leaves,leave,ease,else,sale,save,seal,vase,eve,sea,see|ale,alee,ales,als,ave,avel,avels,aves,eale,eales,eas,easel,eave,eaves,eel,eels,els,elve,elves,ese,eves,las,lase,lav,lave,laves,lavs,lea,leas,lease,lee,lees,les,lev,leva,levas,leve,levs,sae,sal,salve,sav,seel,sel,sele,selva,sev,slae,sleave,slee,vae,vaes,vale,vales,valse,vas,veal,veals,vee,vees,vela,vele,veles","elmnos|lemons,melons,lemon,melon,lens,lose,mole,nose,sole,some,elm,men,one,son|elms,els,emo,emos,ems,enol,enols,ens,eon,eons,leno,lenos,les,lome,lomes,lone,los,mel,mels,meno,mes,meson,moe,moes,mol,moles,mols,mon,mons,mos,mose,noel,noels,noes,nole,noles,nom,nome,nomes,noms,nos,oes,ole,oles,olm,olms,omen,omens,oms,ones,ons,ose,sel,sen,sloe,sol,solemn,som,sone","ghilst|lights,light,sight,list,sigh,this,his,hit,its,lit,sit|ghi,ghis,gilt,gilts,gis,gist,git,gits,glit,glits,hilt,hilts,hist,hits,ish,lig,ligs,lis,lith,liths,lits,sig,silt,sith,slight,slit,thig,thigs,tig,tigs,til,tils,tis","iilmst|limits,limit,list,mist,slim,its,lit,sit|isit,ism,lis,lits,mil,mils,milt,milts,mis,mislit,mitis,silt,sim,simi,slit,smit,stim,til,tils,tis","adilrz|lizard,dial,laid,raid,rail,aid,air,lad,lid,rid|adz,ail,ard,arid,aril,dal,dali,dari,dirl,drail,izar,izard,lair,laird,lar,lard,lari,liar,liard,lidar,lira,rad,rai,ria,riad,rial,riz,riza,zari,zila","deglos|lodges,lodge,does,dose,goes,gold,lose,sled,sold,sole,dog,gel,led,leg,log,old|deg,degs,del,delo,delos,dels,doe,doge,doges,dogs,dol,dole,doles,dols,dos,dso,eds,ego,egos,eld,elds,els,ged,geds,geld,gelds,gels,geo,geos,gled,gleds,glode,god,gods,goe,goel,goels,golds,gole,goles,gos,legs,les,lod,lode,lodes,lods,loge,loges,logs,los,ode,odes,ods,oes,ogle,ogled,ogles,olde,olds,ole,oles,ose,sed,seg,sego,sel,seld,sloe,slog,sod,sog,sol,soled","ajmors|majors,major,arm,jam,jar,oar,ram|arms,ars,jams,jars,jor,joram,jorams,jors,mar,mars,mas,moa,moas,mor,mora,moras,mors,mos,oars,oma,omas,oms,ora,ors,osar,raj,rams,ras,roam,roams,rom,roma,romas,roms,sam,sar,sma,soar,soja,som,soma,sora","aekmrs|makers,maker,make,mare,mark,mask,rake,sake,same,seam,are,arm,ask,ear,era,ram|ake,akes,ame,ares,ark,arks,arms,ars,asker,ears,eas,ems,eras,erk,erks,erm,ers,eskar,kae,kaes,kam,kame,kames,kas,kea,keas,kerma,kesar,ksar,mae,maes,mak,makes,maks,mar,mares,marks,mars,marse,mas,mase,maser,masker,merk,merks,mes,mesa,rakes,rams,ras,rase,reak,reaks,ream,reams,rem,rems,res,sae,saker,sam,samek,sar,sark,sea,sear,ser,sera,serk,ska,sker,sma,smear,smerk","agmnos|mangos,among,mango,sang,song,ago,gas,man,nag,sag,son|agon,agons,ags,ans,gam,gams,gan,gans,goa,goas,gon,gons,gos,mag,mags,mang,mangs,mano,manos,mans,mas,mason,mna,mnas,moa,moan,moans,moas,mog,mogs,mon,mona,monas,mong,mons,mos,nags,nam,nams,naos,nas,nog,nogs,nom,noma,nomas,noms,nos,ogam,ogams,oma,omas,oms,ons,sago,sam,san,sango,sma,smog,snag,snog,sog,som,soma,soman","aelmps|maples,maple,lamp,leap,male,meal,pale,palm,sale,same,seal,seam,ape,elm,lap,map|ale,ales,alme,almes,alms,alp,alps,als,ame,amp,ample,amps,apes,apse,asp,eas,elms,els,ems,lam,lame,lames,lamps,lams,laps,lapse,las,lase,lea,leam,leams,leaps,leas,lep,leps,les,mae,maes,mal,males,mals,maps,mas,mase,meals,mel,mela,melas,mels,mes,mesa,mesal,pal,pales,palms,pals,pam,pams,pas,pase,pea,peal,peals,peas,pel,pela,pelas,pelma,pels,pes,plasm,plea,pleas,psalm,sae,sal,salep,salp,sam,samp,sample,sap,sea,sel,sepal,slae,slam,slap,sma,spa,spae,spale,spam,speal","aekmrt|market,maker,make,mare,mark,mate,meat,rake,rate,take,tame,team,tear,term,are,arm|ake,ame,aret,ark,armet,art,ate,ear,eat,era,erk,erm,eta,kae,kam,kame,kart,kat,kea,kerma,ket,keta,mae,mak,mar,mart,mat,mater,merk,met,meta,ram,ramet,rat,reak,ream,rem,ret,tae,tak,taker,tam,tamer,tar,tare,tea,teak,tram,trek,trem,trema","amorsy|mayors,mayor,army,rosy,arm,may,oar,ram,ray,say,soy,yam|arms,ars,arsy,ary,ays,mar,mars,mary,mas,mayo,mayos,mays,moa,moas,mor,mora,moras,moray,morays,mors,mos,moy,moya,moyas,moys,oars,oary,oma,omas,oms,ora,ors,osar,oys,rams,ras,rays,roam,roams,rom,roma,romas,roms,rya,ryas,sam,sar,sma,soar,som,soma,somy,sora,soya,symar,yams,yar,yas,yom","adelms|medals,medal,deal,lead,made,male,meal,sale,same,seal,seam,sled,dam,elm,lad,led|ads,ale,ales,alme,almes,alms,als,ame,dae,daes,dal,dale,dales,dals,dame,dames,dams,damsel,das,deals,del,dels,eas,eds,eld,elds,elms,els,ems,lade,lades,lads,lam,lame,lamed,lameds,lames,lams,las,lase,lased,lea,leads,leam,leams,leas,les,mad,mads,mae,maes,mal,males,mals,mas,mase,mead,meads,meals,med,meds,mel,mela,melas,meld,melds,mels,mes,mesa,mesal,sad,sade,sae,sal,sam,sea,sed,sel,seld,slade,slae,slam,sma","aelmst|metals,least,metal,steam,east,last,late,male,mast,mate,meal,meat,melt,sale,salt,same|ale,ales,alme,almes,alms,als,alt,alts,ame,ate,ates,ats,eas,eat,eats,elm,elms,els,elt,elts,ems,est,eta,etas,lam,lame,lames,lamest,lams,las,lase,lat,lats,lea,leam,leams,leas,leat,leats,les,lest,let,lets,mae,maes,mal,males,mals,malt,malts,mas,mase,mat,mates,mats,meals,meats,mel,mela,melas,mels,melts,mes,mesa,mesal,met,meta,mets,sae,sal,salet,sam,samlet,sat,sate,satem,sea,seal,seam,seat,sel,set,seta,setal,slae,slam,slat,slate,sma,smalt,smelt,stale,steal,stela,stem,tae,tael,taels,taes,tale,tales,tam,tame,tames,tams,tas,tase,tea,teal,teals,team,teams,teas,tel,tela,tels,tems,tes,tesla","ddeilm|middle,dime,lime,mild,did,dim,elm,led,lid,lie|dei,deid,deil,del,deli,diel,eild,eld,ide,idem,idle,idled,lei,lied,limed,med,mel,meld,mid,mil,milded,mile","ceimns|minces,mince,since,mice,mine,nice,ice,men|cens,cine,cines,cis,cnemis,emic,emics,ems,ens,ices,ins,ism,mein,meins,mes,mesic,mic,mics,mien,miens,mines,mis,mise,nie,nies,nim,nims,nis,sec,sei,semi,sen,sic,sice,sien,sim,sin,sine","imnors|minors,minor,iron,ion,nor,rim,sir,son|inro,ins,ions,ios,irons,ism,iso,mino,minos,mir,miro,mirs,mis,miso,moi,mon,mons,mor,morn,morns,mors,mos,nim,nims,nis,noir,noirs,nom,noms,nori,noris,norm,norms,nos,ois,oms,ons,ornis,ors,rims,rin,rins,roin,roins,rom,roms,rosin,sim,sin,smir,som,sori,sorn,sri","eimntu|minute,item,menu,mine,mint,time,tune,unit,men,met,net,nut,ten,tie,tin|emit,emu,etui,mein,meint,ment,meu,mien,minuet,mite,mun,muni,munt,mut,mute,muti,mutine,neum,nie,nim,nit,nite,tein,tine,tui,tum,tun,uni,unite,unmet,untie,ute","eimntt|mitten,item,mine,mint,mitt,tent,time,men,met,net,ten,tie,tin|emit,ettin,mein,meint,ment,mien,mite,nett,nie,nim,nit,nite,tein,tet,tine,tint,tite,titmen","delmos|models,model,does,dome,dose,lose,mode,mole,sled,sold,sole,some,elm,led,old,sod|del,delo,delos,dels,demo,demos,doe,dol,dole,doles,dols,dom,domes,doms,dos,dso,eds,eld,elds,elms,els,emo,emos,ems,les,lod,lode,lodes,lods,lome,lomes,los,med,meds,mel,meld,melds,mels,mes,mod,modes,mods,moe,moes,mol,mold,molds,moles,mols,mos,mose,ode,odes,ods,oes,olde,olds,ole,oles,olm,olms,oms,ose,sed,sel,seld,seldom,sloe,sol,soled,som","emnosy|moneys,money,nose,some,men,one,son,soy,yes|emo,emos,ems,emys,ens,eon,eons,meno,mes,meson,moe,moes,mon,mons,mony,mos,mose,mosey,moy,moys,noes,nom,nome,nomes,noms,nos,nosey,nosy,noy,noyes,noys,nye,nyes,nys,oes,omen,omens,oms,ones,ons,ony,ose,oye,oyes,oys,sen,sey,sny,snye,som,somy,sone,sye,syen,syn,syne,yen,yens,yom,yon","hmnost|months,month,host,most,moth,hot,not,son,ton|hom,homs,hon,hons,hos,hots,mho,mhos,mon,mons,mos,mosh,mot,moths,mots,noh,nom,noms,nos,nosh,nth,ohm,ohms,ohs,oms,ons,onst,shmo,sho,snot,soh,som,sot,soth,tho,thon,tom,toms,tons,tosh","ehmort|mother,hero,home,more,moth,term,them,her,hot,met,ore,rot,the,toe|emo,erm,eth,hem,herm,het,hoe,hoer,hom,homer,hore,hote,meh,metho,metro,mho,moe,mohr,mor,mort,mot,mote,ohm,omer,ort,other,reh,rem,reo,ret,rho,roe,rom,rote,tehr,therm,tho,thro,throe,tom,tome,tor,tore,trem","moorst|motors,motor,storm,most,room,root,sort,rot,too|moo,moor,moors,moos,moot,moots,mor,mors,mort,morts,mos,mot,mots,oms,oom,ooms,oor,oos,oot,oots,ors,ort,orts,rom,roms,roo,rooms,roos,roost,roots,rost,roto,rotos,rots,smoor,smoot,som,soom,soot,sot,stoor,tom,tomo,tomos,toms,toom,tooms,tor,toro,toros,tors,torso","hmostu|mouths,mouth,shout,south,host,most,moth,must,shut,hot,hum,hut,out,sum|hom,homs,hos,hots,hout,houts,hums,huso,huts,mho,mhos,mos,mosh,mot,moths,mots,motu,motus,mou,mous,mus,mush,muso,musth,mut,muts,ohm,ohms,ohs,oms,ous,oust,outs,shmo,sho,shtum,smout,soh,som,sot,soth,sou,soum,sout,stum,sumo,tho,thou,thous,thus,tom,toms,tosh,tum,tums,tush,ums,uts","aenrtu|nature,aunt,earn,near,neat,rate,rent,tear,true,tuna,tune,turn,ant,are,art,ate|ane,ante,antre,aret,arnut,aue,aune,aunter,ean,ear,eat,eau,era,ern,eta,etna,nae,nare,nat,net,nur,nut,ran,rant,rat,ratu,raun,rean,ren,ret,rna,rue,run,rune,runt,rut,tae,tan,tane,tar,tare,tarn,tau,tea,ten,tern,tuan,tun,tuner,unrate,urate,ure,urea,urena,urn,uta,ute","ghinst|nights,things,night,sight,sting,thing,hint,sigh,sign,sing,thin,this,his,hit,its,sit|ghi,ghis,gins,gis,gist,git,gits,hin,hing,hings,hins,hints,hisn,hist,hits,ing,ings,ins,ish,nigh,nighs,nis,nish,nit,nits,nth,shin,sig,sin,sinh,sith,snig,snit,thig,thigs,thins,tig,tigs,tin,ting,tings,tins,tis","belnos|nobles,noble,bone,lens,lose,nose,sole,one,sob,son|bel,belon,belons,bels,ben,bens,bes,bole,boles,bon,bones,bos,ebon,ebons,els,enol,enols,ens,eon,eons,leno,lenos,les,lesbo,lob,lobe,lobes,lobs,lone,los,neb,nebs,nob,nobs,noel,noels,noes,nole,noles,nos,obe,obes,obs,oes,ole,oles,ones,ons,ose,sel,sen,sleb,slob,sloe,sneb,snob,sol,sone","elnosv|novels,novel,solve,lens,lose,love,nose,oven,sole,one,son|els,enol,enols,ens,eon,eons,evo,evos,leno,lenos,les,lev,levo,levs,lone,los,loves,noel,noels,noes,nole,noles,nos,oes,ole,oles,ones,ons,ose,ovel,ovels,ovens,sel,sen,sev,sloe,sloven,sol,sone,sov,voe,voes,vol,vole,voles,vols","bemnru|number,burn,menu,bun,men,rub,run,urn|ben,berm,bren,bru,brume,bum,bur,emu,erm,ern,meu,mun,mure,neb,neum,nub,numb,nur,reb,rem,ren,rube,rue,rume,rumen,rune,umbe,umber,umbre,unbe,urb,ure","enrssu|nurses,nurse,sure,user,run,sun,urn,use|ens,ern,erns,ers,ess,ness,nur,nurs,nus,ren,rens,res,rue,rues,rune,runes,runs,ruse,ruses,sen,sens,ser,sers,sue,suer,suers,sues,suns,sus,uns,ure,ures,urns,users,uses","effors|offers,offer,rose,sore,foe,for,off,ore|eff,effs,efs,erf,eros,ers,fer,fes,foes,fore,fores,fro,froe,froes,fros,oes,offs,ores,orf,orfe,orfes,orfs,ors,ose,ref,reffo,refs,reo,reos,res,roe,roes,ser,serf","eilosv|olives,olive,solve,evil,live,lose,love,soil,sole,lie,oil|els,evils,evo,evos,ios,isle,iso,lei,leis,les,lev,levis,levo,levs,lies,lis,lives,los,loves,oes,oils,ois,ole,oles,ose,ovel,ovels,sei,seil,sel,sev,sile,silo,slive,sloe,sol,solei,soli,sov,veil,veils,vie,vies,vile,viol,viols,vis,vise,vlei,vleis,vlies,voe,voes,voile,voiles,vol,vole,voles,vols","aegnor|orange,anger,range,earn,gear,gone,near,rage,rang,age,ago,are,ear,era,nag,nor|aeon,aero,agen,ager,agon,agone,agro,ane,areg,argon,ean,ego,eng,eoan,eon,erg,ergo,ergon,ern,gae,gaen,gan,gane,gar,gare,gean,gen,gena,genoa,genro,geo,ger,gnar,goa,goe,goer,gon,goner,gor,gora,gran,gren,groan,grone,nae,nagor,nare,neg,nog,oar,ogre,onager,one,oner,ora,orang,ore,org,organ,rag,ran,rean,reg,regna,rego,ren,renga,reno,reo,rna,roan,roe,rone,rong","biorst|orbits,orbit,sort,stir,bit,its,orb,rib,rob,rot,sir,sit,sob|bio,bios,biro,biros,bis,bist,bistro,bito,bitos,bits,boi,bois,bor,bors,bort,borts,bos,bot,bots,brio,brios,bris,brit,brits,bro,bros,ios,iso,obi,obis,obit,obits,obs,ois,orbs,ors,ort,orts,ribs,riot,riots,rit,rits,robs,roist,rost,rosti,roti,rotis,rots,sib,sorb,sori,sot,sri,stob,tiro,tiros,tis,tor,tori,tors,torsi,trio,trios,trois","deorrs|orders,order,does,dose,rode,rose,sore,ore,red,rod,sod|dero,deros,derro,doe,doer,doers,dor,dore,dores,dorr,dorrs,dors,dorse,dorser,dos,doser,dso,eds,eros,err,errs,ers,ode,odes,ods,oes,ord,ords,ores,ors,ose,redo,redos,reds,reo,reos,res,resod,rodes,rods,roe,roed,roes,rore,rores,rosed,sed,ser,serr,sord,sored,sorer","eorstt|otters,otter,store,rest,rose,sore,sort,test,ore,rot,set,toe,tot|eros,ers,erst,est,estro,oes,ores,ors,ort,orts,ose,reo,reos,res,resto,ret,rets,roe,roes,roset,rost,rote,rotes,rots,rotte,rottes,ser,sett,sot,stet,stot,tes,tet,tets,toes,tor,tore,tores,tors,torse,tort,torte,tortes,torts,tose,tost,tote,toter,toters,totes,tots,tres,trest,tret,trets,trot,trots","enorsw|owners,owner,worse,nose,rose,snow,sore,wore,new,nor,now,one,ore,owe,own,row|enow,enows,ens,eon,eons,ern,erns,eros,ers,news,noes,nos,noser,nows,oes,oner,oners,ones,ons,ores,ors,ose,ower,owes,owns,owre,owres,owse,owsen,ren,reno,renos,rens,reo,reos,res,resow,resown,rew,rewon,rews,roe,roes,rone,rones,rowen,rowens,rows,sen,senor,ser,seron,serow,sew,sewn,snore,son,sone,sorn,sow,sower,sown,sowne,swore,sworn,wen,wens,wero,weros,woe,woes,won,wone,wons,worn,worsen,wos,wren,wrens","ainpst|paints,paint,pain,past,snap,span,spin,ant,apt,its,nap,nip,pan,pat,pin,pit|ain,ains,ais,ait,aits,ani,anis,ans,anti,antis,ants,apts,asp,ats,inapt,ins,ita,itas,naps,nas,nat,natis,nats,nipa,nipas,nips,nis,nit,nits,pains,pais,pans,pant,pants,pas,patin,patins,pats,pia,pian,pians,pias,pina,pinas,pins,pint,pinta,pintas,pints,pis,pita,pitas,pits,psi,pst,ptisan,sai,sain,saint,san,sant,sap,sat,sati,satin,sin,sip,sit,snip,snit,spa,spait,spat,spina,spit,stain,stap,stipa,tai,tain,tains,tais,tan,tans,tap,tapis,taps,tas,tian,tians,tin,tina,tins,tip,tips,tis","aadnps|pandas,panda,sand,snap,span,and,nap,pad,pan,sad,sap,spa|aas,ads,ana,anas,ands,ans,ansa,asp,dan,dans,dap,daps,das,dna,nada,nadas,napa,napas,naps,nas,paan,paans,pads,pand,pands,pans,pas,san,sapan","aelnps|panels,planes,panel,plane,lane,lean,leap,lens,pale,pane,plan,sale,seal,snap,span,ape|ale,ales,alp,alps,als,ane,anes,ans,apes,apse,asp,aspen,ean,eans,eas,elan,elans,els,ens,lanes,lap,laps,lapse,las,lase,lea,leans,leaps,leas,lep,leps,les,nae,naes,nap,nape,napes,naps,nas,neal,neals,neap,neaps,nep,neps,pal,pales,pals,pan,panes,pans,pas,pase,pea,peal,peals,pean,peans,peas,pel,pela,pelas,pels,pen,penal,pens,pes,plans,plea,pleas,plena,sae,sal,salep,salp,san,sane,sap,sea,sean,sel,sen,sena,sepal,slae,slane,slap,sneap,spa,spae,spale,spane,speal,spean","aepprs|papers,paper,spare,pear,ape,are,ear,era,pea,rap,sap,sea,spa|aper,apers,apes,app,apps,apres,apse,ares,ars,asp,asper,ears,eas,eras,ers,pap,pape,papes,paps,par,pare,pares,parp,parps,pars,parse,pas,pase,pears,peas,pep,peps,per,perp,perps,pes,prase,pre,prep,preps,presa,rappe,raps,ras,rase,rasp,reap,reaps,rep,repp,repps,reps,res,sae,sapper,sar,sear,ser,sera,spae,spaer,spar,spear","aenprt|parent,earn,near,neat,pane,part,pear,rate,rent,tape,tear,trap,ant,ape,apt,are|ane,ante,antre,aper,apert,apter,aret,arpen,arpent,art,ate,ean,ear,eat,enrapt,entrap,era,ern,eta,etna,nae,nap,nape,nare,nat,neap,nep,net,pan,pant,panter,par,pare,paren,pat,pate,paten,pater,pea,pean,peart,peat,pen,pent,per,pern,pert,pet,petar,prat,prate,pre,ran,rant,rap,rapt,rat,rean,reap,ren,rep,ret,rna,tae,tan,tane,tap,tapen,taper,tar,tare,tarn,tarp,tea,ten,tepa,tern,trape,trepan","aoprrt|parrot,part,port,roar,trap,apt,art,oar,oat,opt,pat,pot,pro,rap,rat,rot|apo,aport,atop,opa,ora,orra,ort,par,parr,poa,porta,prao,prat,proa,rapt,raptor,rato,rort,rota,tao,tap,tar,taro,tarp,top,tor,tora,torr,trop","aceeps|peaces,peace,space,cape,case,ease,pace,ace,ape,cap,pea,sap,sea,see,spa|aces,aesc,apes,apse,asp,capes,caps,cease,cee,cees,cep,cepe,cepes,ceps,eas,escape,ese,pac,paces,pacs,pas,pase,peas,pease,pec,pecs,pee,pees,pes,sac,sae,scape,sec,seep,spae,spec","aelprs|pearls,laser,pearl,spare,leap,pale,pear,real,sale,seal,ape,are,ear,era,lap,pal|ale,ales,alp,alps,als,aper,apers,apes,apres,apse,ares,arle,arles,ars,asp,asper,earl,earls,ears,eas,els,eras,ers,laer,laers,laps,lapse,lapser,lar,lare,lares,lars,las,lase,lea,leaps,lear,lears,leas,lep,lepra,leps,lerp,lerps,les,paler,pales,pals,par,pare,pares,parle,parles,pars,parse,pas,pase,pea,peal,peals,pears,peas,pel,pela,pelas,pels,per,pes,plea,pleas,prase,pre,presa,rale,rales,rap,raps,ras,rase,rasp,reals,reap,reaps,rep,reps,res,sae,sal,salep,salp,sap,sar,sea,sear,sel,sepal,ser,sera,seral,slae,slap,spa,spae,spaer,spale,spar,speal,spear","adelps|pedals,pedal,deal,lead,leap,pale,sale,seal,sled,ape,lad,lap,led,pad,pal,pea|ads,ale,ales,alp,alps,als,aped,apes,apse,asp,dae,daes,dal,dale,dales,dals,dap,daps,das,deals,del,dels,dep,deps,eas,eds,eld,elds,els,lade,lades,lads,laps,lapse,lapsed,las,lase,lased,lea,leads,leaps,leas,lep,leps,les,padle,padles,pads,paled,pales,pals,pas,pase,peal,peals,peas,ped,peds,pel,pela,pelas,pels,pes,plea,plead,pleads,pleas,pled,sad,sade,sae,sal,salep,salp,sap,sea,sed,sel,seld,sepal,slade,slae,slap,spa,spade,spae,spaed,spald,spale,speal,sped,speld","ceilnp|pencil,clip,line,nice,pile,pine,ice,lie,lip,nip,pen,pie,pin|ceil,cel,cep,ciel,cine,cline,epic,incle,lei,lep,lice,lien,lin,lipe,nep,nie,nil,pec,pein,pel,peni,pic,pice,plie","enoprs|person,nose,open,pose,rope,rose,sore,nor,one,ore,pen,pro,son|ens,eon,eons,epos,ern,erns,eros,ers,nep,neps,noes,nope,nos,noser,oes,oner,oners,ones,ons,ope,opens,opes,ops,ores,ors,ose,pens,peon,peons,per,pern,perns,pes,peso,pone,pones,pons,pore,pores,pos,poser,pre,preon,prone,pros,prose,ren,reno,renos,rens,reo,reos,rep,repo,repos,reps,res,roe,roes,rone,rones,ropes,sen,senor,ser,seron,snore,sone,sop,sorn,spore","aelpst|petals,plates,least,petal,plate,east,last,late,leap,pale,past,pest,sale,salt,seal,seat|ale,ales,alp,alps,als,alt,alts,ape,apes,apse,apt,apts,asp,ate,ates,ats,eas,eat,eats,els,elt,elts,est,eta,etas,lap,laps,lapse,las,lase,lat,lats,lea,leaps,leapt,leas,leat,leats,lep,leps,lept,lepta,les,lest,let,lets,pal,pales,palest,palet,palets,pals,pas,pase,paste,pastel,pat,pate,pates,pats,pea,peal,peals,peas,peat,peats,pel,pela,pelas,pels,pelt,pelta,pelts,pes,pet,pets,plast,plat,plats,plea,pleas,pleat,pleats,pst,sae,sal,salep,salet,salp,sap,sat,sate,sea,sel,sepal,sept,septa,septal,set,seta,setal,slae,slap,slat,slate,slept,spa,spae,spale,spalt,spat,spate,speal,speat,spelt,spet,splat,stale,stap,staple,steal,stela,step,tae,tael,taels,taes,tale,tales,tap,tape,tapes,taps,tas,tase,tea,teal,teals,teas,tel,tela,tels,tepa,tepal,tepals,tepas,tes,tesla","ehnops|phones,phone,hope,hose,nose,open,pose,shoe,shop,hen,hop,one,pen,she,son|ehs,ens,eon,eons,epos,hens,hep,heps,hes,hesp,hoe,hoes,hon,hone,hones,hons,hopes,hops,hos,hosen,nep,neps,nesh,noes,noh,nope,nos,nosh,oes,ohs,ones,ons,ope,opens,opes,ops,ose,peh,pehs,pens,peon,peons,pes,peso,pheon,pho,phon,phons,phos,poh,pone,pones,pons,pos,posh,sen,shen,sho,shone,shope,soh,sone,sop,soph","hoopst|photos,photo,hoop,host,post,shop,spot,stop,hop,hot,opt,pot,too,top|hoo,hoops,hoot,hoots,hops,hos,hots,oho,ohos,ohs,ooh,oohs,oop,oops,oos,oot,oots,ops,opts,pho,phos,phot,phots,pht,poh,poo,pooh,poohs,poos,poot,poots,pos,posh,posho,pothos,pots,pst,sho,shoo,shoop,soh,soho,soop,soot,sooth,sop,soph,sot,soth,stoop,tho,toho,tohos,toph,tophs,topo,topos,tops,tosh","ainops|pianos,piano,pain,snap,soap,span,spin,ion,nap,nip,pan,pin,sap,sip,son,spa|ain,ains,ais,ani,anis,ans,apo,apos,apso,asp,ins,ions,ios,iso,naoi,naos,naps,nas,nipa,nipas,nips,nis,nos,ois,ons,opa,opas,ops,opsin,pains,pais,pans,pas,pia,pian,pians,pias,pina,pinas,pins,pion,pions,pis,piso,poa,poas,poi,pois,pons,pos,psi,psion,psoai,sai,sain,san,sin,snip,sop,spina","ceiklp|pickle,clip,like,peck,pick,pile,elk,ice,lie,lip,pie|ceil,cel,cep,ciel,cleik,eik,epic,ick,ickle,ilk,kelp,kep,kepi,kilp,kip,kipe,lei,lek,lep,lice,lick,lipe,pec,pel,pic,pice,pike,plie","ceeips|pieces,piece,spice,ice,pie,see,sip|cee,cees,cep,cepe,cepes,ceps,cis,epic,epics,ese,ices,pec,pecs,pee,pees,peise,pes,pic,pice,pics,pies,pis,pise,psi,sec,seep,sei,sepic,sic,sice,sipe,spec,specie,spie","illopw|pillow,pill,plow,will,ill,lip,low,oil,owl|lilo,lipo,lol,lop,lowp,poi,pol,poll,pow","ilopst|pilots,pilot,list,lost,plot,post,slip,slot,soil,spot,stop,its,lip,lit,lot,oil|ios,iso,lipo,lipos,lips,lis,lisp,lits,lop,lops,los,loti,lots,oils,ois,ops,opt,opts,pis,piso,pistol,pit,pits,plots,poi,pois,pol,polis,pols,polt,polts,pos,posit,postil,pot,pots,psi,pst,silo,silt,sip,sit,slipt,slit,slop,sol,soli,sop,sot,spilt,spit,split,spoil,spoilt,til,tils,tip,tips,tis,toil,toils,top,topi,topis,tops","aipszz|pizzas,pizza,sap,sip,spa,zap,zip|ais,asp,pais,pas,pia,pias,pis,psi,sai,saz,zaps,zas,zips,ziz","acelps|places,place,scale,space,cape,case,clap,lace,leap,pace,pale,sale,seal,ace,ape,cap|aces,aesc,ale,alec,alecs,ales,alp,alps,als,apes,apse,asp,cal,calp,calps,cals,capes,caple,caps,cel,cels,cep,ceps,claes,claps,clasp,eas,els,lac,laces,lacs,lap,laps,lapse,las,lase,lea,leaps,leas,lep,leps,les,pac,paces,pacs,pal,pales,pals,pas,pase,pea,peal,peals,peas,pec,pecs,pel,pela,pelas,pels,pes,plea,pleas,sac,sae,sal,salep,salp,sap,scalp,scape,sea,sec,sel,sepal,slae,slap,spa,spae,spale,speal,spec","ailnps|plains,nails,plain,snail,pail,pain,plan,sail,slip,snap,span,spin,lap,lip,nap,nip|ail,ails,ain,ains,ais,alp,alps,als,ani,anil,anils,anis,ans,asp,ins,lain,lapin,lapins,lapis,laps,las,lias,lin,lins,lipa,lipas,lips,lis,lisp,nail,naps,nas,nil,nils,nipa,nipas,nips,nis,pails,pains,pais,pal,pali,palis,pals,pan,pans,pas,pia,pial,pian,pians,pias,pila,pin,pina,pinas,pins,pis,plans,psi,sai,sain,sal,salp,san,sap,sial,sin,sip,slain,slap,snip,spa,spail,spial,spina,spinal","aelnpt|planet,panel,petal,plane,plant,plate,lane,late,lean,leap,neat,pale,pane,plan,tale,tape|ale,alp,alt,ane,ant,ante,ape,apt,ate,ean,eat,elan,elt,eta,etna,lant,lap,lat,laten,lea,leant,leapt,leat,lent,lep,lept,lepta,let,nae,nap,nape,nat,neal,neap,nep,net,pal,palet,pan,pant,pat,pate,paten,pea,peal,pean,peat,pel,pela,pelt,pelta,pen,penal,pent,pet,plat,platen,plea,pleat,plena,tae,tael,tan,tane,tap,tapen,tea,teal,tel,tela,ten,tepa,tepal","alnpst|plants,plant,last,past,plan,salt,snap,span,ant,apt,lap,nap,pal,pan,pat,sap|alp,alps,als,alt,alts,ans,ants,apts,asp,ats,lant,lants,laps,las,lat,lats,naps,nas,nat,nats,pals,pans,pant,pants,pas,pats,plans,plast,plat,plats,pst,sal,salp,san,sant,sat,slant,slap,slat,spa,spalt,spat,splat,stap,tan,tans,tap,taps,tas","aalpsz|plazas,plaza,lap,pal,sap,spa,zap|aal,aals,aas,ala,alap,alaps,alas,alp,alps,als,asp,laps,las,paal,paals,palas,pals,palsa,pas,plaas,sal,salp,salpa,saz,slap,spaza,zaps,zas","cekopt|pocket,cope,kept,peck,poet,cot,opt,pet,pot,toe,top|cep,coke,cop,cote,eco,kep,ket,keto,kop,oke,ope,pec,pock,poke,pote,tec,toc,tock,tope,topek","inopst|points,point,into,post,spin,spot,stop,ion,its,nip,not,opt,pin,pit,pot,sip|ins,ions,ios,iso,nips,nis,nit,nits,nos,oint,oints,ois,ons,onst,ops,opsin,opts,pinot,pinots,pins,pint,pinto,pintos,pints,pion,pions,pis,piso,piston,piton,pitons,pits,poi,pois,pons,pont,ponts,pos,posit,postin,potin,pots,psi,psion,pst,sin,sit,snip,snit,snot,son,sop,sot,spinto,spit,tin,tins,tip,tips,tis,ton,tons,top,topi,topis,tops","eoprsw|powers,power,worse,pose,rope,rose,sore,wore,ore,owe,pro,row,sew,sow,woe|epos,eros,ers,oes,ope,opes,ops,ores,ors,ose,ower,owes,owre,owres,owse,per,pes,peso,pew,pews,pore,pores,pos,poser,pow,pows,pre,pros,prose,prow,prows,reo,reos,rep,repo,repos,reps,res,resow,rew,rews,roe,roes,ropes,rows,ser,serow,sop,sower,sowp,spew,spore,sprew,swop,swore,wero,weros,woes,wos","ceiprs|prices,crisp,price,spice,pier,rice,ripe,rise,ice,pie,rip,sip,sir|cep,ceps,cire,cires,cis,cries,crip,cripe,cripes,crips,cris,epic,epics,eric,erics,ers,icer,icers,ices,ire,ires,pec,pecs,per,perc,percs,peri,peris,pes,pic,pice,pics,piers,pies,pir,pirs,pis,pise,pre,precis,pries,prise,psi,rec,recs,rei,reis,rep,reps,res,rices,ripes,rips,risp,scrip,sec,sei,seir,sepic,ser,seric,sic,sice,sipe,sire,spec,speir,spicer,spie,spier,spire,sri","deiprs|prides,spider,pride,drip,pier,ride,ripe,rise,side,dip,pie,red,rid,rip,sip,sir|dei,dep,deps,desi,dips,dire,dis,dries,drips,eds,ers,ide,ides,ids,ire,ired,ires,ped,peds,per,peri,peris,pes,pied,piers,pies,pir,pirs,pis,pise,pre,pried,pries,prise,prised,psi,redip,redips,reds,rei,reis,rep,reps,res,resid,rides,rids,riped,ripes,rips,risp,sed,sei,seir,ser,sider,sipe,siped,sire,sired,sped,speir,spide,spie,spied,spier,spire,spired,spred,sri","eiprsz|prizes,prize,pier,ripe,rise,size,pie,rip,sip,sir,zip|ers,ire,ires,per,peri,peris,pes,piers,pies,pir,pirs,pis,pise,pize,pizes,pre,prez,pries,prise,psi,rei,reis,rep,reps,res,rez,ripes,rips,risp,riz,sei,seir,ser,sez,sipe,sire,sizer,speir,spie,spier,spire,sri,zep,zeps,zips","ilppsu|pupils,pupil,plus,pulp,slip,lip,pup,sip|lips,lis,lisp,pilus,pip,pips,pipul,pis,piu,plu,psi,pul,puli,pulis,pulps,puls,pups,pus,slipup,sui,sup,ups","eprssu|purses,press,purse,super,pure,sure,user,use|ers,ess,per,pes,pre,puer,pur,pures,purs,pus,puses,puss,rep,reps,res,rue,rues,ruse,ruses,seps,ser,sers,sprue,sprues,spue,spues,spur,spurs,sue,suer,suers,sues,sup,supe,supers,supes,sups,sus,ups,ure,ures,urp,urps,users,uses","ilqstu|quilts,quilt,list,quit,suit,its,lit,sit|lis,lits,litu,qis,quist,quits,silt,situ,slit,sluit,squit,sui,suq,til,tils,tis,tui,tuis,tulsi,utis,uts","abbirt|rabbit,bait,air,art,bar,bat,bib,bit,rat,rib,tab,tar|abb,abri,airt,ait,arb,arti,barb,brat,brit,ita,rabbi,rabi,rai,rait,ria,riba,rit,tabi,tai,tiar","adiors|radios,radio,raid,road,said,aid,air,oar,rid,rod,sad,sir,sod|adios,ado,ados,ads,aids,airs,ais,ard,ards,arid,aris,aroid,aroids,ars,dais,dari,daris,das,dis,disa,dor,dors,dorsa,dos,dosa,dosai,dso,ids,ios,iso,oars,oda,odas,ods,ois,ora,orad,ord,ords,ors,osar,rad,rads,rai,raids,rais,ras,ria,riad,rias,rids,roads,rods,sadi,sado,sai,sair,sar,sard,sari,sarod,sida,soar,soda,sora,sord,sorda,sori,sri","aeirss|raises,raise,rise,air,are,ear,era,sea,sir|aesir,airs,ais,ares,aris,arise,arises,ars,arses,arsis,ears,eas,eras,ers,ess,ire,ires,rai,rais,ras,rase,rases,rasse,rei,reis,res,ria,rias,rises,sae,sai,sair,sairs,sais,sar,sari,saris,sars,sear,sears,seas,sei,seir,seis,ser,sera,serai,serais,sers,sies,sire,sires,sirs,sis,sri,sris","adiprs|rapids,rapid,drip,paid,pair,raid,said,aid,air,dip,pad,rap,rid,rip,sad,sap|ads,aids,airs,ais,ard,ards,arid,aris,ars,asp,dais,dap,daps,dari,daris,das,dips,dis,disa,drap,draps,drips,ids,padi,padis,padri,pads,pairs,pais,par,pard,pardi,pards,paris,pars,pas,pia,pias,pir,pirs,pis,prad,prads,psi,rad,rads,rai,raids,rais,raps,ras,rasp,ria,riad,rias,rids,rips,risp,sadi,sai,sair,sapid,sar,sard,sari,sida,sip,sir,spa,spar,sparid,sprad,sri","aehrss|rashes,shares,ashes,share,hear,rash,are,ash,ear,era,has,her,sea,she|ahs,ares,ars,arses,ears,eas,ehs,eras,ers,ess,hae,haes,hare,hares,hass,hears,hers,hes,rah,rahs,ras,rase,rases,rasse,reh,rehs,res,resh,rhea,rheas,sae,sar,sars,sash,sear,sears,seas,ser,sera,sers,sesh,sha,shea,shear,shears,sheas,shes","enrrtu|return,rent,true,tune,turn,net,nut,run,rut,ten,urn|ern,err,nur,nurr,ren,rerun,ret,rue,ruer,rune,runt,tern,truer,tun,tuner,turner,turr,ure,ute","ehmrsy|rhymes,rhyme,her,hey,she,shy,yes|ehs,ems,emys,erm,ers,hem,hems,herm,herms,hers,hery,hes,heys,hye,hyes,meh,mes,mesh,meshy,reh,rehs,rem,rems,res,resh,rye,ryes,ser,sey,shyer,sye,yeh,yer","cehirs|riches,hire,rice,rich,rise,her,his,ice,she,sir|che,cher,chi,chis,cire,cires,cis,cries,cris,ech,ehs,eish,eric,erics,ers,heir,heirs,hers,hes,hic,hie,hies,hires,icer,icers,ices,ich,iches,ichs,ire,ires,ish,rec,recs,reh,rehs,rei,reis,res,resh,rices,riche,sec,sech,sei,seir,ser,seric,shier,shir,shire,shri,sic,sice,sich,sihr,sire,sri","deirrs|riders,rider,ride,rise,side,red,rid,sir|dei,derris,desi,dire,direr,dis,drier,driers,dries,eds,err,errs,ers,ide,ides,ids,ire,ired,ires,reds,rei,reird,reis,res,resid,rides,rids,riser,sed,sei,seir,ser,serr,sider,sire,sired,sri","degirs|ridges,ridge,grid,ride,rise,side,dig,red,rid,rig,sir|deg,degs,dei,desi,digs,dire,dirge,dirges,dis,dreg,dregs,dries,eds,egis,erg,ergs,ers,ged,geds,ger,gid,gids,gie,gied,gies,gird,girds,gis,gride,grides,grids,gris,grise,ide,ides,ids,ire,ired,ires,reds,reg,regs,rei,reis,res,resid,rides,rids,rigs,sed,seg,sei,seir,ser,sider,sig,sire,sired,sri","ghirst|rights,right,shirt,sight,sigh,stir,this,his,hit,its,rig,sir,sit|ghi,ghis,girsh,girt,girth,girths,girts,gis,gist,git,gits,gris,grist,grit,grith,griths,grits,hist,hits,ish,rigs,rit,rits,shir,shri,sig,sihr,sith,sri,strig,thig,thigs,thir,tig,tigs,tis,trig,trigs","aorsst|roasts,roast,sort,star,art,oar,oat,rat,rot,sat,tar|ars,arts,assort,assot,ats,oars,oast,oasts,oats,ora,ors,ort,orts,osar,ossa,ras,rato,ratos,rats,rost,rosts,rota,rotas,rots,sar,saros,sars,soar,soars,sora,soras,sorta,sorts,sos,sot,sots,stars,stoa,stoas,tao,taos,taro,taros,tars,tas,tass,tasso,tor,tora,toras,tors,tosa,tosas,toss,trass,tsar,tsars","binors|robins,robin,born,iron,bin,ion,nor,orb,rib,rob,sir,sob,son|bins,bio,bios,biro,biros,bis,bison,boi,bois,bon,bor,bors,bos,brin,brins,brio,brios,bris,bro,bros,inorb,inro,ins,ions,ios,irons,iso,nib,nibs,nis,nob,nobs,noir,noirs,nori,noris,nos,obi,obis,obs,ois,ons,orbs,ornis,ors,ribs,rin,rins,robs,roin,roins,rosin,sib,sin,snib,snob,sorb,sori,sorn,sri","boorst|robots,robot,boot,root,sort,orb,rob,rot,sob,too|boo,boor,boors,boos,boost,boots,bor,bors,bort,borts,bos,bot,bots,bro,broo,broos,bros,obo,obos,obs,oor,oos,oot,oots,orbs,ors,ort,orts,robs,roo,roos,roost,roots,rost,roto,rotos,rots,soot,sorb,sot,stob,stoor,tor,toro,toros,tors,torso","cekort|rocket,core,rock,cot,ore,rot,toe|cero,cert,coke,cor,cork,cote,eco,erk,kero,ket,keto,kor,kore,ocker,oke,orc,ort,rec,reck,recto,reo,ret,roc,roe,rok,roke,rote,tec,toc,tock,toker,tor,torc,tore,treck,trek,trock,troke","dnorsu|rounds,round,sound,sour,nod,nor,our,rod,run,sod,son,sun,urn|don,dons,dor,dors,dos,doun,dour,dso,dun,duns,duo,duos,durn,durns,duro,duros,nods,nodus,nos,nous,nur,nurd,nurds,nurs,nus,ods,ons,onus,ord,ords,ors,oud,ouds,ourn,ours,ous,rods,rud,ruds,rund,runds,runs,snod,sord,sorn,sou,sud,sudor,surd,udo,udon,udons,udos,uds,undo,undos,uns,urd,urds,urns,urson","eorstu|routes,outer,route,store,rest,rose,rust,sore,sort,sour,sure,tour,true,user,ore,our|eros,ers,erst,est,estro,euro,euros,oes,ores,ors,ort,orts,ose,ours,ous,oust,ouster,out,outers,outre,outs,reo,reos,res,resto,ret,rets,roe,roes,roset,rost,rot,rote,rotes,rots,roue,roues,rouse,roust,rout,routs,rue,rues,ruse,rut,ruts,ser,set,sot,sou,sout,souter,stour,stoure,sture,sue,suer,suet,sutor,tes,toe,toes,tor,tore,tores,tors,torse,torus,tose,tours,touse,touser,tres,trou,trouse,trues,ure,ures,use,ute,utes,uts","ehrssu|rushes,rush,sure,user,her,hue,she,use|ehs,erhu,ers,ess,hers,hes,huer,huers,hues,huss,reh,rehs,res,resh,rhesus,rhus,rhuses,rue,rues,ruse,ruses,ser,sers,sesh,shes,sue,suer,suers,sues,sus,ure,ures,users,uses,usher,ushers","addels|saddle,deal,lead,sale,seal,sled,add,dad,lad,led,sad,sea|addle,addles,adds,ads,ale,ales,als,dads,dae,daes,dal,dale,dales,dals,das,deads,deals,dedal,del,dels,eas,eds,eld,elds,els,lade,laded,lades,lads,las,lase,lased,lea,leads,leas,les,sade,sae,sal,sed,sel,seld,slade,slae","ailors|sailor,solar,also,rail,sail,soil,air,oar,oil,sir|ail,ails,airs,ais,als,aril,arils,aris,ars,ios,iso,lair,lairs,lar,lari,laris,lars,las,liar,liars,lias,lira,liras,lis,loir,loirs,lor,loris,los,oars,oils,ois,ora,oral,orals,ors,osar,rai,rails,rais,ras,ria,rial,rials,rias,roil,roils,sai,sair,sal,sar,sari,sial,silo,soar,sol,sola,soli,sora,sori,sri","acelss|scales,class,scale,case,lace,less,sale,seal,ace,sea|aces,aesc,ale,alec,alecs,ales,als,cal,cals,cases,cel,cels,cess,claes,eas,els,ess,lac,laces,lacs,las,lase,lases,lass,lea,leas,les,sac,sacs,sae,sal,sales,sals,salse,seals,seas,sec,secs,sel,sels,slae,slaes","acerss|scares,scare,acre,care,case,race,ace,arc,are,car,ear,era,sea|acer,acers,aces,acres,aesc,arcs,ares,ars,arses,cares,caress,cars,carse,carses,cases,cess,crases,crass,cress,ears,eas,eras,ers,escar,escars,ess,races,ras,rase,rases,rasse,rec,recs,res,sac,sacre,sacs,sae,sar,sars,scar,scars,sear,sears,seas,sec,secs,ser,sera,serac,seracs,sers","censst|scents,scent,nest,sent,net,set,ten|cens,cent,cents,cess,ens,ess,est,ests,ness,nests,nets,sec,secs,sect,sects,sen,sens,sents,sets,sten,stens,tec,tecs,tens,tes","adhosw|shadow,dash,show,wash,ash,had,has,how,sad,saw,sod,sow,was,who|ado,ados,ads,ahs,dah,dahs,das,daw,daws,dhow,dhows,doh,dohs,dos,dosa,dosh,dosha,dow,dows,dso,hads,hao,haw,haws,hoa,hoas,hod,hods,hos,hows,oda,odah,odahs,odas,ods,ohs,sado,sha,shad,shaw,sho,shod,shwa,soda,soh,swad,wad,wads,wah,wha,whoa,woad,woads,wos","aehkss|shakes,ashes,shake,sake,ash,ask,has,sea,she|ahs,ake,akes,asks,eas,ehs,ess,hae,haes,hake,hakes,hask,hasks,hass,hes,kae,kaes,kas,kea,keas,kesh,sae,sakes,sash,seas,sesh,sha,shea,sheas,shes,ska,skas","aehpss|shapes,ashes,shape,heap,pass,ape,ash,has,pea,sap,sea,she,spa|ahs,apes,apse,apses,asp,asps,eas,ehs,epha,ephas,ess,hae,haes,hap,haps,hasp,hasps,hass,heaps,hep,heps,hes,hesp,hesps,pah,pahs,pas,pase,pases,pash,pashes,passe,peas,peh,pehs,pes,phase,phases,sae,saps,sash,seas,seps,sesh,sha,shaps,shea,sheas,shes,spae,spaes,spas","ahprss|sharps,sharp,harp,pass,rash,ash,has,rap,sap,spa|ahs,ars,asp,asps,hap,haps,harps,hasp,hasps,hass,pah,pahs,par,pars,pas,pash,rah,rahs,raps,ras,rasp,rasps,saps,sar,sars,sash,sha,shaps,spar,spars,spas","hirsst|shirts,shirt,stir,this,his,hit,its,sir,sit|hiss,hist,hists,hits,ish,rit,rits,shir,shirs,shist,shri,shris,sihr,sirs,sis,sist,sith,sits,sri,sris,stirs,thir,tis","horsst|shorts,short,shots,host,sort,hot,rot|hors,horst,horsts,hos,hoss,hosts,hots,ohs,ors,ort,orts,rho,rhos,rost,rosts,rots,sho,soh,sohs,sorts,sos,sot,soth,soths,sots,tho,thro,tor,tors,tosh,toss","hosstu|shouts,shots,shout,south,host,shut,hot,hut,out|hos,hoss,hosts,hots,hout,houts,huso,husos,huss,huts,ohs,ous,oust,ousts,outs,sho,shuts,soh,sohs,sos,sot,soth,soths,sots,sou,sous,sout,souths,souts,stoush,sus,tho,thou,thous,thus,tosh,toss,tush,uts","ghisst|sights,sight,sigh,this,his,hit,its,sit|ghi,ghis,gis,gist,gists,git,gits,hiss,hist,hists,hits,ish,shist,sig,sighs,sigs,sis,sist,sith,sits,thig,thigs,tig,tigs,tis","eilmps|simple,smile,lime,pile,slim,slip,elm,lie,lip,pie,sip|elms,els,ems,imp,impel,impels,imps,isle,ism,lei,leis,lep,leps,les,lies,limes,limp,limps,lipe,lips,lis,lisp,mel,mels,mes,mil,mile,miles,mils,mips,mis,mise,pel,pels,pes,pies,piles,pis,pise,plie,plies,plim,plims,psi,sei,seil,sel,semi,sile,sim,simp,sipe,slime,slipe,speil,spie,spiel,spile,spim","eirsst|sister,rest,rise,site,stir,tire,its,set,sir,sit,tie|ers,erst,ess,est,ests,ire,ires,rei,reis,reist,res,resist,resit,resits,rests,ret,rets,rises,rit,rite,rites,rits,sei,seir,seis,ser,sers,sets,sies,sire,sires,sirs,sis,sist,sites,sits,sri,sris,stie,sties,stirs,tes,tier,tiers,ties,tires,tis,tres,tress,trie,tries","aeksst|skates,skate,east,sake,seat,take,task,ask,ate,eat,sat,sea,set,tea|ake,akes,asks,asset,ates,ats,eas,easts,eats,ess,est,ests,eta,etas,kae,kaes,kas,kat,kats,kea,keas,kest,kests,ket,keta,ketas,kets,sae,sakes,sate,sates,seas,seats,sekt,sekts,seta,sets,ska,skas,skat,skats,sket,skets,stake,stakes,steak,steaks,tae,taes,tak,takes,taks,tas,tase,tases,tasks,tass,tasse,teak,teaks,teas,tes,tsk,tsks","ikrsst|skirts,skirt,kiss,risk,stir,its,kit,sir,sit,ski|irk,irks,kir,kirs,kis,kist,kists,kits,kris,risks,rit,rits,sik,sirs,sis,sist,sits,skis,skit,skits,sri,sris,stirk,stirks,stirs,tik,tis,tsk,tsks","deilss|slides,slide,less,side,sled,slid,led,lid,lie|dei,deil,deils,del,deli,delis,dels,desi,desis,diel,dis,diss,eds,eild,eilds,eld,elds,els,ess,ide,ides,idle,idles,ids,isle,isled,isles,lei,leis,les,lids,lied,lies,lis,sed,sei,seil,seils,seis,sel,seld,sels,sides,sidle,sidles,sies,sild,silds,sile,siles,sis,sleds","elopss|slopes,slope,less,lose,loss,pole,pose,sole|elops,els,epos,ess,lep,leps,les,loess,lop,lope,lopes,lops,los,loses,oes,ole,oles,olpe,olpes,ope,opes,ops,ose,oses,pel,pels,pes,peso,pesos,pol,poles,pols,pos,poses,poss,posse,sel,sels,seps,sloe,sloes,slop,slops,sol,soles,sols,sop,sops,sos,speos","eilmss|smiles,smile,less,lime,mess,miss,slim,elm,lie|elms,els,ems,ess,isle,isles,ism,isms,lei,leis,les,lies,limes,lis,mel,mels,mes,mil,mile,miles,mils,mis,mise,mises,missel,sei,seil,seils,seis,seism,sel,sels,semi,semis,sies,sile,siles,sim,sims,sis,slime,slimes,slims","aeknss|snakes,sneaks,snake,sneak,sake,sank,ask,sea|ake,akes,ane,anes,ans,asks,ean,eans,eas,ens,ess,kae,kaes,kan,kane,kanes,kans,kas,kea,keas,ken,kens,nae,naes,nas,nek,neks,ness,sae,sakes,san,sane,sanes,sans,sean,seans,seas,sen,sena,senas,sens,sensa,ska,skas,skean,skeans,sken,skens","diloss|solids,solid,loss,slid,soil,sold,lid,oil,old,sod|diol,diols,dis,diss,dol,dols,dos,doss,dossil,dso,dsos,idol,idols,ids,ios,iso,isos,lido,lidos,lids,lis,lod,lods,loid,loids,los,ods,oils,ois,olds,olid,sild,silds,silo,silos,sis,sloid,sloids,sods,soils,sol,soldi,solds,soli,sols,sos","elossv|solves,solve,less,lose,loss,love,sole|els,ess,evo,evos,les,lev,levo,levs,loess,los,loses,loves,oes,ole,oles,ose,oses,ovel,ovels,sel,sels,sev,sevs,sloe,sloes,sol,soles,sols,sos,sov,sovs,voe,voes,vol,vole,voles,vols","acepss|spaces,space,cape,case,pace,pass,ace,ape,cap,pea,sap,sea,spa|aces,aesc,apes,apse,apses,asp,asps,capes,caps,cases,cep,ceps,cess,eas,ess,pac,paces,pacs,pas,pase,pases,passe,peas,pec,pecs,pes,sac,sacs,sae,saps,scape,scapes,seas,sec,secs,seps,spae,spaes,spas,spec,specs","aeprss|spares,press,spare,pass,pear,ape,are,ear,era,pea,rap,sap,sea,spa|aper,apers,apes,apres,apse,apses,ares,ars,arses,asp,asper,aspers,asps,ears,eas,eras,ers,ess,par,pare,pares,pars,parse,parses,pas,pase,pases,passe,passer,pears,peas,per,pes,prase,prases,pre,presa,raps,ras,rase,rases,rasp,rasps,rasse,reap,reaps,rep,repass,reps,res,sae,saps,sar,sars,sear,sears,seas,seps,ser,sera,sers,spae,spaer,spaes,spar,spars,sparse,spas,spear,spears","akprss|sparks,spark,park,pass,ask,rap,sap,spa|ark,arks,ars,asks,asp,asps,kas,ksar,ksars,pak,paks,par,parks,pars,pas,raps,ras,rasp,rasps,saps,sar,sark,sarks,sars,ska,skas,spar,spars,spas","aekpss|speaks,speak,pass,peak,sake,ape,ask,pea,sap,sea,spa|ake,akes,apes,apse,apses,asks,asp,asps,eas,ess,kae,kaes,kas,kea,keas,kep,keps,pak,paks,pas,pase,pases,passe,peaks,peas,pes,sae,sakes,saps,seas,seps,ska,skas,skep,skeps,spae,spaes,spake,spas,spek,speks","oprsst|sports,sport,port,post,sort,spot,stop,opt,pot,pro,rot,top|ops,opts,ors,ort,orts,ports,pos,poss,posts,pots,pros,pross,prost,psst,pst,rost,rosts,rots,sop,sops,sorts,sos,sot,sots,spots,stops,strop,strops,tops,tor,tors,toss,trop","aprssy|sprays,spray,pass,pray,pay,pry,rap,ray,sap,say,spa,spy,yap|ars,arsy,ary,asp,asps,ays,par,pars,pas,pays,prays,prys,pya,pyas,raps,ras,rasp,rasps,raspy,rays,rya,ryas,saps,sar,sars,says,spar,spars,spas,spay,spays,spry,yaps,yar,yas","ginprs|spring,grin,grip,ring,sign,sing,spin,nip,pig,pin,rig,rip,sip,sir|gins,gip,gips,girn,girns,gis,grins,grips,gris,ing,ings,ins,nips,nis,pigs,ping,pings,pins,pir,pirn,pirns,pirs,pis,prig,prigs,psi,rigs,rin,rings,rins,rips,risp,sig,sin,snig,snip,sprig,sri","aeqrsu|square,sure,user,are,ear,era,sea,use|ares,ars,aue,aures,ears,eas,eau,eaus,eras,ers,qua,quare,ras,rase,res,rue,rues,rusa,ruse,sae,sar,sau,sear,ser,sera,sue,suer,suq,sura,urase,ure,urea,ureas,ures,ursa,ursae","acksst|stacks,stack,cast,task,act,ask,cat,sat|acts,asks,ats,cask,casks,casts,cats,kas,kat,kats,sac,sack,sacks,sacs,scat,scats,ska,skas,skat,skats,tack,tacks,tak,taks,tas,tasks,tass,tsk,tsks","aegsst|stages,gases,stage,east,gate,sage,seat,age,ate,eat,gas,get,sag,sat,sea,set|ages,ags,asset,ates,ats,eas,easts,eats,ess,est,ests,eta,etas,gae,gaes,gast,gasts,gat,gates,gats,geat,geats,gest,gests,geta,getas,gets,sae,sages,sagest,sags,sate,sates,seas,seats,seg,segs,seta,sets,stag,stags,tae,taes,tag,tags,tas,tase,tases,tass,tasse,tea,teas,teg,tegs,tes","airsst|stairs,stair,star,stir,air,art,its,rat,sat,sir,sit,tar|airs,airt,airts,ais,ait,aits,aris,ars,arsis,arti,artis,arts,astir,ats,ita,itas,rai,rais,rait,raits,ras,rats,ria,rias,rit,rits,sai,sair,sairs,sais,sar,sari,saris,sars,sati,satis,sirs,sis,sist,sistra,sitar,sitars,sits,sri,sris,stars,stirs,stria,tai,tais,tars,tarsi,tas,tass,tiar,tiars,tis,trass,tsar,tsars","ampsst|stamps,stamp,mast,pass,past,apt,map,mat,pat,sap,sat,spa,tap|amp,amps,apts,asp,asps,ats,maps,mas,mass,masts,mats,pam,pams,pas,pasts,pats,psst,pst,sam,samp,samps,sams,saps,sma,spam,spams,spas,spasm,spat,spats,stap,staps,tam,tamp,tamps,tams,taps,tas,tass","adnsst|stands,stand,sand,and,ant,sad,sat,tan|ads,ands,ans,ants,ats,dan,dans,dant,dants,das,dna,nas,nat,nats,sads,san,sands,sans,sant,sants,tad,tads,tans,tas,tass","aemsst|steams,steam,east,mast,mate,meat,mess,same,seam,seat,stem,tame,team,ate,eat,mat|ame,asset,ates,ats,eas,easts,eats,ems,ess,est,ests,eta,etas,mae,maes,mas,mase,mases,mass,masse,masts,mates,mats,meats,mes,mesa,mesas,met,meta,mets,sae,sam,sames,sams,sat,sate,satem,sates,sea,seams,seas,seats,set,seta,sets,sma,stems,tae,taes,tam,tames,tams,tas,tase,tases,tass,tasse,tea,teams,teas,tems,tes","ciksst|sticks,stick,kiss,sick,tick,its,kit,sit,ski|cis,cist,cists,cit,cits,ick,icks,kis,kist,kists,kits,sic,sicks,sics,sik,sis,sist,sits,skis,skit,skits,tic,ticks,tics,tik,tis,tsk,tsks","ginsst|stings,sting,sign,sing,its,sit,tin|gins,gis,gist,gists,git,gits,ing,ings,ins,nis,nit,nits,sig,signs,sigs,sin,sings,sins,sis,sist,sits,snig,snigs,snit,snits,tig,tigs,ting,tings,tins,tis","enosst|stones,stone,nest,nose,note,sent,tone,net,not,one,set,son,ten,toe,ton|ens,eon,eons,ess,est,ests,ness,nests,nets,noes,nos,noses,notes,oes,ones,ons,onset,onsets,onst,ose,oses,sen,sens,sents,seston,seton,setons,sets,snot,snots,sone,sones,sons,sos,sot,sots,sten,steno,stenos,stens,tens,tes,toes,tones,tons,tose,toses,toss","eorsst|stores,store,rest,rose,sore,sort,ore,rot,set,toe|eros,ers,erst,ess,est,estro,ests,oes,ores,ors,ort,orts,ose,oses,reo,reos,res,resto,rests,ret,rets,roe,roes,roses,roset,rosets,rost,rosts,rote,rotes,rots,ser,sers,sets,sores,sorest,sortes,sorts,sos,sot,sots,tes,toes,tor,tore,tores,tors,torse,torses,tose,toses,toss,tres,tress,tsores","eosstv|stoves,stove,vest,vote,set,toe,vet|ess,est,ests,evo,evos,oes,ose,oses,sets,sev,sevs,sos,sot,sots,sov,sovs,tes,toes,tose,toses,toss,vests,veto,vets,voe,voes,votes","arsstw|straws,straw,star,art,rat,raw,sat,saw,tar,war,was|ars,arts,ats,ras,rats,raws,sar,sars,saws,stars,staw,staws,swart,swat,swats,tars,tas,tass,taw,taws,trass,tsar,tsars,twa,twas,wars,warst,wart,warts,wast,wasts,wat,wats","ginrst|string,sting,grin,ring,sign,sing,stir,its,rig,sir,sit,tin|gins,girn,girns,girt,girts,gis,gist,git,gits,grins,gris,grist,grit,grits,ing,ings,ins,nis,nit,nits,rigs,rin,rings,rins,rit,rits,sig,sin,snig,snirt,snit,sri,strig,tig,tigs,ting,tings,tins,tis,trig,trigs,trin,trins","iprsst|strips,strip,stir,trip,its,pit,rip,sip,sir,sit,tip|pir,pirs,pis,pits,priss,psi,psis,psst,pst,rips,ript,risp,risps,rit,rits,sips,sirs,sis,sist,sits,spirt,spirts,spit,spits,sprit,sprits,sri,sris,stirp,stirps,stirs,tips,tis,trips","agrssu|sugars,grass,sugar,gas,rag,rug,sag|ags,argus,ars,gar,gars,gau,gaur,gaurs,gaus,gauss,guar,guars,gur,gurs,gus,rags,ragu,ras,ruga,rugs,rusa,rusas,sags,sar,sars,sarus,sau,sug,sugs,sura,suras,sus,ugs,ursa","ensstu|sunset,nest,sent,tune,net,nut,set,sun,ten,use|ens,ess,est,ests,ness,nests,nets,nus,nuts,sen,sens,sents,sets,sten,stens,stun,stuns,sue,suent,sues,suet,suets,suns,sus,tens,tes,tun,tunes,tuns,uns,unset,unsets,uses,ute,utes,uts","epprsu|supper,purse,super,pure,sure,user,pup,use|ers,pep,peps,per,perp,perps,pes,pre,prep,preps,puer,pups,pur,pures,purs,pus,rep,repp,repps,reps,res,rue,rues,ruse,ser,sprue,spue,spur,sue,suer,sup,supe,upper,uppers,ups,ure,ures,urp,urps","ampssw|swamps,swamp,pass,swap,map,paw,sap,saw,spa,was|amp,amps,asp,asps,maps,mas,mass,maw,maws,pam,pams,pas,paws,sam,samp,samps,sams,saps,saws,sma,spam,spams,spas,spasm,spaw,spaws,swam,swaps,wap,waps,wasm,wasms,wasp,wasps","ginssw|swings,swing,sign,sing,wing,wig,win|gins,gis,ing,ings,ins,nis,sig,signs,sigs,sin,sings,sins,sis,snig,snigs,swig,swigs,wigs,wings,wins,wis,wiss","chistw|switch,witch,this,wish,with,his,hit,its,sit,wit|chi,chis,chit,chits,cis,cist,cit,cits,hic,hist,hits,ich,ichs,ish,itch,sic,sich,sicht,sith,stich,swith,tic,tich,tics,tis,whist,whit,whits,wich,wis,wist,wits","abelst|tables,beast,blast,least,table,able,base,beat,belt,best,east,last,late,sale,salt,seal|abet,abets,ables,ablest,ablet,abs,alb,albe,albs,ale,ales,als,alt,alts,ate,ates,ats,bael,baels,bal,bale,bales,bals,bas,bast,baste,bastle,bat,bate,bates,bats,beal,beals,beats,bel,bels,belts,bes,bet,beta,betas,bets,blae,blaes,blase,blat,blate,blats,bleat,bleats,blest,blet,blets,eas,eat,eats,els,elt,elts,esbat,est,eta,etas,lab,labs,las,lase,lat,lats,lea,leas,leat,leats,les,lest,let,lets,sab,sabe,sable,sae,sal,salet,sat,sate,sea,seat,sel,set,seta,setal,slab,slae,slat,slate,sleb,stable,stale,steal,stela,tab,tabes,tabs,tae,tael,taels,taes,tale,tales,tas,tase,tea,teal,teals,teas,tel,tela,tels,tes,tesla","abeltt|tablet,table,able,beat,belt,late,tale,ate,bat,bet,eat,lab,let,tab,tea|abet,ablet,alb,albe,ale,alt,att,bael,bal,bale,bate,batlet,batt,battel,battle,beal,bel,beta,betta,blae,blat,blate,bleat,blet,elt,eta,etat,lat,latte,lea,leat,tae,tael,tat,tate,teal,teat,tel,tela,telt,tet","aeoptt|teapot,poet,tape,ape,apt,ate,eat,oat,opt,pat,pea,pet,pot,tap,tea,toe|apo,aptote,atop,att,eta,etat,opa,ope,pate,patte,peat,petto,poa,pote,pott,tae,tao,tapet,tat,tate,teat,tepa,tet,toea,top,tope,tot,tote","ahknst|thanks,thank,sank,tank,task,than,ant,ash,ask,has,hat,sat,tan|ahs,ankh,ankhs,ans,ants,ats,han,hank,hanks,hant,hants,hask,hast,hats,kan,kans,kant,kants,kas,kat,kats,khan,khans,khat,khats,nah,nas,nat,nats,nth,san,sant,sha,shan,shank,shat,ska,skat,snath,stank,tak,taks,tanh,tanhs,tanks,tans,tas,tash,tsk","ehirst|theirs,shirt,their,hire,rest,rise,site,stir,this,tire,her,his,hit,its,set,she|ehs,eish,ers,erst,est,eth,eths,heir,heirs,heist,hers,hes,hest,het,hets,hie,hies,hires,hist,hits,ire,ires,ish,ither,reh,rehs,rei,reis,reist,res,resh,resit,ret,rets,rit,rite,rites,rits,sei,seir,ser,shet,shier,shir,shire,shri,sihr,sir,sire,sit,sith,sithe,sri,stie,tehr,tehrs,tes,the,thir,tie,tier,tiers,ties,tires,tis,tres,trie,tries","hiknst|thinks,think,hint,knit,sink,skin,thin,this,his,hit,ink,its,kin,kit,sit,ski|hin,hins,hints,hisn,hist,hits,inks,ins,ish,khi,khis,kins,kis,kish,kist,kith,kiths,kits,knish,knits,nis,nish,nit,nits,nth,shin,shtik,sik,sin,sinh,sith,skint,skit,snit,stink,thins,tik,tin,tink,tinks,tins,tis,tsk","dhirst|thirds,shirt,third,dirt,dish,stir,this,hid,his,hit,its,rid,sir,sit|dirts,dis,dit,dits,hist,hits,ids,ish,rids,rit,rits,shir,shri,sidh,sihr,sith,sri,thir,thrid,tid,tids,tis","eehrst|threes,sheet,there,these,three,here,rest,tree,her,see,set,she,the|ehs,ere,eres,ers,erst,ese,est,ester,eth,ethe,ether,ethers,eths,heres,hers,herse,hes,hest,het,hete,hets,ree,rees,reest,reh,rehs,res,reset,resh,ret,rete,retes,rets,seer,ser,sere,sheer,shere,shet,stee,steer,stere,tee,teer,teers,tees,tehr,tehrs,teres,terse,tes,thee,theres,trees,tres","horstw|throws,worths,short,throw,worst,worth,host,show,sort,hot,how,rot,row,sow,tow,two|hors,horst,hos,hots,hows,ohs,ors,ort,orts,owt,owts,rho,rhos,rost,rots,rows,rowt,rowth,rowths,rowts,sho,shrow,soh,sot,soth,sowth,stow,strow,swot,tho,thro,tor,tors,tosh,tows,trow,trows,twos,who,whort,whorts,whot,wort,worts,wos,wost,wot,wots,wroth","bhmstu|thumbs,thumb,bush,must,shut,bus,but,hub,hum,hut,sub,sum,tub|bhut,bhuts,bum,bums,bust,buts,hubs,hums,huts,mus,mush,musth,mut,muts,shtum,stub,stum,thus,tubs,tum,tums,tush,ums,uts","egirst|tigers,tiger,rest,rise,site,stir,tire,get,its,rig,set,sir,sit,tie|egis,erg,ergs,ers,erst,est,geist,geit,geits,ger,gert,gest,gets,gie,gies,girt,girts,gis,gist,git,gite,gites,gits,gris,grise,grist,grit,grits,ire,ires,reg,regs,rei,reis,reist,res,resit,ret,rets,rigs,rit,rite,rites,rits,seg,sei,seir,ser,sig,sire,sri,stie,strig,teg,tegs,tes,tier,tiers,ties,tig,tige,tiges,tigs,tires,tis,tres,trie,tries,trig,trigs","ghistt|tights,sight,tight,sigh,this,his,hit,its,sit|ghi,ghis,gis,gist,git,gits,hist,hits,ish,sig,sith,thig,thigs,tig,tigs,tis","eilstt|titles,title,list,site,test,tile,its,let,lie,lit,set,sit,tie|els,elt,elts,est,isle,islet,istle,lei,leis,les,lest,lets,lies,lis,lite,lites,litest,lits,sei,seil,sel,sett,sile,silt,slit,stet,stie,stile,stilet,stilt,teil,teils,tel,tels,telt,tes,tet,tets,ties,til,tiles,tils,tilt,tilts,tis,tite","eknost|tokens,stone,token,knot,nest,nose,note,sent,tone,net,not,one,set,son,ten,toe|ens,eon,eons,est,ken,keno,kenos,kens,kent,kents,kest,ket,keto,kets,knots,kon,kons,kos,kose,nek,neks,nets,noes,nos,notes,oes,oke,okes,ones,ons,onset,onst,ose,sekt,sen,seton,sken,skeo,sket,snoek,snot,soke,soken,sone,sot,sten,steno,stoke,stonk,tens,tes,toes,ton,tones,tonk,tonks,tons,tose,tsk","ciopst|topics,topic,cost,post,spot,stop,cot,its,opt,pit,pot,sip,sit,tip,top|cis,cist,cit,cito,cits,coit,coits,cop,cops,cos,cots,ios,iso,ois,ops,optic,optics,opts,otic,pic,picot,picots,pics,pis,pisco,piso,pits,poi,pois,pos,posit,pots,psi,pst,scop,scot,sic,soc,sop,sot,spit,stoic,tic,tics,tips,tis,toc,tocs,topi,topis,tops","alostt|totals,toast,total,also,last,lost,salt,slot,lot,oat,sat,tot|als,alt,alto,altos,alts,ats,att,las,lat,lats,los,lota,lotas,lots,lotsa,lotta,oast,oats,sal,slat,sol,sola,sot,stat,stoa,stoat,stot,tao,taos,tas,tat,tats,tola,tolas,tolt,tolts,tosa,tost,tots","adortw|toward,dart,draw,road,toad,word,art,dot,oar,oat,rat,raw,rod,rot,row,tar|ado,ard,arow,dato,daw,dawt,doat,dor,dort,dow,dowar,dowt,drat,drow,oda,ora,orad,ord,ort,owt,rad,rato,rota,rowt,tad,tao,tardo,taro,taw,tod,tor,tora,tow,trad,troad,trod,trow,twa,two,wad,wadt,war,ward,wart,wat,woad,wort,wot","elostw|towels,towel,lose,lost,slot,slow,sole,stew,west,let,lot,low,owe,owl,set,sew|els,elt,elts,est,ewt,ewts,les,lest,lets,lew,los,lote,lotes,lots,lowe,lowes,lowest,lows,lowse,lowt,lowts,oes,ole,oles,ose,owes,owlet,owlets,owls,owse,owt,owts,sel,slew,sloe,sol,sot,sow,sowl,sowle,stole,stow,swelt,swot,tel,telos,tels,tes,tew,tews,toe,toes,tole,toles,tose,tow,tows,towse,two,twos,wels,welt,welts,wet,wets,woe,woes,wos,wost,wot,wots","eorstw|towers,store,tower,worse,worst,wrote,rest,rose,sore,sort,stew,west,wore,ore,owe,rot|eros,ers,erst,est,estro,ewt,ewts,oes,ores,ors,ort,orts,ose,ower,owes,owre,owres,owse,owt,owts,reo,reos,res,resow,resto,ret,rets,rew,rews,roe,roes,roset,rost,rote,rotes,rots,row,rows,rowt,rowts,ser,serow,set,sew,sot,sow,sower,stow,strew,strow,swore,swot,tes,tew,tews,toe,toes,tor,tore,tores,tors,torse,tose,tow,tows,towse,tres,trew,trews,trow,trows,two,twoer,twos,wero,weros,wert,wet,wets,woe,woes,worset,wort,worts,wos,wost,wot,wots,wrest","ackrst|tracks,stack,track,cart,cast,rack,star,task,act,arc,art,ask,car,cat,rat,sat|acts,arcs,ark,arks,ars,arts,ats,cark,carks,cars,carts,cask,cats,karst,kart,karts,kas,kat,kats,ksar,racks,ras,rats,sac,sack,sar,sark,scar,scart,scat,scrat,ska,skart,skat,stark,tack,tacks,tak,taks,tar,tars,tas,tsar,tsk","aderst|trades,trade,dare,dart,date,dear,east,rate,read,rest,seat,star,tear,are,art,ate|ads,ard,ards,ared,ares,aret,arets,ars,arsed,arts,aster,ates,ats,dae,daes,dares,darts,das,dater,daters,dates,dears,derat,derats,drat,drats,drest,ear,eard,eards,ears,earst,eas,eat,eats,eds,era,eras,ers,erst,est,eta,etas,rad,rade,rads,ras,rase,rased,rat,rated,rates,rats,reads,reast,red,reds,res,resat,ret,rets,sad,sade,sae,sar,sard,sat,sate,sated,sea,sear,sed,ser,sera,set,seta,stade,stare,stared,stead,sted,strae,tad,tads,tae,taed,taes,tar,tare,tared,tares,tars,tas,tase,tased,taser,tea,tead,teads,tears,teas,ted,teds,teras,tes,trad,trads,tread,treads,tres,tsade,tsar","ailrst|trails,stair,trail,last,list,rail,sail,salt,star,stir,tail,air,art,its,lit,rat|ail,ails,airs,airt,airts,ais,ait,aits,alist,alit,als,alt,alts,aril,arils,aris,ars,arti,artis,arts,astir,ats,ita,itas,lair,lairs,lar,lari,laris,lars,las,lat,lati,lats,liar,liars,liart,lias,lira,liras,lis,litas,lits,rai,rails,rais,rait,raits,ras,rats,ria,rial,rials,rias,rit,rits,sai,sair,sal,sar,sari,sat,sati,sial,silt,sir,sit,sitar,slat,slit,sri,stria,tai,tails,tais,tali,tar,tars,tarsi,tas,tiar,tiars,til,tils,tirl,tirls,tis,trial,trials,tsar","ainrst|trains,stair,train,rain,star,stir,air,ant,art,its,ran,rat,sat,sir,sit,tan|ain,ains,airn,airns,airs,airt,airts,ais,ait,aits,ani,anis,ans,anti,antis,ants,aris,ars,arti,artis,arts,astir,ats,ins,instar,ita,itas,naris,nas,nat,natis,nats,nis,nit,nits,rai,rains,rais,rait,raits,rani,ranis,rant,rants,ras,rats,ria,riant,rias,rin,rins,rit,rits,rna,sai,sain,saint,sair,san,sant,santir,sar,sari,sarin,sati,satin,sin,sitar,snar,snirt,snit,sri,stain,starn,strain,stria,tai,tain,tains,tais,tans,tar,tarn,tarns,tars,tarsi,tas,tian,tians,tiar,tiars,tin,tina,tins,tis,trans,trin,trins,tsar","aelrtv|travel,alert,later,late,rate,real,tale,tear,are,art,ate,ear,eat,era,let,rat|ale,alt,alter,aret,arle,artel,ave,avel,aver,avert,earl,elt,eta,laer,lar,lare,lat,lav,lave,laver,lea,lear,leat,lev,leva,rale,ratel,rav,rave,ravel,ret,rev,tae,tael,taler,tar,tare,tav,tea,teal,tel,tela,trave,vae,vale,valet,var,vare,varlet,vat,veal,vela,velar,vera,vert,vet","aerstt|treats,start,state,taste,treat,east,rate,rest,seat,star,tear,test,are,art,ate,ear|ares,aret,arets,ars,arts,aster,ates,ats,att,ears,earst,eas,eat,eats,era,eras,ers,erst,est,eta,etas,etat,etats,ras,rase,rat,rates,rats,reast,res,resat,ret,rets,sae,sar,sat,sate,sea,sear,ser,sera,set,seta,sett,stare,stat,stater,stet,strae,tae,taes,tar,tare,tares,tars,tart,tarts,tas,tase,taser,taster,tat,tate,tater,taters,tates,tats,tea,tears,teas,teat,teats,teras,tes,testa,tet,tetra,tetras,tets,trat,trats,tres,trest,tret,trets,tsar","cikrst|tricks,skirt,stick,trick,risk,sick,stir,tick,its,kit,sir,sit,ski|cis,cist,cit,cits,cris,crit,crits,ick,icks,irk,irks,kir,kirs,kis,kist,kits,kris,rick,ricks,rit,rits,sic,sik,skit,sri,stirk,strick,tic,ticks,tics,tik,tis,tsk","ckrstu|trucks,crust,stuck,truck,rust,tuck,cut,rut|cru,crus,cur,curs,curst,curt,cusk,cuts,ruc,ruck,rucks,rucs,rusk,ruts,scur,scut,struck,suck,suk,tsk,tucks,turk,turks,tusk,uts","knrstu|trunks,trunk,rust,sunk,turn,nut,run,rut,sun,urn|knur,knurs,knut,knuts,nur,nurs,nus,nuts,runs,runt,runts,rusk,ruts,stun,stunk,suk,tsk,tun,tuns,turk,turks,turns,tusk,uns,urns,uts","hrsttu|truths,trust,truth,hurt,rush,rust,shut,hut,rut|hurst,hurts,huts,rhus,ruth,ruths,ruts,strut,sturt,thru,thrust,thus,tush,tut,tuts,uts","ilpstu|tulips,tulip,list,plus,slip,suit,its,lip,lit,pit,put,sip,sit,tip|lips,lis,lisp,lits,litu,pilus,pis,pits,piu,plu,psi,pst,ptui,pul,puli,pulis,puls,pus,puts,silt,situ,situp,slipt,slit,sluit,spilt,spit,split,sui,sup,til,tils,tips,tis,tui,tuis,tulsi,tup,tups,uplit,ups,utis,uts","celnsu|uncles,uncle,clue,lens,cue,sun,use|cel,cels,cens,clues,cues,ecu,ecus,els,ens,les,leu,luce,luces,lues,lun,lune,lunes,luns,nus,scul,sec,sel,sen,slue,sue,ule,ules,unce,unces,uns","epsstu|upsets,upset,pest,step,pet,put,set,use|ess,est,ests,pes,pests,pets,psst,pst,pus,puses,puss,puts,seps,sept,septs,sets,setup,setups,spet,spets,spue,spues,steps,stupe,stupes,sue,sues,suet,suets,sup,supe,supes,sups,sus,tes,tup,tups,ups,uses,ute,utes,uts","aegnsv|vegans,vegan,gave,sage,sang,save,vase,age,gas,nag,sag,sea,van|agen,ages,ags,ane,anes,ans,ave,avens,aves,ean,eans,eas,eng,engs,ens,gae,gaen,gaes,gan,gane,ganev,ganevs,gans,gean,geans,gen,gena,genas,gens,nae,naes,nags,nas,nav,nave,naves,navs,neg,negs,sae,san,sane,sav,sean,seg,sen,sena,sev,snag,vae,vaes,vag,vags,vane,vanes,vang,vangs,vans,vas,veg,vega,vegas,vena","deiosv|videos,video,dive,does,dose,dove,side,sod|dei,desi,dev,devi,devis,devs,dis,div,dives,divo,divs,doe,dos,doves,dso,eds,eidos,evo,evos,ide,ides,ids,ios,iso,ode,odes,ods,oes,ois,ose,sed,sei,sev,sov,vid,vide,vids,vie,vied,vies,vis,vise,vised,voe,voes,void,voids","eilotv|violet,olive,evil,live,love,tile,vote,let,lie,lit,lot,oil,tie,toe,vet|elt,evo,lei,lev,levo,lite,lote,loti,ole,ovel,teil,tel,teloi,til,toil,toile,tole,veil,veto,vie,vile,viol,vite,vlei,voe,voile,vol,vole,volet,volt,volte,volti","agnosw|wagons,wagon,gown,sang,snow,song,swan,ago,gas,nag,now,own,sag,saw,son,sow|agon,agons,ags,anow,ans,awn,awns,gan,gans,gaw,gaws,gnaw,gnaws,gnow,gnows,goa,goas,gon,gons,gos,gowan,gowans,gowns,nags,naos,nas,naw,nog,nogs,nos,nows,ons,owns,sago,san,sango,sawn,snag,snaw,snog,sog,sown,swag,swang,wag,wags,wan,wang,wangs,wans,was,wog,wogs,won,wonga,wons,wos","aisstw|waists,waist,wait,its,sat,saw,sit,was,wit|ais,ait,aits,ats,ita,itas,sai,sais,sati,satis,saws,sis,sist,sits,staw,staws,swat,swats,tai,tais,tas,tass,taw,taws,tis,tiswas,twa,twas,wai,wais,waits,wast,wasts,wat,wats,wis,wiss,wist,wists,wits","aehssw|washes,ashes,wash,ash,awe,has,saw,sea,sew,she,was|ahs,awes,eas,ehs,ess,hae,haes,hass,haw,haws,hawse,hawses,hes,hew,hews,sae,sash,saws,seas,sesh,sews,sha,shaw,shaws,shea,sheas,shes,shew,shews,shwa,shwas,swash,wae,waes,wah,wase,wases,wha,whae","aerstw|waters,straw,water,east,rate,rest,seat,star,stew,tear,wear,west,are,art,ate,awe|ares,aret,arets,arew,ars,arts,aster,ates,ats,awes,ear,ears,earst,eas,eat,eats,era,eras,ers,erst,est,eta,etas,ewt,ewts,ras,rase,rat,rates,rats,raw,rawest,raws,reast,res,resat,resaw,ret,rets,rew,rews,sae,sar,sat,sate,saw,sawer,sea,sear,ser,sera,set,seta,sew,sewar,stare,staw,strae,strew,sware,swart,swat,swear,sweat,tae,taes,tar,tare,tares,tars,tas,tase,taser,taw,tawer,tawers,taws,tawse,tea,tears,teas,teras,tes,tew,tews,tres,trew,trews,tsar,twa,twae,twaes,twas,wae,waes,war,ware,wares,wars,warst,wart,warts,was,wase,wast,waste,waster,wat,wate,wats,wears,wert,wet,weta,wetas,wets,wrest","aehstw|wheats,wheat,east,heat,seat,stew,wash,west,what,ash,ate,awe,eat,has,hat,sat|ahs,ashet,ates,ats,awes,eas,eath,eats,ehs,est,eta,etas,eth,eths,ewt,ewts,hae,haes,haet,haets,hast,haste,hats,haw,haws,hawse,heats,hes,hest,het,hets,hew,hews,sae,sate,saw,sea,set,seta,sew,sha,shat,shaw,she,shea,shet,shew,shwa,staw,swat,swath,swathe,sweat,tae,taes,tas,tase,tash,taw,taws,tawse,tea,teas,tes,tew,tews,thae,thaw,thaws,the,thew,thews,twa,twae,twaes,twas,wae,waes,wah,was,wase,wast,waste,wat,wate,wats,wet,weta,wetas,wets,wha,whae,whats,whet,whets","eehlsw|wheels,wheel,else,heel,ewe,see,sew,she|eel,eels,eew,ehs,els,ese,ewes,heels,hele,heles,hes,hew,hews,lee,lees,les,lew,seel,sel,sele,sewel,sheel,shew,slee,slew,swee,wee,weel,weels,wees,wels,welsh,whee","ehistw|whites,white,site,stew,this,west,wise,wish,with,his,hit,its,set,sew,she,sit|ehs,eish,est,eth,eths,ewt,ewts,heist,hes,hest,het,hets,hew,hews,hie,hies,hist,hits,ish,sei,shet,shew,sith,sithe,stie,swith,swithe,tes,tew,tews,the,thew,thews,tie,ties,tis,wet,wets,whet,whets,whist,whit,whits,wis,wist,wit,wite,wites,withe,withes,wits","dinoww|window,down,wind,ion,nod,now,own,win,won,wow|din,dino,don,dow,indow,nid,nodi,widow","einrtw|winter,write,rent,tire,twin,went,wire,net,new,ten,tie,tin,wet,win,wit|ern,ewt,inert,inter,ire,newt,nie,nit,nite,niter,nitre,rei,rein,ren,ret,rew,rewin,rin,rine,rit,rite,tein,tern,tew,tier,tine,trew,trie,trin,trine,twier,twine,twiner,twire,weir,wen,wert,wite,wren,writ","adirwz|wizard,draw,raid,aid,air,raw,rid,war|adz,ard,arid,dari,daw,izar,izard,rad,rai,ria,riad,riz,riza,wad,wadi,wai,waid,wair,ward,wiz,zari","denorw|wonder,owner,done,down,drew,node,rode,word,wore,den,dew,end,new,nod,nor,now|dern,dero,doe,doen,doer,don,doner,dor,dore,dow,dower,downer,drone,drow,drown,endow,enow,eon,ern,ned,nerd,nowed,ode,one,oner,ord,ore,owe,owed,ower,own,owned,owre,red,redo,redon,ren,rend,reno,reo,rew,rewon,rod,roe,roed,ronde,rone,row,rowed,rowen,wed,wen,wend,wero,woe,won,wone,worn,wren","dlorsw|worlds,world,lord,slow,sold,word,low,old,owl,rod,row,sod,sow|dol,dols,dor,dors,dos,dow,dowl,dowls,dows,drow,drows,dso,lod,lods,lor,lords,los,lows,ods,olds,ord,ords,ors,owls,rods,rows,sol,sord,sowl,sword,wold,wolds,words,wos","dnosuw|wounds,sound,wound,down,snow,nod,now,own,sod,son,sow,sun,won|don,dons,dos,doun,dow,downs,dows,dso,dun,duns,duo,duos,nods,nodus,nos,nous,nows,nus,ods,ons,onus,oud,ouds,ous,owns,snod,sou,sown,sud,swoun,swound,udo,udon,udons,udos,uds,undo,undos,uns,wons,wos,wud,wuds,wus","eirstw|writes,write,rest,rise,site,stew,stir,tire,west,wire,wise,its,set,sew,sir,sit|ers,erst,est,ewt,ewts,ire,ires,rei,reis,reist,res,resit,ret,rets,rew,rews,rit,rite,rites,rits,sei,seir,ser,sire,sri,stie,strew,sweir,swire,tes,tew,tews,tie,tier,tiers,ties,tires,tis,tres,trew,trews,trie,tries,twier,twiers,twire,weir,weirs,wert,wet,wets,wires,wis,wiser,wist,wit,wite,wites,wits,wrest,wries,wriest,wrist,writ,writs","gnorsw|wrongs,grown,wrong,gown,grow,snow,song,nor,now,own,row,son,sow,won|gnow,gnows,gon,gons,gor,gos,gowns,grows,nog,nogs,nos,nows,ons,org,orgs,ors,owns,rong,rows,snog,sog,sorn,sown,sworn,wog,wogs,wons,worn,wos","achsty|yachts,yacht,cash,cast,chat,stay,act,ash,cat,has,hat,hay,sat,say,shy,sty|ach,achy,acts,ahs,ashy,ats,ays,cats,cay,cays,cha,chas,chats,chay,chays,cyst,hast,hasty,hats,hays,sac,scat,scath,sha,shat,shay,tach,tachs,tas,tash,tay,tays,thy,yah,yahs,yas","aenrsy|yearns,yearn,earn,easy,near,yarn,year,any,are,ear,era,ran,ray,say,sea,yes|aery,ane,anes,ans,ares,ars,arsey,arsy,ary,aye,ayes,ayre,ayres,ays,ean,eans,earns,ears,eas,ens,eras,ern,erns,ers,eyas,eyra,eyras,nae,naes,nare,nares,nary,nas,nay,nays,nears,nyas,nye,nyes,nys,ras,rase,rayne,rays,rean,reans,ren,renay,rens,reny,res,resay,rna,rya,ryas,rye,ryes,sae,san,sane,saner,sar,sayer,sean,sear,sen,sena,senary,ser,sera,sey,snar,snare,snary,sny,snye,sye,syen,syn,syne,syren,yae,yar,yare,yarns,yas,yea,yean,yeans,years,yeas,yen,yens,yer","ellowy|yellow,well,yell,low,owe,owl,woe|ell,lew,ley,lol,lowe,lowly,loy,lye,ole,owly,oye,welly,wey,wye,wyle,yeow,yew,yow,yowe,yowl","deilsy|yields,slide,yield,side,sled,slid,dye,led,lid,lie,sly,yes|dei,deil,deils,del,deli,delis,dels,desi,dey,deys,diel,dis,dyes,eds,eild,eilds,eld,elds,els,ide,ides,idle,idles,idly,ids,idyl,idyls,isle,isled,lei,leis,les,ley,leys,lids,lied,lies,lis,lye,lyes,lyse,lysed,sed,sei,seil,sel,seld,sey,sidle,sild,sile,sley,sye,syed,syli,yeld,yid,yids","hostuy|youths,shout,south,youth,host,shut,hot,hut,out,shy,soy,sty,toy,you|hos,hots,housy,hout,houts,hoy,hoys,huso,huts,ohs,ous,oust,outs,oys,sho,shouty,shoyu,soh,sot,soth,sou,sout,tho,thou,thous,thus,thy,tosh,tousy,toys,tush,tushy,uts,yous,yus","abersz|zebras,zebra,bare,base,bear,are,bar,ear,era,sea|abs,arb,arbs,ares,ars,bares,bars,bas,baser,bears,bes,bez,brae,braes,braze,brazes,ears,eas,eras,ers,ras,rase,raze,razes,reb,rebs,res,rez,sab,sabe,saber,sabre,sae,sar,saz,sear,ser,sera,sez,zas,zea,zeas"],"7":["aailmns|animals,animal,nails,snail,mail,main,sail,slim,aim,man|aal,aals,aas,aia,aias,ail,ails,aims,ain,ains,ais,ala,alan,alans,alas,alias,alma,almas,alms,als,ama,amain,amas,ami,amia,amias,amin,amins,amis,amla,amlas,amnia,ana,anas,ani,anil,anils,anima,animas,anis,anlas,ans,ansa,ins,ism,lain,lam,lama,lamas,lamia,lamias,lamina,laminas,lams,lana,lanai,lanais,lanas,las,liana,lianas,lias,lima,liman,limans,limas,limn,limns,lin,lins,lis,maa,maas,mails,mains,mal,mala,malas,mali,malis,mals,mana,manas,mani,mania,manias,manila,manilas,manis,mans,mas,masa,maslin,mil,mils,mina,minas,mis,mna,mnas,naam,naams,nail,nala,nalas,nam,nams,nas,nasal,nasial,nil,nils,nim,nims,nis,sai,saim,sain,sal,salami,salina,salmi,sam,sama,saman,san,sial,sim,sima,sin,slain,slam,sma","amnstuu|autumns,autumn,aunt,mast,must,tuna,ant,man,mat,nut,sat,sum,sun,tan|amu,amus,ans,ants,astun,ats,aunts,mans,manus,mas,masu,mats,maun,maut,mauts,mna,mnas,mun,muns,munt,munts,mus,mut,muts,nam,nams,namu,nas,nat,nats,nus,nuts,sam,san,sant,sau,saunt,saut,sma,stum,stun,tam,tams,tans,tas,tau,taus,tuan,tuans,tum,tums,tun,tunas,tuns,ums,umu,umus,unau,unaus,uns,uta,utas,uts,utu,utus","abeksst|baskets,basket,beast,skate,bake,base,beak,beat,best,east,sake,seat,take,task,ask,ate,bat,bet,eat,sat|abet,abets,abs,ake,akes,asks,asset,ates,ats,bakes,bas,bases,basest,bask,basks,bass,basse,basset,bast,baste,bastes,basts,bate,bates,bats,beaks,beasts,beats,bes,bests,beta,betas,bets,eas,easts,eats,esbat,ess,est,ests,eta,etas,kab,kabs,kae,kaes,kas,kat,kats,kea,keas,keb,kebs,kest,kests,ket,keta,ketas,kets,sab,sabe,sabes,sabs,sae,sakes,sate,sates,sea,seas,seats,sekt,sekts,set,seta,sets,ska,skas,skat,skates,skats,sket,skets,stabs,stake,stakes,steak,steaks,tab,tabes,tabs,tae,taes,tak,takes,taks,tas,tase,tases,tasks,tass,tasse,tea,teak,teaks,teas,tes,tsk,tsks","abceehs|beaches,beach,chase,ache,base,case,cash,each,ease,ace,ash,bee,cab,has,sea,see,she|abs,aces,ach,aches,aesc,ahs,bac,bach,baches,bachs,bacs,bah,bas,bash,beech,bees,bes,cabs,cease,cee,cees,cha,chas,che,eas,ech,eche,eches,eech,ehs,ese,hae,haes,hebe,hebes,hes,sab,sabe,sac,sae,scab,sec,sech,sha,shea","bceehns|benches,bench,scene,been,seen,bee,hen,see,she|beech,bees,ben,bene,benes,bens,bes,cee,cees,cens,cense,che,ech,eche,eches,eech,een,ehs,ene,enes,ens,ese,esne,hebe,heben,hebes,hence,hens,hes,neb,nebs,nee,nesh,sec,sech,sen,sene,sheen,shen,sneb,snee","abeklnt|blanket,ankle,blank,table,able,bake,bank,beak,bean,beat,belt,lake,lane,late,leak,lean,neat,take,tale,talk|abet,ablet,ake,alb,albe,ale,alt,ane,anklet,ant,ante,ate,bael,baken,bal,bale,balk,ban,bane,bant,bat,bate,beal,bel,ben,bent,bet,beta,blae,blat,blate,bleak,bleat,blent,blet,ean,eat,elan,elk,elt,eta,etna,kab,kae,kale,kan,kane,kant,kat,kea,keb,kelt,ken,kent,ket,keta,knelt,lab,lank,lant,lat,laten,latke,lea,leant,leat,lek,lent,let,nab,nabe,nabk,nae,nat,neal,neb,nek,net,tab,tae,tael,tak,taken,tan,tane,tank,tea,teak,teal,tel,tela,ten","benossu|bonuses,bonus,buses,bone,boss,nose,bun,bus,one,sob,son,sub,sun,use|ben,bens,bes,bon,bones,bos,bosun,bosuns,boun,bouns,bouse,bouses,buns,buss,ebon,ebons,ens,eon,eons,ess,neb,nebs,ness,nob,nobs,noes,nos,noses,nous,nouse,nouses,nub,nubs,nus,obe,obes,obs,oes,ones,ons,onus,onuses,ose,oses,ous,sen,sens,sneb,snebs,snob,snobs,snub,snubs,sobs,sone,sones,sons,sos,sou,sous,souse,subs,sue,sues,suns,sus,unbe,uns,uses","belostt|bottles,bottle,belt,best,bolt,lose,lost,slot,sole,test,bet,let,lot,set,sob,toe,tot|bel,bels,belts,bes,besot,bets,blest,blet,blets,blot,blots,boet,boets,bole,boles,bolts,bos,bot,bote,botel,botels,bots,bott,botts,els,elt,elts,est,les,lesbo,lest,lets,lob,lobe,lobes,lobs,los,lote,lotes,lots,lotte,lottes,obe,obes,obs,obtest,oes,ole,oles,ose,sel,sett,sleb,slob,sloe,sol,sot,stet,stob,stole,stot,tel,telos,tels,telt,tes,tet,tets,toes,tole,toles,tolt,tolts,tose,tost,tote,totes,tots","bdegirs|bridges,bridge,bride,ridge,bird,grid,ride,rise,side,bed,beg,bid,big,dig,red,rib,rid,rig,sir|beds,begird,begirds,begs,berg,bergs,bes,bide,bider,biders,bides,bids,bier,biers,bigs,birds,birse,bis,bise,bred,brei,breis,brides,brie,bries,brig,brigs,bris,brise,deb,debris,debs,deg,degs,dei,desi,dib,dibs,dieb,diebs,digs,dire,dirge,dirges,dis,dreg,dregs,drib,dribs,dries,eds,egis,erg,ergs,ers,ged,geds,ger,gib,gibe,gibed,giber,gibers,gibes,gibs,gid,gids,gie,gied,gies,gird,girds,gis,gride,grides,grids,gris,grise,ide,ides,ids,ire,ired,ires,reb,rebid,rebids,rebs,reds,reg,regs,rei,reis,res,resid,ribes,ribs,rides,ridges,rids,rigs,sed,seg,sei,seir,ser,sib,sider,sig,sire,sired,sri","behorrt|brother,bore,both,herb,hero,robe,bet,her,hob,hot,orb,ore,rob,rot,the,toe|berth,beth,boet,boh,bor,borer,bort,bot,bote,bother,brer,bro,broth,brr,err,eth,het,hoe,hoer,hore,hote,obe,ort,other,reb,reh,reo,ret,retro,rhetor,rho,roe,rore,rort,rote,rother,tehr,tho,thro,throb,throe,tor,tore,torr","behrssu|brushes,bushes,rushes,brush,buses,bush,herb,rush,sure,user,bus,her,hub,hue,rub,she,sub,use|bes,bru,brus,buhr,buhrs,bur,burs,burse,burses,busher,bushers,buss,ehs,erhu,ers,ess,herbs,hers,hes,hubs,huer,huers,hues,huss,reb,rebs,rebus,reh,rehs,res,resh,rhesus,rhus,rhuses,rube,rubes,rubs,rue,rues,ruse,ruses,ser,sers,sesh,shes,shrub,shrubs,suber,subers,subs,sue,suer,suers,sues,sus,urb,urbs,ure,ures,users,uses,usher,ushers","bcekstu|buckets,bucket,stuck,best,cube,cute,tube,tuck,bet,bus,but,cub,cue,cut,set,sub,tub,use|beck,becks,bes,bets,buck,bucks,buke,bukes,busk,busket,bust,bute,butes,buts,cubes,cubs,cues,cuke,cukes,cusk,cutes,cuts,ecu,ecus,est,euk,euks,keb,kebs,kest,ket,kets,kue,kues,scut,scute,sec,sect,sekt,sket,stub,suck,sucket,sue,suet,suk,tec,tecs,tes,tsk,tubes,tubs,tucks,tusk,uke,ukes,ute,utes,uts","bcehnsu|bunches,bench,bunch,bush,cube,such,bun,bus,cub,cue,hen,hub,hue,she,sub,sun,use|ben,bens,bes,bunce,buns,cens,che,chub,chubs,chuse,cubes,cubs,cues,cush,ech,ecu,ecus,ehs,ens,hens,hes,hubs,hues,hun,huns,neb,nebs,nesh,nub,nubs,nus,sec,sech,sen,shen,shun,sneb,snub,sue,unbe,unce,unces,uns","bersttu|butters,butter,burst,trust,best,rest,rust,sure,test,true,tube,user,bet,bus,but,rub,rut,set,sub,tub|bes,bets,bru,brus,brust,brut,brute,brutes,brutest,bruts,bur,buret,burets,burs,burse,bust,buster,bute,butes,buts,butte,buttes,butts,ers,erst,est,reb,rebs,rebus,rebut,rebuts,res,ret,rets,rube,rubes,rubs,rue,rues,ruse,ruts,ser,sett,stet,strut,stub,sture,sturt,suber,sue,suer,suet,surbet,tes,tet,tets,tres,trest,tret,trets,trues,truest,tuber,tubers,tubes,tubs,tut,tuts,urb,urbs,ure,ures,use,ute,utes,uts,utter,utters","bnosttu|buttons,button,bonus,bun,bus,but,not,nut,out,sob,son,sub,sun,ton,tot,tub|bon,bos,bosun,bot,bots,bott,botts,boun,bouns,bout,bouts,buns,bunt,bunts,bust,buts,butts,nob,nobs,nos,nott,nous,nout,nub,nubs,nus,nuts,nutso,obs,ons,onst,onus,ous,oust,outs,snob,snot,snout,snub,sot,sou,sout,stob,stot,stout,stub,stun,stunt,tons,tonus,tost,tots,toun,touns,tout,touts,tsubo,tubs,tun,tuns,tut,tuts,uns,unto,uts","aacemrs|cameras,camera,cream,scare,acre,area,came,care,case,mare,race,same,seam,ace,arc,are,arm,car,ear,era|aas,acer,acers,aces,acme,acmes,acres,aesc,ama,amas,ame,arame,arames,arcs,areas,areca,arecas,ares,arms,ars,asar,asea,asmear,caa,caas,caesar,cam,cama,camas,cames,cams,cares,cars,carse,casa,cram,crame,crams,creams,crem,crems,ears,eas,emacs,ems,eras,erm,ers,escar,maa,maar,maars,maas,mac,mace,macer,macers,maces,macs,mae,maes,mar,mara,marae,maras,marc,marcs,mares,mars,marse,mas,masa,mase,maser,merc,mercs,mes,mesa,raca,races,ram,rams,ras,rase,ream,reams,rec,recs,rem,rems,res,sac,sacra,sacre,sae,sam,sama,sar,scam,scar,scram,scream,sea,sear,sec,ser,sera,serac,sma,smear","acdelns|candles,candle,clean,dance,scale,cane,case,deal,lace,land,lane,lead,lean,lend,lens,sale,sand,scan,seal,send|ace,aced,aces,acne,acned,acnes,ads,aesc,ale,alec,alecs,ales,als,ance,ancle,and,ands,ane,anes,ans,ascend,cad,cade,cades,cads,cal,calends,cals,can,caned,canes,cans,cased,cel,cels,cens,clad,clade,clades,clads,claes,clan,clans,cleans,dace,daces,dae,daes,dal,dale,dales,dals,dan,dances,dans,das,deals,dean,deans,decal,decals,decan,decans,del,dels,den,dens,dna,ean,eans,eas,ecad,ecads,eds,elan,eland,elands,elans,eld,elds,els,end,ends,ens,lac,laced,laces,lacs,lad,lade,laden,ladens,lades,lads,lance,lanced,lances,lande,lands,lanes,las,lase,lased,lea,leads,leans,leas,led,lends,les,nae,naes,naled,naleds,nas,neal,neals,ned,neds,sac,sad,sade,sae,sal,san,sane,saned,scad,scald,scaled,scena,scend,sea,sean,sec,sed,sedan,sel,seld,sen,sena,sendal,slade,slae,slane,sled,snead,sned","acorrst|carrots,carrot,coast,roast,cart,cast,coat,cost,roar,sort,star,act,arc,art,car,cat,cot,oar,oat,rat|acro,acros,actor,actors,acts,arco,arcs,ars,arts,ascot,atoc,atocs,ats,carr,carrs,cars,carts,castor,cats,coats,cor,cors,cos,cosa,costa,costar,cots,oars,oast,oats,oca,ocas,octa,octas,ora,orc,orca,orcas,orcs,orra,ors,ort,orts,osar,oscar,ras,rato,ratos,rats,roars,roc,rocs,rort,rorts,rost,rostra,rot,rota,rotas,rots,sac,sar,sartor,sat,scar,scart,scat,scot,scrat,scrota,soar,soc,soca,sora,sorra,sorta,sot,stoa,taco,tacos,tao,taos,tar,taro,taroc,tarocs,taros,tars,tas,toc,tocs,tor,tora,toras,torc,torcs,torr,torrs,tors,tosa,trocar,trocars,tsar","acnoort|cartoon,cart,coat,corn,onto,root,torn,act,ant,arc,art,can,car,cat,cot,nor,not,oar,oat,ran|acorn,acro,acton,actor,arco,atoc,cant,canto,cantor,carn,caron,carton,con,conto,contra,coo,coot,cor,coranto,corona,cotan,cran,craton,croon,croton,narc,narco,nat,noo,nota,oca,octa,octan,ono,oon,oont,oor,oot,ora,orant,orc,orca,ort,racon,racoon,rant,rat,rato,ratoon,rna,roan,roc,ront,roo,roon,rot,rota,roto,roton,taco,tan,tao,tar,tarn,taro,taroc,toc,toco,ton,too,toon,tor,tora,toran,torc,toro,tron,trona,tronc","acelsst|castles,castle,class,least,scale,case,cast,east,lace,last,late,less,sale,salt,seal,seat,tale,ace,act,ate|aces,acts,aesc,ale,alec,alecs,ales,als,alt,alts,asset,ates,ats,cal,cals,cases,caste,castes,casts,cat,cate,cates,cats,cel,cels,celt,celts,cess,cesta,cestas,claes,clast,clasts,clat,clats,cleat,cleats,eas,easts,eat,eats,eclat,eclats,els,elt,elts,ess,est,ests,eta,etas,lac,laces,lacet,lacs,las,lase,lases,lass,lasts,lat,lats,lea,leas,leasts,leat,leats,les,lest,let,lets,sac,sacs,sae,sal,sales,salet,sals,salse,salts,sat,sate,sates,scales,scat,scats,sceat,sclate,sea,seals,seas,seats,sec,secs,sect,sects,sel,sels,set,seta,setal,sets,slae,slaes,slat,slate,slates,slats,stale,stales,steal,steals,stela,tace,taces,tae,tael,taels,taes,talc,talcs,tales,tas,tase,tases,tass,tasse,tassel,tea,teal,teals,teas,tec,tecs,tel,tela,tels,tes,tesla,teslas","accehst|catches,catch,chase,chest,teach,ache,case,cash,cast,chat,each,east,heat,seat,ace,act,ash,ate,cat,eat|aces,ach,aches,acts,aesc,ahs,ashet,ates,ats,cache,caches,cachet,cachets,caste,cate,cates,cats,ceca,cesta,cha,chace,chas,chaste,chats,che,cheat,cheats,eas,eath,eats,ech,echt,ehs,est,eta,etas,etch,eth,eths,hae,haes,haet,haets,has,hast,haste,hat,hats,heats,hes,hest,het,hets,sac,sachet,sae,sat,sate,scat,scatch,scath,scathe,sceat,sea,sec,sech,sect,set,seta,sha,shat,she,shea,shet,tace,taces,tach,tache,taches,tachs,tae,taes,tas,tase,tash,tea,teas,tec,tech,techs,tecs,tes,thae,the,theca","ccehikn|chicken,check,chick,chin,hike,inch,neck,nice,hen,ice,ink,kin|che,chi,chic,chik,chine,cinch,cine,ech,eik,heck,hic,hick,hie,hin,ich,ick,ken,kench,khi,kine,nek,niche,nick,nie","cehimny|chimney,mince,chin,inch,mice,mine,nice,hen,hey,him,ice,icy,men|che,chem,chi,chime,chine,chyme,cine,cyme,ech,emic,hem,hemic,hemin,hic,hie,hin,hye,hyen,hyenic,hymen,hymn,hymnic,ich,mech,meh,mein,meiny,mic,mich,miche,mien,mincy,miny,myc,niche,nie,nim,nye,yech,yeh,yen,yin,yince","celosst|closets,closet,close,cole,colt,cost,less,lose,loss,lost,slot,sole,cot,let,lot,set,toe|cel,cels,celt,celts,cess,cestos,closes,closest,clot,clote,clots,col,coles,cols,colts,cos,cose,coses,coset,cosets,coss,cosset,costs,cote,cotes,cots,eco,ecos,els,elt,elts,escot,escots,ess,est,estoc,ests,les,lest,lets,loess,los,loses,lote,lotes,lots,oes,ole,oles,ose,oses,scot,scots,sec,seco,secs,sect,sects,sel,sels,sets,sloe,sloes,slots,soc,soces,socle,socles,socs,sol,soles,sols,sos,sot,sots,stole,stoles,tec,tecs,tel,telco,telcos,telos,tels,tes,toc,tocs,toes,tole,toles,tose,toses,toss","accehos|coaches,chase,chose,coach,ache,case,cash,each,echo,hose,shoe,ace,ash,has,sea,she|aces,ach,aches,aesc,ahs,cache,caches,casco,ceca,cha,chace,chao,chaos,chas,che,choc,chocs,coca,cocas,coch,cos,cosa,cose,cosec,cosech,cosh,eas,ecco,ech,echos,eco,ecos,ehs,hae,haes,hao,hes,hoa,hoas,hoc,hoe,hoes,hos,oca,ocas,och,oche,oches,oes,ohs,ose,oshac,sac,sae,sec,secco,sech,seco,sha,shea,sho,soc,soca,soh","cenorrs|corners,corner,score,cone,core,corn,nose,once,rose,sore,nor,one,ore,son|cens,censor,cero,ceros,con,cones,cons,cor,corer,corers,cores,corns,cors,corse,cos,cose,crone,crones,crore,crores,eco,ecos,ens,eon,eons,ern,erns,eros,err,errs,ers,noes,nos,noser,oes,oncer,onces,oner,oners,ones,ons,orc,orcs,ores,ors,ose,rec,recon,recons,recs,ren,reno,renos,rens,reo,reos,res,roc,rocs,roe,roes,rone,rones,rore,rores,scone,scorer,scorn,scorner,sec,seco,sen,senor,ser,seron,serr,snore,snorer,soc,sone,sorer,sorn,sorner","ccehosu|couches,chose,couch,house,echo,hose,shoe,such,cue,hue,she,use|che,choc,chocs,chou,chouse,chuse,coch,cos,cose,cosec,cosech,cosh,cues,cusec,cush,ecco,ech,echos,eco,ecos,ecu,ecus,ehs,hes,hoc,hocus,hoe,hoes,hos,hues,huso,och,oche,oches,oes,ohs,ose,ouch,ouche,ouches,ous,sec,secco,sech,seco,sho,soc,soh,sou,souce,sue","acdelrs|cradles,cradle,clear,laser,scale,scare,acre,card,care,case,dare,deal,dear,lace,lead,race,read,real,sale,seal|ace,aced,acer,acers,aces,acred,acres,ads,aesc,alder,alders,ale,alec,alecs,ales,als,arc,arced,arcs,ard,ards,are,ared,ares,arle,arles,ars,arsed,cad,cade,cades,cadre,cadres,cads,cal,cals,car,cards,cared,cares,carl,carle,carles,carls,cars,carse,cased,cedar,cedars,cel,cels,clad,clade,clades,clads,claes,clears,cred,credal,creds,dace,daces,dae,daes,dal,dale,dales,dals,dares,das,deals,dears,decal,decals,del,dels,drac,ear,eard,eards,earl,earls,ears,eas,ecad,ecads,eds,eld,elds,els,era,eras,ers,escar,lac,laced,lacer,lacers,laces,lacs,lad,lade,lader,laders,lades,lads,laer,laers,lar,lard,lards,lare,lares,lars,las,lase,lased,lea,leads,lear,lears,leas,led,les,raced,races,rad,rade,rads,rale,rales,ras,rase,rased,reads,reals,rec,reclad,reclads,recs,red,reds,res,sac,sacre,sacred,sad,sade,sae,sal,sar,sard,sardel,scad,scald,scaled,scaler,scar,scared,sclera,sea,sear,sec,sed,sel,seld,ser,sera,serac,seral,slade,slae,sled","acehrss|crashes,arches,cashes,rashes,ashes,chase,chess,crash,reach,scare,share,ache,acre,arch,care,case,cash,each,hear,race|ace,acer,acers,aces,ach,aches,acres,aesc,ahs,arc,arcs,are,ares,ars,arses,ash,car,cares,caress,cars,carse,carses,cases,cess,cha,char,chare,chares,chars,chas,chaser,chasers,chases,chasse,che,cher,crases,crass,cress,ear,ears,eas,ech,ehs,era,eras,ers,escar,escars,eschar,eschars,ess,hae,haes,hare,hares,has,hass,hears,her,hers,hes,races,rach,rache,rah,rahs,ras,rase,rases,rash,rasse,rec,recs,reh,rehs,res,resh,rhea,rheas,sac,sacre,sacs,sae,sar,sars,sash,scar,scares,scars,sea,sear,search,sears,seas,sec,sech,sechs,secs,ser,sera,serac,seracs,sers,sesh,sha,shares,she,shea,shear,shears,sheas,shes","acnorsy|crayons,crayon,corn,rosy,scan,yarn,any,arc,can,car,coy,cry,nor,oar,ran,ray,say,son,soy|acorn,acorns,acro,acros,ans,arco,arcs,ars,arson,arsy,ary,ascon,ays,cans,canso,cany,carn,carns,carny,caron,cars,cay,cays,con,cons,cony,cor,corns,corny,cors,cory,cos,cosa,cosy,coys,cran,crans,cray,crays,crony,cyan,cyano,cyans,naos,narc,narco,narcos,narcs,nary,nas,nay,nays,nos,nosy,noy,noys,nyas,nys,oars,oary,oca,ocas,ons,ony,ora,oracy,orc,orca,orcas,orcs,ors,osar,oscar,oys,racon,racons,racy,ras,rayon,rayons,rays,rna,roan,roans,roc,rocs,rya,ryas,sac,san,sar,sayon,scar,scary,scorn,scran,scray,scry,snar,snary,sny,soar,soc,soca,sonar,sora,sorn,soya,sycon,syn,sync,yar,yarco,yarns,yas,yon","accekpu|cupcake,cake,cape,pace,pack,peak,peck,ace,ape,cap,cue,cup,pea|ake,aue,auk,cack,cauk,caup,ceca,cep,cuke,eau,ecu,euk,kae,kapu,kea,kep,kue,pac,pak,pec,puce,puck,pucka,puka,puke,uke","deinnrs|dinners,dinner,inner,rinse,dine,nine,ride,rise,send,side,den,end,inn,red,rid,sir|dei,deni,denis,dens,dern,derns,desi,din,diner,diners,dines,dins,dire,dis,dries,eds,endrin,endrins,ends,ens,ern,erns,ers,ide,ides,ids,inned,inners,inns,ins,ire,ired,ires,ned,neds,nerd,nerds,nid,nide,nides,nids,nie,nied,nies,niner,niners,nines,nis,reds,rei,rein,reins,reis,ren,rend,rends,renin,renins,rens,res,resid,resin,rides,rids,rin,rind,rinds,rine,rines,rins,rinsed,risen,sed,sei,seir,sen,ser,serin,sider,sien,sin,sind,sine,sinned,sinner,sire,sired,siren,sned,snide,snider,sri","cdehist|ditches,chest,ditch,dice,diet,dish,hide,shed,side,site,this,tide,hid,his,hit,ice,its,set,she,sit|cedi,cedis,cesti,che,chi,chid,chide,chides,chis,chit,chits,cid,cides,cids,cis,cist,cisted,cit,cite,cited,cites,cits,dei,deist,deshi,desi,dices,dich,dict,dicts,diets,dis,disc,dit,dite,dites,dits,ech,echt,edh,edhs,edict,edicts,edit,edits,eds,ehs,eish,est,etch,eth,ethic,ethics,eths,etic,etics,heid,heids,heist,hes,hest,het,hets,hic,hides,hie,hied,hies,hist,histed,hits,iced,ices,ich,iches,ichs,ide,ides,ids,ish,itch,itched,itches,sec,sech,sect,sed,sei,shet,shied,sic,sice,sich,sicht,sidh,sidhe,sited,sith,sithe,sted,stich,stie,stied,tec,tech,techs,tecs,ted,teds,tes,the,theic,tic,tice,tices,tich,tics,tid,tides,tids,tie,tied,ties,tis","cdoorst|doctors,doctor,stood,cord,cost,door,root,sort,cod,cot,dot,rod,rot,sod,too|cods,coo,coos,coost,coot,coots,cor,cords,cors,cos,cots,doc,doco,docos,docs,doo,doors,doos,dor,dors,dort,dorts,dos,dost,dots,dso,odor,odors,ods,odso,oor,oos,oot,oots,orc,orcs,ord,ordo,ordos,ords,ors,ort,orts,roc,rocs,rods,roo,rood,roods,roos,roost,roots,rost,roto,rotos,rots,scoot,scot,scrod,soc,soot,sord,sordo,sot,stoor,toc,toco,tocos,tocs,tod,tods,tor,torc,torcs,toro,toros,tors,torso,trod,trods","adllors|dollars,dollar,solar,also,doll,load,lord,road,roll,sold,all,lad,oar,old,rod,sad,sod|ado,ados,ads,aldol,aldols,allod,allods,alls,alod,alods,als,ard,ards,ars,dal,dals,das,dol,dolls,dols,dor,dors,dorsa,dorsal,dos,dosa,droll,drolls,dso,lads,lar,lard,lards,lars,las,loads,lod,lods,lol,lor,loral,lords,los,oars,oda,odal,odals,odas,ods,olds,olla,ollas,ora,orad,oral,orals,ord,ords,ors,osar,rad,rads,ras,roads,rods,rolls,sado,sal,sall,salol,sar,sard,sarod,soar,soda,sol,sola,sollar,sora,sord,sorda","dhilnop|dolphin,hold,lion,pond,dip,hid,hip,hop,ion,lid,lip,nip,nod,oil,old,pin,pod|dhol,din,dino,diol,doh,dol,don,dop,hild,hin,hind,hod,hoi,holp,hon,hond,idol,indol,inhold,lido,lin,lind,lino,lipo,lod,loid,loin,lop,nid,nil,nodi,noh,noil,olid,phi,pho,phon,pion,plod,poh,poi,poind,pol","deknosy|donkeys,donkey,desk,does,done,dose,node,nose,send,den,dye,end,key,nod,one,sky,sod,son,soy,yes|dens,deny,dey,deys,doe,doek,doeks,doen,don,dons,donsy,dos,doy,doyen,doyens,doys,dso,dyes,dykon,dyne,dynes,eds,ends,ens,ensky,eon,eons,esky,ked,keds,ken,kendo,kendos,keno,kenos,kens,keys,kon,kons,kos,kose,kye,kyes,kynd,kynds,kyne,ned,neds,nek,neks,nodes,nods,noes,nos,nosed,nosey,nosy,noy,noyes,noys,nye,nyed,nyes,nys,ode,odes,ods,oes,oke,okes,ones,ons,ony,ose,oye,oyes,oys,sed,sen,sey,sked,sken,skeo,skyed,sned,snod,snoek,sny,snye,soke,soken,sonde,sone,sye,syed,syen,syke,syn,synd,syne,synod,yen,yens,yesk,yod,yode,yods,yok,yoke,yoked,yokes,yoks,yon,yond,yonks","adgnors|dragons,dragon,grand,drag,rang,road,sand,sang,song,ago,and,dog,gas,nag,nod,nor,oar,rag,ran,rod|ado,adorn,adorns,ados,ads,agon,agons,agro,agros,ags,andro,andros,ands,ans,ard,ards,argon,argons,ars,arson,dag,dags,dan,dang,dangs,dans,darg,dargs,darns,das,dna,dogan,dogans,dogs,don,dona,donas,dong,donga,dongas,dongs,dons,dor,dors,dorsa,dos,dosa,drags,dso,gad,gads,gadso,gan,gans,gar,gars,gnar,gnars,goa,goad,goads,goas,god,gods,gon,gonad,gonads,gons,gor,gora,goras,gos,grad,grads,gran,grands,grans,groan,groans,nagor,nags,naos,nard,nards,nas,nods,nog,nogs,nos,oars,oda,odas,ods,ons,ora,orad,orang,orangs,ord,ords,org,organ,organs,orgs,ors,osar,rad,radon,radons,rads,rags,rand,rands,rangs,ras,rna,roads,roan,roans,rods,rong,sad,sado,sag,sago,san,sango,sar,sard,sargo,sarod,sarong,snag,snar,snod,snog,soar,sod,soda,sog,son,sonar,sora,sord,sorda,sorn","aderrsw|drawers,drawer,dare,dear,draw,drew,rare,read,rear,wade,wear,are,awe,dew,ear,era,raw,red,sad,saw|ads,ard,ards,ared,ares,arew,ars,arsed,awed,awes,dae,daes,darer,darers,dares,das,daw,daws,dears,deaw,deaws,dewar,dewars,dews,draws,drear,drears,eard,eards,ears,eas,eds,eras,err,errs,ers,rad,rade,rads,rared,rares,ras,rase,rased,raser,rawer,raws,reads,rears,redraw,redraws,reds,res,resaw,rew,reward,rewards,rews,sade,sae,sar,sard,sawed,sawer,sea,sear,sed,ser,sera,serr,sew,sewar,swad,sward,sware,swear,wad,wader,waders,wades,wads,wae,waes,war,ward,warder,warders,wards,ware,wared,wares,warre,warred,wars,was,wase,wears,wed,weds","eeimprs|empires,empire,pier,ripe,rise,seem,pie,rim,rip,see,sip,sir|eme,emes,emir,emirs,emprise,ems,epimer,epimers,ere,eres,erm,ers,ese,espier,imp,imprese,imps,ire,ires,ism,mee,meer,meers,mees,mere,meres,meri,merise,merse,mes,mese,mips,mir,mire,mires,mirs,mis,mise,miser,pee,peer,peers,pees,peise,per,pere,peres,peri,peris,perm,permie,perms,perse,pes,piers,pies,pir,pirs,pis,pise,pre,pree,prees,prem,premie,premies,premise,prems,prese,pries,prim,prime,primes,prims,prise,prism,psi,ree,rees,rei,reim,reis,rem,remise,rems,rep,reps,res,riem,riems,rime,rimes,rims,ripes,rips,risp,seep,seer,sei,seir,seme,semi,sempre,ser,sere,sim,simp,simper,sipe,sire,siree,smee,smir,speer,speir,sperm,spie,spier,spim,spire,spirem,spireme,spree,sri","deginns|endings,ending,dine,nine,send,side,sign,sing,den,dig,end,inn|deg,degs,dei,deign,deigns,deni,denis,dens,desi,design,digs,din,dines,ding,dinge,dinges,dings,dins,dis,eds,egis,ends,eng,engs,ens,ensign,ged,geds,gen,gens,gid,gids,gie,gied,gien,gies,ginn,ginned,gins,gis,ide,ides,ids,ing,ings,inned,inns,ins,ned,neds,neg,negs,nid,nide,nides,nids,nie,nied,nies,nines,nis,sed,seg,segni,sei,sen,sending,sengi,sien,sig,signed,sin,sind,sine,singe,singed,sinned,sned,snide,snig","eoprstx|exports,export,sport,store,pest,poet,port,pose,post,rest,rope,rose,sore,sort,spot,step,stop,opt,ore,pet|epos,eros,ers,erst,est,estop,estro,exo,expo,expos,oes,ope,opes,ops,opts,ores,ors,ort,orts,ose,oxer,oxers,oxes,oxter,oxters,per,pert,perts,pes,peso,pesto,pets,poets,pore,pores,ports,pos,poser,poster,pot,pote,potes,pots,pox,poxes,pre,prest,presto,prex,pro,pros,prose,prost,pst,reo,reos,rep,repo,repos,repost,repot,repots,reps,res,respot,resto,ret,rets,rex,roe,roes,ropes,roset,rost,rot,rote,rotes,rots,sept,ser,set,sexpot,sext,sexto,sop,sorex,sot,sox,spet,spore,stoep,stope,stoper,strep,strop,tes,tex,toe,toes,top,tope,toper,topers,topes,tops,tor,tore,tores,tors,torse,tose,tres,trop,trope,tropes","aefmrrs|farmers,farmer,frame,fame,farm,fear,mare,rare,rear,safe,same,seam,are,arm,ear,era,far,ram,sea|ame,ares,arf,arfs,armer,armers,arms,ars,ears,eas,efs,emf,emfs,ems,eras,erf,erm,err,errs,ers,fae,fames,fare,farer,farers,fares,farms,fars,farse,fas,fears,fem,fems,fer,ferm,ferms,fes,fra,frae,framer,framers,frames,fras,mae,maes,mar,mares,mars,marse,mas,mase,maser,mes,mesa,rams,rares,ras,rase,raser,ream,reams,rearm,rearms,rears,ref,refs,rem,rems,res,sae,safer,sam,sar,sear,ser,sera,serf,serr,sma,smear","aefhrst|fathers,father,after,earth,feast,fresh,heart,share,east,fast,fate,fear,hear,heat,raft,rash,rate,rest,safe,seat|afresh,aft,afters,ahs,are,ares,aret,arets,arf,arfs,ars,art,arts,ash,ashet,aster,ate,ates,ats,ear,ears,earst,earths,eas,eat,eath,eats,efs,eft,efts,ehs,era,eras,erf,ers,erst,est,eta,etas,eth,eths,fae,fah,fahs,far,fare,fares,fars,farse,fart,farts,fas,fash,faster,fat,fates,fats,fears,feat,feats,feh,fehs,fer,fes,fest,festa,fet,feta,fetas,fets,fra,frae,fras,frat,frate,frats,fret,frets,hae,haes,haet,haets,haft,hafter,hafters,hafts,hare,hares,hart,harts,has,hast,haste,hat,hater,haters,hats,hears,hearts,heats,heft,hefts,her,hers,hes,hest,het,hets,rafts,rah,rahs,ras,rase,rat,rates,rath,rathe,raths,rats,reast,ref,refs,reft,reh,rehs,res,resat,resh,ret,rets,rhea,rheas,sae,safer,saft,sar,sat,sate,sea,sear,ser,sera,serf,set,seta,sha,shaft,shat,she,shea,sheaf,shear,shet,star,stare,strae,strafe,tae,taes,tahr,tahrs,tar,tare,tares,tars,tas,tase,taser,tash,tea,tear,tears,teas,tef,tefs,tehr,tehrs,teras,terf,terfs,tes,thae,thar,the,trash,tref,trefa,trefah,tres,tsar","aeefhrt|feather,father,after,earth,heart,there,three,fate,fear,feet,free,hear,heat,here,raft,rate,tear,tree,are,art|aether,afreet,aft,aret,arete,arf,ate,ear,eat,eater,eath,eft,era,ere,erf,eta,eth,ethe,ether,fae,fah,far,fare,fart,fat,feat,feater,fee,feer,feh,fer,fere,fet,feta,fete,fra,frae,frat,frate,freet,fret,hae,haet,haft,hafter,hare,hart,hat,hater,heater,heft,hefter,her,hereat,het,hete,rah,rat,rath,rathe,reate,ree,reef,ref,reft,reh,reheat,ret,rete,rhea,tae,tahr,tar,tare,tea,tee,teer,tef,tehr,terefah,terf,thae,thar,the,thee,tref,trefa,trefah","efginrs|fingers,finger,fries,rinse,fern,fine,fire,grin,ring,rise,sign,sing,fig,fin,fir,rig,sir|efs,egis,eng,engs,ens,erf,erg,ergs,ern,erns,ers,feg,fegs,feign,feigns,feis,fen,feni,fenis,fens,fer,ferns,fes,fie,fier,fiers,figs,finer,fines,fins,fires,firn,firns,firs,friges,frigs,fringe,fringes,fris,frise,gen,gens,ger,gie,gien,gies,gif,gifs,gins,girn,girns,gis,gren,grens,grief,griefs,grins,gris,grise,ifs,infer,infers,ing,ings,ins,ire,ires,nef,nefs,neg,negs,neif,neifs,nie,nief,niefs,nies,nife,nifes,niger,nis,ref,refs,reg,regs,rei,reif,reifs,reign,reigns,rein,reins,reis,ren,renig,renigs,rens,res,resign,resin,rif,rife,rifs,rigs,rin,rine,rines,rings,rins,risen,seg,segni,sei,seif,seir,sen,sengi,ser,serf,serif,serin,sering,sien,sif,sig,signer,sin,sine,singe,singer,sire,siren,snig,sri","aefhlss|flashes,ashes,false,flash,shelf,half,heal,leaf,less,safe,sale,seal,self,ash,elf,has,sea,she|ahs,ale,alef,alefs,ales,alf,alfs,als,eas,efs,ehs,elfs,els,ess,fae,fah,fahs,fas,fash,fashes,feal,feals,feh,fehs,fes,fess,flea,fleas,flesh,hae,haes,hale,hales,halfs,halse,hass,hassel,hassle,heals,hes,lah,lahs,las,lase,lases,lash,lashes,lass,lea,leafs,leas,leash,les,sae,safes,sal,sales,sals,salse,sash,seals,seas,sel,selah,selahs,selfs,sels,sesh,sha,shale,shales,shea,sheaf,sheafs,sheal,sheals,sheas,shes,slae,slaes,slash","eflorsw|flowers,flower,worse,flew,flow,lose,role,rose,self,slow,sole,sore,wolf,wore,elf,few,foe,for,low,ore|efs,elfs,els,eorl,eorls,erf,eros,ers,fer,fes,flews,floe,floes,flor,flors,flows,foes,fore,forel,fores,fowl,fowler,fowlers,fowls,fro,froe,froes,fros,frow,frows,les,lew,lor,lore,lores,los,lowe,lower,lowers,lowes,lows,lowse,oes,ole,oles,ores,orf,orfe,orfes,orfs,orle,orles,ors,ose,owe,ower,owes,owl,owler,owls,owre,owres,owse,ref,reflow,reflows,refs,reo,reos,res,resow,rew,rews,roe,roes,roles,rolf,rolfs,row,rowel,rowels,rows,sel,ser,serf,serow,sew,slew,sloe,slower,sol,soler,sorel,sow,sower,sowf,sowl,sowle,swore,wels,wero,weros,woe,woes,wof,wofs,wolfer,wolfers,wolfs,wos","eforsst|forests,forest,frost,store,fort,rest,rose,soft,sore,sort,foe,for,oft,ore,rot,set,toe|efs,eft,efts,erf,eros,ers,erst,ess,est,estro,ests,fer,fes,fess,fest,fests,fet,fetor,fetors,fets,foes,fore,fores,forte,fortes,forts,foss,fosse,foster,fosters,fress,fret,frets,fro,froe,froes,fros,frosts,oes,ofter,ores,orf,orfe,orfes,orfs,ors,ort,orts,ose,oses,ref,refs,reft,reo,reos,res,resto,rests,ret,rets,roe,roes,roses,roset,rosets,rost,rosts,rote,rotes,rots,ser,serf,serfs,sers,sets,softer,softs,sores,sorest,sortes,sorts,sos,sot,sots,stores,tef,tefs,terf,terfs,tes,toes,tor,tore,tores,tors,torse,torses,tose,toses,toss,tref,tres,tress,tsores","deefmor|freedom,deer,dome,feed,ford,form,free,from,mode,more,rode,fed,fee,foe,for,ore,red,rod|dee,deem,def,defer,defo,deform,deme,demo,dere,derm,dero,doe,doer,dof,dom,dor,dore,doree,dorm,dree,drome,eme,emerod,emf,emo,ere,ered,erf,erm,erode,feer,fem,feme,feod,fer,fere,ferm,fore,forme,formed,formee,freed,fremd,fro,froe,med,mee,meed,meer,merde,mere,mod,moder,moe,mor,ode,omer,ord,orf,orfe,rede,redo,ree,reed,reef,ref,refed,rem,reo,roe,roed,rom","definrs|friends,friend,fries,rinse,dine,fern,find,fine,fire,ride,rise,send,side,den,end,fed,fin,fir,red,rid|def,defi,defis,dei,deif,deni,denis,dens,dern,derns,desi,dif,difs,din,diner,diners,dines,dins,dire,dis,dries,eds,efs,ends,ens,erf,ern,erns,ers,feds,feis,fen,fend,fends,feni,fenis,fens,fer,ferns,fes,fid,fids,fie,fiend,fiends,fier,fiers,finder,finders,finds,fined,finer,fines,fins,fired,fires,firn,firns,firs,fried,fris,frise,ide,ides,ids,ifs,infer,infers,ins,ire,ired,ires,ned,neds,nef,nefs,neif,neifs,nerd,nerds,nid,nide,nides,nids,nie,nied,nief,niefs,nies,nife,nifes,nis,redfin,redfins,reds,ref,refind,refinds,refs,rei,reif,reifs,rein,reins,reis,ren,rend,rends,rens,res,resid,resin,rides,rids,rif,rife,rifs,rin,rind,rinds,rine,rines,rins,rinsed,risen,sed,sei,seif,seir,sen,ser,serf,serif,serin,sider,sien,sif,sin,sind,sine,sir,sire,sired,siren,sned,snide,snider,sri","adegnrs|gardens,garden,anger,grade,grand,range,aged,dare,dear,drag,earn,gear,near,rage,rang,read,sage,sand,sang,send|ads,age,agen,ager,agers,ages,ags,and,ands,ane,anes,angers,ans,ard,ards,are,ared,areg,ares,ars,arsed,dae,daes,dag,dags,dan,dang,danger,dangers,dangs,dans,dares,darg,dargs,darns,das,dean,deans,dearn,dears,deg,degas,degs,den,denar,denars,dens,dern,derns,dna,drags,dreg,dregs,ean,eans,ear,eard,eards,earns,ears,eas,eds,egad,egads,end,ends,eng,engs,ens,era,eras,erg,ergs,ern,erns,ers,gad,gade,gades,gads,gae,gaed,gaen,gaes,gan,gander,ganders,gane,gans,gar,gare,gars,gas,gean,geans,gears,ged,geds,gen,gena,genas,gens,ger,gnar,gnars,grad,grades,grads,gran,grande,grands,grans,gren,grens,nae,naes,nag,nags,nard,nards,nare,nares,nas,nears,ned,neds,neg,negs,nerd,nerds,rad,rade,radge,rads,rag,raged,rages,rags,ran,rand,rands,ranged,ranges,rangs,ras,rase,rased,reads,rean,reans,red,redan,redans,reds,reg,regna,regs,ren,rend,rends,renga,rens,res,rna,sad,sade,sae,sag,sager,san,sander,sane,saned,saner,sanger,sar,sard,sarge,sea,sean,sear,sed,sedan,seg,segar,sen,sena,ser,sera,serang,snag,snar,snare,snared,snead,sned","egginrs|gingers,ginger,rinse,grin,ring,rise,sign,sing,egg,gig,rig,sir|eggs,egis,eng,engs,ens,erg,ergs,ern,erns,ers,gen,gens,ger,gie,gien,gies,gigs,ging,ginge,gings,gins,girn,girns,gis,gren,grens,grig,grigs,grins,gris,grise,igg,iggs,ing,ings,ins,ire,ires,neg,negs,nie,nies,niger,nis,reg,regs,rei,reign,reigns,rein,reins,reis,ren,renig,renigs,rens,res,resign,resin,rigg,riggs,rigs,rin,rine,rines,rings,rins,risen,seg,segni,sei,seir,sen,sengi,ser,serging,serin,sering,sien,sig,signer,sin,sine,singe,singer,sire,siren,snig,sri","aeffgir|giraffe,fair,fear,fire,gear,rage,age,air,are,ear,era,far,fig,fir,rag,rig|aff,afire,ager,areg,arf,eff,erf,erg,fae,fare,feg,fer,feria,fiar,fie,fief,fier,fife,fifer,fra,frae,frag,gae,gaff,gaffe,gaffer,gair,gar,gare,gari,ger,gie,gif,graff,grief,griff,griffe,iff,ire,raff,ragi,rai,ref,reg,rei,reif,ria,rif,rife,riff,riffage","dgnorsu|grounds,ground,round,sound,song,sour,sung,dog,dug,nod,nor,our,rod,rug,run,sod,son,sun,urn|dogs,don,dong,dongs,dons,dor,dors,dos,doun,dour,dso,dugs,dun,dung,dungs,duns,duo,duos,durn,durns,duro,duros,gnu,gnus,god,gods,gon,gons,gor,gos,gourd,gourds,gur,gurn,gurns,gurs,gus,nods,nodus,nog,nogs,nos,nous,nug,nugs,nur,nurd,nurds,nurs,nus,ods,ons,onus,ord,ords,org,orgs,ors,oud,ouds,ourn,ours,ous,rods,rong,rounds,rud,ruds,rugs,rund,runds,rung,rungs,runs,snod,snog,snug,sog,sord,sorn,sou,sud,sudor,sug,sugo,sundog,surd,udo,udon,udons,udos,uds,ugs,undo,undos,ungod,uns,urd,urds,urns,urson","agirstu|guitars,guitar,stair,sugar,rust,star,stir,suit,air,art,gas,gut,its,rag,rat,rig,rug,rut,sag,sat|agist,ags,aguti,airs,airt,airts,ais,ait,aits,aitu,aitus,argus,aris,ars,arti,artis,arts,astir,ats,auris,aurist,gair,gairs,gait,gaits,gar,gari,garis,gars,gart,gast,gat,gats,gau,gaur,gaurs,gaus,girt,girts,gis,gist,git,gits,giust,grat,gratis,gris,grist,grit,grits,guar,guars,gur,gurs,gus,gust,guts,ita,itas,ragi,ragis,rags,ragu,rai,rais,rait,raits,ras,rats,ratu,ratus,ria,rias,rigs,rit,rits,ruga,rugs,rusa,ruts,sai,sair,sar,sari,sati,sau,saut,sig,sir,sit,sitar,situ,sri,stag,staig,stria,strig,sug,sui,sura,sutra,tag,tags,tai,taig,taigs,tais,tar,tars,tarsi,tas,tau,taus,tiar,tiars,tig,tigs,tis,tragi,tragus,trig,trigs,trug,trugs,tsar,tug,tugs,tui,tuis,ugs,ursa,uta,utas,utis,uts","aehmmrs|hammers,hammer,marsh,share,harm,hear,mare,rash,same,seam,are,arm,ash,ear,era,ham,has,her,ram,sea|ahem,ahs,ame,ares,arms,ars,ears,eas,ehs,emma,emmas,ems,eras,erm,ers,hae,haem,haems,haes,hame,hames,hams,hare,harem,harems,hares,harms,hears,hem,hems,herm,herma,herms,hers,hes,hmm,mae,maes,mam,mams,mar,mares,marm,marms,mars,marse,mas,mase,maser,mash,masher,meh,mem,mems,mes,mesa,mesh,rah,rahs,rams,ras,rase,ream,reams,reh,rehs,rem,rems,res,resh,rhea,rheas,sae,sam,sar,sear,ser,sera,sha,sham,shame,shamer,shammer,she,shea,shear,shmear,sma,smarm,smear","aehnpps|happens,happen,shape,heap,pane,snap,span,ape,ash,has,hen,nap,pan,pea,pen,sap,sea,she,spa|ahs,ane,anes,ans,apes,app,apps,apse,ashen,asp,aspen,ean,eans,eas,ehs,ens,epha,ephas,hae,haen,haes,han,hanse,hap,haps,hasp,heaps,hens,hep,heps,hes,hesp,nae,naes,nah,nape,napes,nappe,nappes,naps,nas,neap,neaps,nep,neps,nesh,pah,pahs,panes,pans,pap,pape,papes,paps,pas,pase,pash,pean,peans,peas,peh,pehs,pens,pep,peps,pes,phase,sae,san,sane,sean,sen,sena,sha,shan,shapen,shea,shen,sneap,spae,spane,spean","acehhst|hatches,chase,chest,hatch,teach,ache,case,cash,cast,chat,each,east,heat,seat,ace,act,ash,ate,cat,eat|aces,ach,aches,acts,aesc,ahs,ashet,ates,ats,caste,cate,cates,cats,cesta,cha,chas,chaste,chats,che,cheat,cheats,chetah,chetahs,cheth,cheths,eas,eath,eats,ech,echt,ehs,est,eta,etas,etch,eth,eths,hae,haes,haet,haets,hah,hahs,has,hash,hast,haste,hat,hath,hats,heath,heaths,heats,hech,heh,hehs,hes,hest,het,heth,heths,hets,sac,sachet,sae,sat,sate,scat,scath,scathe,sceat,sea,sec,sech,sect,set,seta,sha,shah,shat,she,shea,sheath,shet,shh,tace,taces,tach,tache,taches,tachs,tae,taes,tas,tase,tash,tea,teas,tec,tech,techs,tecs,tes,thae,the,theca","eehlmst|helmets,helmet,sheet,steel,these,else,heel,helm,meet,melt,seem,stem,them,elm,let,met,see,set,she,the|eel,eels,ehs,elms,els,elt,elts,eme,emes,ems,ese,est,eth,ethe,eths,heels,hele,heles,helms,hem,heme,hemes,hems,hes,hest,het,hete,hets,html,lee,lees,leet,leets,leme,lemes,les,lest,lethe,lethes,lets,mee,mees,meets,meh,mel,mels,melts,mes,mese,mesel,mesh,mete,metes,meths,mets,seel,sel,sele,seme,sheel,shet,slee,sleet,smee,smeeth,smelt,stee,steem,stele,steme,tee,teel,teels,teem,teems,tees,tel,tele,teles,telesm,tels,teme,temes,tems,temse,tes,thee,theme,themes","adhiloy|holiday,daily,dial,hail,hold,lady,laid,load,aid,day,had,hay,hid,lad,lay,lid,oil,old|ado,ahi,ahold,ahoy,ail,alod,dah,dahl,dal,dali,dhal,dhol,diol,diya,doh,doily,dol,dolia,doy,haily,halid,halo,haloid,hao,hila,hild,hiya,hoa,hod,hoi,holy,hoy,hoya,hyaloid,hyla,hyoid,hyoidal,idly,idol,idola,idyl,lah,lido,lod,loid,loy,oda,odah,odal,odyl,ohia,oily,oldy,olid,yad,yah,yald,yid,yod,yodh,yold","adilnss|islands,island,nails,snail,dial,laid,land,said,sail,sand,slid,aid,and,lad,lid,sad|ads,aids,ail,ails,ain,ains,ais,als,ands,ani,anil,anils,anis,ans,dais,dal,dali,dalis,dals,dan,dans,das,dials,din,dins,dis,disa,disas,diss,dna,ids,ins,lads,lain,lands,las,lass,lassi,lias,lids,lin,lind,linds,lins,lis,nail,nas,nid,nidal,nids,nil,nils,nis,sadi,sadis,sads,sai,saids,sails,sain,sains,sais,sal,sals,san,sands,sans,sasin,sial,sials,sida,sidas,sild,silds,sin,sind,sinds,sins,sis,sisal,slain,snails","acejkst|jackets,jacket,skate,stack,cake,case,cast,east,jest,sake,seat,take,task,ace,act,ask,ate,cat,eat,jet|aces,acts,aesc,ake,akes,ates,ats,cakes,cask,casket,caste,cate,cates,cats,cesta,eas,eats,est,eta,etas,jack,jacks,jak,jake,jakes,jakest,jaks,jeat,jeats,jets,kae,kaes,kas,kat,kats,kea,keas,kest,ket,keta,ketas,kets,sac,sack,sae,sat,sate,scat,sceat,sea,sec,sect,sekt,set,seta,ska,skat,sket,stake,steak,tace,taces,tack,tacks,tae,taes,taj,tajes,tak,takes,taks,tas,tase,tea,teak,teaks,teas,tec,tecs,tes,tsk","egjlnsu|jungles,jungle,glue,lens,lung,sung,gel,jug,leg,sun,use|els,eng,engs,ens,gels,gen,gens,genu,genus,gju,gjus,glen,glens,glues,gnu,gnus,gue,gues,gul,gule,gules,guls,gunsel,gus,gusle,jeu,jugs,jun,jus,legs,leng,lengs,les,leu,lues,lug,luge,luges,lugs,lun,lune,lunes,lunge,lunges,lungs,luns,neg,negs,negus,nug,nugs,nus,seg,sel,sen,slue,slug,slung,snug,sue,sug,ugs,ule,ules,uns","cehiknt|kitchen,thick,think,chin,hike,hint,inch,kite,knit,neck,nice,then,thin,tick,hen,hit,ice,ink,kin,kit|cent,che,chi,chik,chine,chint,chit,cine,cit,cite,ech,echt,eik,etch,eth,ethic,ethnic,etic,heck,hent,het,hic,hick,hie,hin,ich,ick,itch,ken,kench,kent,ket,ketch,khet,khi,kine,kith,kithe,nek,net,niche,nicht,nick,nie,nit,nite,nth,tec,tech,tein,ten,tench,the,theic,thein,thicken,thine,tic,tice,tich,tie,tik,tike,tin,tine,tink","eiknstt|kittens,kitten,kite,knit,nest,sent,sink,site,skin,tent,test,ink,its,kin,kit,net,set,sit,ski,ten|eik,eiks,ens,est,ettin,inks,ins,inset,ken,kens,kent,kents,kest,ket,kets,kine,kines,kins,kis,kist,kites,kits,knits,neist,nek,neks,nets,nett,netts,nie,nies,nis,nit,nite,nites,nits,sei,seik,sekt,sen,senti,sett,sien,sik,sike,sin,sine,sitten,skein,sken,sket,skint,skit,skite,snit,stein,sten,stent,stet,stie,stink,stint,tein,teins,tens,tents,tes,tet,tets,tie,ties,tik,tike,tikes,tin,tine,tines,tink,tinks,tins,tint,tints,tis,tite,tsk","addelrs|ladders,ladder,saddle,dared,laser,dare,deal,dear,lead,read,real,sale,seal,sled,add,are,dad,ear,era,lad|adder,adders,addle,addles,adds,ads,alder,alders,ale,ales,als,ard,ards,ared,ares,arle,arles,ars,arsed,dads,dae,daes,dal,dale,dales,dals,dares,das,deads,deals,dears,dedal,del,dels,drad,dread,dreads,eard,eards,earl,earls,ears,eas,eds,eld,elds,els,eras,ers,lade,laded,lader,laders,lades,lads,laer,laers,lar,lard,larded,lards,lare,lares,lars,las,lase,lased,lea,leads,lear,lears,leas,led,les,rad,raddle,raddles,rade,rads,rale,rales,ras,rase,rased,readd,readds,reads,reals,red,redd,redds,reds,res,sad,sadder,saddler,sade,sae,sal,sar,sard,sardel,sea,sear,sed,sel,seld,ser,sera,seral,slade,slae","abilrry|library,rail,air,bar,bay,lab,lay,ray,rib|ably,abri,aby,ail,airy,alb,arb,aril,ary,aryl,bail,bal,barry,bialy,birl,birr,blay,brail,bray,briar,briary,brr,byrl,lair,lairy,lar,lari,liar,lib,libra,lira,lyra,rabi,rai,ria,rial,riba,riyal,rya,ryal,yar,yarr,yirr","adilrsz|lizards,lizard,dial,laid,raid,rail,said,sail,slid,aid,air,lad,lid,rid,sad,sir|ads,adz,aids,ail,ails,airs,ais,als,ard,ards,arid,aril,arils,aris,ars,dais,dal,dali,dalis,dals,dari,daris,das,dials,dirl,dirls,dis,disa,drail,drails,ids,izar,izard,izards,izars,lads,lair,laird,lairds,lairs,lar,lard,lards,lari,laris,lars,las,liar,liard,liards,liars,lias,lidar,lidars,lids,lira,liras,lis,rad,rads,rai,raids,rails,rais,ras,ria,riad,rial,rials,rias,rids,riz,riza,rizas,sadi,sai,sair,sal,sar,sard,sari,saz,sial,sida,sild,sizar,sri,zari,zas,zila,zilas","cehlnsu|lunches,lunch,uncle,clue,lens,such,cue,hen,hue,she,sun,use|cel,cels,cens,che,chuse,clues,cues,cush,ech,ecu,ecus,ehs,els,ens,hens,hes,hues,hule,hules,hun,huns,les,leu,leuch,luce,luces,lues,lun,lune,lunes,luns,lush,nesh,nus,schul,schuln,scul,sec,sech,sel,sen,shen,shul,shule,shuln,shun,slue,sue,ule,ules,unce,unces,uncles,uns","acehimn|machine,chain,mince,ache,came,cane,chin,each,inch,main,mean,mice,mine,name,nice,ace,aim,can,ham,hen|ach,acme,acne,ahem,ahi,ain,aine,ame,amen,ami,amice,amie,amin,amine,amnic,ance,ane,anemic,ani,anime,cain,cam,cami,caneh,cha,chai,chaine,cham,che,chem,chi,chia,chime,china,chine,cine,cinema,ean,ech,eina,emic,hae,haem,haemic,haemin,haen,hain,hame,han,hance,hem,hemic,hemin,hemina,hic,hie,him,hin,ice,iceman,ich,mac,mace,mach,mache,mae,man,manche,mane,maneh,mani,manic,mech,meh,mein,men,mic,mica,mich,miche,mien,miha,mina,minae,mna,nach,nache,nae,nah,nam,nema,niche,nie,nim","acehmrs|marches,arches,charm,chase,crash,cream,march,marsh,reach,scare,share,ache,acre,arch,came,care,case,cash,each,harm|ace,acer,acers,aces,ach,aches,acme,acmes,acres,aesc,ahem,ahs,ame,arc,arcs,are,ares,arm,arms,ars,ash,cam,cames,cams,car,cares,cars,carse,cha,cham,chams,char,chare,chares,charms,chars,chas,chaser,chasm,che,chem,chems,cher,cram,crame,crams,creams,crem,crems,ear,ears,eas,ech,ehs,emacs,ems,era,eras,erm,ers,escar,eschar,hae,haem,haems,haes,ham,hame,hames,hams,hare,harem,harems,hares,harms,has,hear,hears,hem,hems,her,herm,herma,herms,hers,hes,mac,mace,macer,macers,maces,mach,mache,macher,machers,maches,machs,macs,mae,maes,mar,marc,marcs,mare,mares,mars,marse,mas,mase,maser,mash,masher,mech,mechs,meh,merc,merch,mercs,mes,mesa,mesarch,mesh,race,races,rach,rache,rah,rahs,ram,rams,ras,rase,rash,ream,reams,rec,recs,reh,rehs,rem,rems,res,resh,rhea,rheas,sac,sachem,sacre,sae,sam,same,samech,sar,scam,scar,schema,schmear,scram,scream,sea,seam,sear,search,sec,sech,ser,sera,serac,sha,sham,shame,shamer,she,shea,shear,shmear,sma,smear","aekmrst|markets,market,maker,skate,smart,steam,east,make,mare,mark,mask,mast,mate,meat,rake,rate,rest,sake,same,seam|ake,akes,ame,are,ares,aret,arets,ark,arks,arm,armet,armets,arms,ars,art,arts,ask,asker,aster,ate,ates,ats,ear,ears,earst,eas,eat,eats,ems,era,eras,erk,erks,erm,ers,erst,eskar,est,eta,etas,kae,kaes,kam,kame,kames,karst,kart,karts,kas,kat,kats,kea,keas,kerma,kesar,kest,ket,keta,ketas,kets,ksar,mae,maes,mak,makers,makes,maks,mar,mares,marks,mars,marse,mart,marts,mas,mase,maser,masker,master,mat,mater,maters,mates,matres,mats,meats,merk,merks,mes,mesa,met,meta,mets,rakes,ram,ramet,ramets,rams,ras,rase,rat,rates,rats,reak,reaks,ream,reams,reast,rem,rems,res,resat,ret,rets,sae,saker,sam,samek,sar,sark,sat,sate,satem,sea,sear,seat,sekt,ser,sera,serk,set,seta,ska,skart,skat,skater,sker,sket,sma,smear,smerk,stake,staker,star,stare,stark,steak,stem,strae,strake,streak,stream,tae,taes,tak,take,taker,takers,takes,taks,tam,tame,tamer,tamers,tames,tams,tar,tare,tares,tars,tas,tase,taser,task,tasker,tea,teak,teaks,team,teams,tear,tears,teas,tems,teras,term,terms,tes,tram,trams,trek,treks,trem,trema,trems,tres,tsar,tsk","aehmrss|marshes,rashes,ashes,marsh,share,harm,hear,mare,mess,rash,same,seam,are,arm,ash,ear,era,ham,has,her|ahem,ahs,ame,ares,arms,ars,arses,ears,eas,ehs,ems,eras,erm,ers,ess,hae,haem,haems,haes,hame,hames,hams,hare,harem,harems,hares,harms,hass,hears,hem,hems,herm,herma,herms,hers,hes,mae,maes,mar,mares,mars,marse,marses,mas,mase,maser,masers,mases,mash,masher,mashers,mashes,mass,masse,meh,mes,mesa,mesas,mesh,rah,rahs,ram,rams,ras,rase,rases,rasse,ream,reams,reh,rehs,rem,rems,res,resh,rhea,rheas,sae,sam,sames,sams,sar,sars,sash,sea,seams,sear,sears,seas,ser,sera,sers,sesh,sha,sham,shame,shamer,shames,shams,shares,she,shea,shear,shears,sheas,shes,shmear,shmears,sma,smash,smasher,smear,smears","acehmst|matches,chase,chest,match,steam,teach,ache,came,case,cash,cast,chat,each,east,heat,mast,mate,math,meat,same|ace,aces,ach,aches,acme,acmes,act,acts,aesc,ahem,ahs,ame,ash,ashet,ate,ates,ats,cam,cames,cams,caste,cat,cate,cates,cats,cesta,cha,cham,chams,chas,chasm,chaste,chats,che,cheat,cheats,chem,chems,eas,eat,eath,eats,ech,echt,ehs,emacs,ems,est,eta,etas,etch,eth,eths,hae,haem,haems,haes,haet,haets,ham,hame,hames,hams,has,hast,haste,hat,hats,heats,hem,hems,hes,hest,het,hets,mac,mace,maces,mach,mache,maches,machs,macs,mae,maes,mas,mase,mash,mat,mates,maths,mats,meats,mech,mechs,meh,mes,mesa,mesh,met,meta,meths,mets,sac,sachem,sachet,sae,sam,samech,sat,sate,satem,scam,scat,scath,scathe,sceat,schema,sea,seam,seat,sec,sech,sect,set,seta,sha,sham,shame,shat,she,shea,shet,sma,smatch,smeath,stem,tace,taces,tach,tache,taches,tachs,tae,taes,tam,tame,tames,tams,tas,tase,tash,tea,team,teams,teas,tec,tech,techs,tecs,tems,tes,thae,the,theca,them,thema","ddeilms|middles,middle,slide,smile,dime,lime,mild,side,sled,slid,slim,did,dim,elm,led,lid,lie|dei,deid,deids,deil,deils,deism,del,deli,delis,dels,desi,desmid,diel,dimes,dims,dis,disme,eds,eild,eilds,eld,elds,elms,els,ems,ide,idem,ides,idle,idled,idles,ids,isle,isled,ism,lei,leis,les,lids,lied,lies,limed,limes,lis,med,meds,mel,meld,melds,mels,mes,mid,mids,mil,milded,milds,mile,miles,mils,mis,mise,misled,sed,sei,seil,sel,seld,semi,sided,sidle,sidled,sild,sile,sim,slime,slimed,smiled","eimnstu|minutes,minute,item,menu,mine,mint,mist,must,nest,sent,site,stem,suit,time,tune,unit,its,men,met,net|emit,emits,ems,emu,emus,ens,est,etui,etuis,ins,inset,intuse,inust,ism,items,mein,meins,meint,ment,menus,mes,metis,mets,meu,meus,mien,miens,mines,mints,minuet,minuets,minus,mis,mise,mistune,mite,mites,mun,muni,munis,muns,munt,munts,mus,muse,muset,musit,mut,mute,mutes,muti,mutine,mutines,mutis,muts,neist,nets,neum,neums,nie,nies,nim,nims,nis,nit,nite,nites,nits,nus,nut,nuts,sei,semi,sen,senti,set,sien,sim,sin,sine,sit,situ,smit,smite,snit,stein,sten,stie,stim,stime,stum,stun,sue,suent,suet,sui,suint,suite,sum,sumi,sun,tein,teins,tems,ten,tens,tenuis,tes,tie,ties,times,tin,tine,tines,tins,tis,tui,tuis,tuism,tum,tums,tun,tunes,tuns,ums,uni,unis,unite,unites,units,unmet,uns,unset,untie,unties,use,ute,utes,utis,uts","eimnstt|mittens,mitten,item,mine,mint,mist,mitt,nest,sent,site,stem,tent,test,time,its,men,met,net,set,sit|emit,emits,ems,ens,est,ettin,ins,inset,ism,items,mein,meins,meint,ment,mes,metis,mets,mien,miens,mines,mints,mis,mise,mite,mites,mitts,neist,nets,nett,netts,nie,nies,nim,nims,nis,nit,nite,nites,nits,sei,semi,sen,senti,sett,sien,sim,sin,sine,sitten,smit,smite,smitten,snit,stein,sten,stent,stet,stie,stim,stime,stint,tein,teins,tems,ten,tens,tents,tes,tet,tets,tie,ties,times,tin,tine,tines,tins,tint,tints,tis,tite,titmen","ekmnosy|monkeys,monkey,money,smoke,nose,some,key,men,one,sky,son,soy,yes|emo,emos,ems,emys,ens,ensky,eon,eons,esky,ken,keno,kenos,kens,keys,kon,kons,kos,kose,kye,kyes,kyne,meno,mes,meson,moe,moes,moke,mokes,mon,moneys,monk,monks,mons,mony,mos,mose,mosey,mosk,moy,moys,nek,neks,noes,nom,nome,nomes,noms,nos,nosey,nosy,noy,noyes,noys,nye,nyes,nys,oes,oke,okes,omen,omens,oms,ones,ons,ony,ose,oye,oyes,oys,sen,sey,sken,skeo,skymen,smokey,smoky,snoek,sny,snye,soke,soken,som,somy,sone,sye,syen,syke,syn,syne,yen,yens,yesk,yok,yoke,yokes,yoks,yom,yon,yonks","emnorst|monster,stone,store,storm,more,most,nest,nose,note,rent,rest,rose,sent,some,sore,sort,stem,term,tone,torn|emo,emos,ems,enorm,ens,eon,eons,erm,ern,erns,eros,ers,erst,est,estro,men,meno,ment,mento,mentor,mentors,mentos,mes,meson,mesto,met,metro,metros,mets,moe,moes,mon,moner,mons,monte,montes,mor,mores,morn,morne,morns,mors,morse,mort,morts,mos,mose,moste,mot,mote,motes,mots,nerts,nestor,net,nets,noes,nom,nome,nomes,noms,nor,norm,norms,nos,noser,not,noter,noters,notes,oes,omen,omens,omer,omers,oms,one,oner,oners,ones,ons,onset,onst,ore,ores,ors,ort,orts,ose,rem,rems,ren,reno,renos,rens,rents,reo,reos,res,resto,ret,rets,roe,roes,rom,roms,rone,rones,ront,ronts,roset,rost,rot,rote,rotes,rots,sen,senor,ser,sermon,seron,set,seton,smore,smote,snore,snort,snot,som,son,sone,sorn,sot,sten,steno,stern,tems,ten,tenor,tenors,tens,tensor,terms,tern,terns,tes,toe,toes,tom,tome,tomes,toms,ton,toner,toners,tones,tons,tor,tore,tores,tors,torse,tose,trem,trems,tres,tron,trone,trones,trons","gimnnor|morning,minor,grin,iron,ring,inn,ion,nor,rig,rim|ginn,gio,girn,giro,giron,gon,gor,gori,gorm,grim,groin,ing,ingo,inro,mig,mignon,ming,mino,mir,miro,mog,moi,mon,mong,mor,morn,nim,nog,noir,nom,non,nong,noni,nori,norm,org,rin,roin,rom,rong,ronin","ehmorst|mothers,mother,horse,shore,short,store,storm,those,hero,home,hose,host,more,most,moth,rest,rose,shoe,some,sore|ehs,emo,emos,ems,erm,eros,ers,erst,est,estro,eth,ethos,eths,hem,hems,her,herm,herms,heros,hers,hes,hest,het,hets,hoe,hoer,hoers,hoes,hom,homer,homers,homes,homs,hore,hors,horst,horste,hos,hoser,hot,hote,hots,meh,mes,mesh,mesto,met,metho,meths,metro,metros,mets,mho,mhos,moe,moes,mohr,mohrs,mor,mores,mors,morse,mort,morts,mos,mose,mosh,mosher,moste,mot,mote,motes,moths,mots,oes,ohm,ohms,ohs,omer,omers,oms,ore,ores,ors,ort,orts,ose,other,others,reh,rehs,rem,rems,reo,reos,res,resh,reshot,resto,ret,rets,rho,rhos,roe,roes,rom,roms,roset,rost,rot,rote,rotes,rots,ser,set,she,shero,shet,shmo,shmoe,sho,shoer,shote,smore,smote,smother,soh,som,sort,sot,soth,stem,tehr,tehrs,tems,term,terms,tes,the,them,therm,thermos,therms,tho,thro,throe,throes,toe,toes,tom,tome,tomes,toms,tor,tore,tores,tors,torse,tose,tosh,tosher,trem,trems,tres","aenrstu|natures,nature,nurse,aunt,earn,east,near,neat,nest,rate,rent,rest,rust,seat,sent,star,sure,tear,true,tuna|ane,anes,ans,ant,ante,antes,antre,antres,ants,are,ares,aret,arets,arnut,ars,art,arts,aster,astern,astun,ate,ates,ats,aue,aune,aunes,aunter,aunts,aures,ean,eans,ear,earns,ears,earst,eas,eat,eats,eau,eaus,ens,era,eras,ern,erns,ers,erst,est,eta,etas,etna,etnas,nae,naes,nare,nares,nas,nasute,nat,nates,nats,nears,neats,nerts,net,nets,nur,nurs,nus,nut,nuts,ran,rant,rants,ras,rase,rat,rates,rats,ratu,ratus,raun,rauns,rean,reans,reast,ren,rens,rents,res,resat,ret,rets,rna,rue,rues,run,rune,runes,runs,runt,runts,rusa,ruse,rut,ruts,sae,san,sane,saner,sant,santur,sar,sat,sate,saturn,sau,saunt,saunter,saut,saute,sea,sean,sear,sen,sena,ser,sera,set,seta,snar,snare,stane,stare,starn,stean,sten,stern,sterna,strae,stun,sture,sue,suent,suer,suet,sun,sura,sutra,tae,taes,tan,tane,tans,tar,tare,tares,tarn,tarns,tars,tas,tase,taser,tau,taus,tea,tears,teas,ten,tens,teras,tern,terns,tes,trans,tres,trues,tsar,tuan,tuans,tun,tunas,tune,tuner,tuners,tunes,tuns,turn,turns,unrate,unrest,uns,unseat,unset,urase,urate,urates,ure,urea,ureas,urena,ures,urn,urns,ursa,ursae,use,user,usnea,uta,utas,ute,utes,uts","ghinnot|nothing,night,thing,hint,into,thin,hit,hog,hot,inn,ion,not,tin,ton|ghi,ginn,gio,git,gon,got,goth,hin,hing,hoi,hon,hong,hongi,honing,ing,ingo,ingot,nigh,ninth,nit,niton,nog,noh,noint,non,nong,noni,noting,nth,ohing,oint,thig,thio,tho,thon,tig,tignon,tigon,ting,tog,tong,toning","bemnrsu|numbers,number,nurse,burn,menu,sure,user,bun,bus,men,rub,run,sub,sum,sun,urn,use|ben,bens,berm,berms,bes,bren,brens,bru,brume,brumes,brus,bum,bums,buns,bur,burns,burs,burse,busmen,embus,ems,emu,emus,ens,erm,ern,erns,ers,menus,merus,mes,meu,meus,mun,muns,mure,mures,mus,muse,muser,neb,nebs,neum,neums,nub,nubs,numb,numbs,nur,nurs,nus,reb,rebs,rebus,rem,rems,ren,rens,res,rube,rubes,rubs,rue,rues,rume,rumen,rumens,rumes,rums,rune,runes,runs,ruse,sebum,sen,ser,serum,smur,sneb,snub,suber,sue,suer,umbe,umber,umbers,umbre,ums,unbe,uns,urb,urbs,ure,ures,urns","coopstu|octopus,scoop,scout,cost,post,soup,spot,stop,cot,cup,cut,opt,out,pot,put,too,top|coo,coop,coops,coopt,coopts,coos,coost,coot,coots,cop,copout,copouts,cops,cos,cots,coup,coups,cups,cusp,cuts,oop,oops,oos,oot,oots,ops,opts,opus,ous,oust,outs,poco,poo,poos,poot,poots,pos,pots,pout,pouts,pst,pus,puts,scoot,scop,scot,scoup,scup,scut,soc,soop,soot,sop,sot,sou,sout,spout,stoop,stoup,sup,toc,toco,tocos,tocs,topo,topos,tops,tup,tups,upo,ups,uts","aegnors|oranges,orange,anger,range,earn,gear,goes,gone,near,nose,rage,rang,rose,sage,sang,song,sore,age,ago,are|aeon,aeons,aero,aeros,agen,ager,agers,ages,agon,agone,agones,agons,agro,agros,ags,ane,anes,angers,ans,areg,ares,argon,argons,arose,ars,arseno,arson,ean,eans,ear,earns,ears,eas,ego,egos,eng,engs,ens,eoan,eon,eons,era,eras,erg,ergo,ergon,ergos,ergs,ern,erns,eros,ers,gae,gaen,gaes,gan,gane,gans,gar,gare,gars,gas,gean,geans,gears,geason,gen,gena,genas,genoa,genoas,genro,genros,gens,geo,geos,ger,gnar,gnars,goa,goas,goe,goer,goers,gon,goner,goners,gons,gor,gora,goras,gores,gorse,gos,gran,grans,gren,grens,groan,groans,grone,nae,naes,nag,nagor,nags,naos,nare,nares,nas,nears,neg,negs,noes,nog,nogs,nor,nos,noser,oar,oars,oes,ogre,ogres,onager,onagers,one,oner,oners,ones,ons,ora,orang,orangs,ore,ores,org,organ,organs,orgs,ors,osar,ose,rag,rages,rags,ran,ranges,rangs,ras,rase,rean,reans,reason,reg,regna,rego,regos,regs,ren,renga,reno,renos,rens,reo,reos,res,rna,roan,roans,roe,roes,rone,rones,rong,sae,sag,sager,sago,san,sane,saner,sanger,sango,sar,sarge,sargo,sarong,sea,sean,sear,seg,segar,segno,sego,sen,sena,senor,senora,ser,sera,serang,seron,snag,snar,snare,snog,snore,soar,sog,soger,son,sonar,sone,sora,sorn","aaceknp|pancake,cake,cane,cape,neck,pace,pack,pane,peak,peck,ace,ape,can,cap,nap,pan,pea,pen|acne,aka,ake,ana,ance,ane,apace,apeak,apnea,caa,canape,capa,cep,ean,kaa,kae,kan,kana,kane,kapa,kea,ken,kep,knap,nae,napa,nape,neap,nek,nep,paan,pac,paca,paean,pak,pance,pean,pec,pecan,pekan,penk","aenprst|parents,parent,spare,spent,earn,east,near,neat,nest,pane,part,past,pear,pest,rate,rent,rest,seat,sent,snap|ane,anes,ans,ant,ante,antes,antre,antres,ants,ape,aper,apers,apert,apes,apres,apse,apt,apter,apts,are,ares,aret,arets,arpen,arpens,arpent,arpents,ars,art,arts,asp,aspen,asper,aster,astern,ate,ates,ats,ean,eans,ear,earns,ears,earst,eas,eat,eats,enrapt,ens,entrap,entraps,era,eras,ern,erns,ers,erst,est,eta,etas,etna,etnas,nae,naes,nap,nape,napes,naps,nare,nares,nas,nat,nates,nats,neap,neaps,nears,neats,nep,neps,nerts,net,nets,pan,panes,pans,pant,panter,pants,par,pare,paren,parens,pares,pars,parse,parts,pas,pase,paste,paster,pastern,pat,pate,paten,patens,pater,paters,pates,pats,pea,pean,peans,pears,peart,peas,peat,peats,pen,pens,pent,pents,per,pern,perns,pert,perts,pes,pet,petar,pets,prase,prat,prate,prates,prats,pre,presa,prest,pst,ran,rant,rants,rap,raps,rapt,ras,rase,rasp,rat,rates,rats,rean,reans,reap,reaps,reast,ren,rens,rents,rep,repast,reps,res,resat,ret,rets,rna,sae,san,sane,saner,sant,sap,sar,sat,sate,sea,sean,sear,sen,sena,sept,septa,ser,sera,set,seta,snar,snare,sneap,spa,spae,spaer,span,spane,spar,spart,spat,spate,spean,spear,speat,spet,sprat,sprent,stane,stap,star,stare,starn,stean,sten,step,stern,sterna,strae,strap,strep,tae,taes,tan,tane,tans,tap,tape,tapen,taper,tapers,tapes,taps,tar,tare,tares,tarn,tarns,tarp,tarps,tars,tas,tase,taser,tea,tear,tears,teas,ten,tens,tepa,tepas,teras,tern,terns,tes,trans,trap,trape,trapes,traps,trepan,trepans,tres,tsar","aoprrst|parrots,parrot,roast,sport,part,past,port,post,roar,soap,sort,spot,star,stop,trap,apt,art,oar,oat,opt|apo,aport,apos,apso,apts,ars,arts,asp,aspro,atop,ats,oars,oast,oats,opa,opas,ops,opts,ora,orra,ors,ort,orts,osar,par,parr,parrs,pars,parts,pas,pastor,pat,pats,poa,poas,porta,ports,pos,pot,pots,prao,praos,prat,prats,pro,proa,proas,pros,prost,psora,pst,rap,raps,rapt,raptor,raptors,ras,rasp,rat,rato,ratos,rats,roars,rort,rorts,rost,rostra,rot,rota,rotas,rots,sap,sapor,sar,sartor,sat,soar,sop,sopra,sora,sorra,sorta,sot,spa,spar,spart,spat,sprat,stap,stoa,strap,strop,tao,taos,tap,taps,tar,taro,taros,tarp,tarps,tars,tas,top,tops,tor,tora,toras,torr,torrs,tors,tosa,traps,trop,tsar","acehpst|patches,chase,cheap,chest,patch,peach,shape,space,teach,ache,cape,case,cash,cast,chat,each,east,heap,heat,pace|ace,aces,ach,aches,act,acts,aesc,ahs,ape,apes,apse,apt,apts,ash,ashet,asp,aspect,ate,ates,ats,cap,capes,caph,caphs,caps,caste,cat,cate,cates,cats,cep,ceps,cesta,cha,chap,chape,chapes,chaps,chapt,chas,chaste,chats,che,cheaps,cheat,cheats,eas,eat,eath,eats,ech,echt,ehs,epact,epacts,epha,ephas,est,eta,etas,etch,eth,eths,hae,haes,haet,haets,hap,haps,has,hasp,hast,haste,hat,hats,heaps,heats,hep,hepcat,hepcats,heps,hept,hes,hesp,hest,het,hets,pac,paces,pacs,pact,pacts,pah,pahs,pas,pase,pash,past,paste,pat,pate,pates,path,paths,pats,pea,peas,peat,peats,pec,pech,pechs,pecs,peh,pehs,pes,pest,pet,pets,phase,phat,pht,pst,sac,sachet,sae,sap,sat,sate,scape,scat,scath,scathe,sceat,sea,seat,sec,sech,sect,sept,septa,set,seta,sha,shat,she,shea,shet,spa,spae,spat,spate,spathe,speat,spec,spect,spet,stap,staph,step,tace,taces,tach,tache,taches,tachs,tae,taes,tap,tape,tapes,taps,tas,tase,tash,tea,teas,tec,tech,techs,tecs,tepa,tepas,tes,thae,the,theca,thesp","aceehps|peaches,chase,cheap,peace,peach,shape,sheep,space,ache,cape,case,cash,each,ease,heap,pace,ace,ape,ash,cap|aces,ach,aches,aesc,ahs,apes,apse,asp,capeesh,capes,caph,caphs,caps,cease,cee,cees,cep,cepe,cepes,ceps,cha,chap,chape,chapes,chaps,chas,che,cheaps,cheep,cheeps,eas,ech,eche,eches,eech,ehs,epha,ephas,escape,ese,hae,haes,hap,haps,has,hasp,heaps,hep,heps,hes,hesp,pac,paces,pacs,pah,pahs,pas,pase,pash,pea,peaces,peas,pease,pec,pech,pechs,pecs,pee,pees,peh,pehs,pes,phase,sac,sae,sap,scape,sea,sec,sech,see,seep,sha,she,shea,spa,spae,spahee,spec,speech","accekop|peacock,cake,cape,cope,pace,pack,peak,peck,ace,ape,cap,oak,pea|acock,ake,apo,cack,capo,ceca,cep,coca,coke,cop,copeck,ecco,eco,kae,kea,kep,koa,kop,oca,oka,oke,opa,ope,pac,paco,pak,pec,poa,pock,poke","ceilnps|pencils,pencil,since,slice,spice,clip,lens,line,nice,pile,pine,slip,spin,ice,lie,lip,nip,pen,pie,pin|ceil,ceils,cel,cels,cens,cep,ceps,ciel,ciels,cine,cines,cis,clies,cline,clines,clips,els,elsin,ens,epic,epics,ices,incle,ins,isle,lei,leis,lenis,lep,leps,les,lice,lien,liens,lies,lin,lines,lins,lipe,lips,lis,lisp,nep,neps,nie,nies,nil,nils,nips,nis,pec,pecs,pein,peins,pel,pels,peni,pens,pensil,pes,pic,pice,pics,pies,piles,pines,pins,pis,pise,plie,plies,psi,sec,sei,seil,sel,sen,sepic,sic,sice,sien,sile,sin,sine,sip,sipe,slipe,snip,snipe,spec,speil,spie,spiel,spile,spine,spinel,splenic,splice,spline","eginnpu|penguin,nine,pine,inn,nip,peg,pen,pie,pig,pin,pug,pun|eng,ennui,gen,genip,genu,gie,gien,ginn,gip,gnu,gue,guinep,gup,ing,neg,nep,nie,nug,nun,pein,peni,penni,ping,piu,pung,uni,unpeg,unpen,unpin","enoprss|persons,person,press,nose,open,pose,rope,rose,sore,nor,one,ore,pen,pro,son|ens,eon,eons,epos,ern,erns,eros,ers,ess,nep,neps,ness,noes,nope,nos,noser,noses,oes,oner,oners,ones,ons,ope,opens,opes,ops,ores,ors,ose,oses,pens,peon,peons,per,pern,perns,pes,peso,pesos,pone,pones,pons,pore,pores,pos,poser,posers,poses,poss,posse,posser,pre,preon,prone,pros,prose,proses,pross,ren,reno,renos,rens,reo,reos,rep,repo,repos,reps,res,roe,roes,rone,rones,ropes,roses,sen,senor,senors,sens,sensor,seps,ser,seron,sers,snore,snores,sone,sones,sons,sop,sops,sores,sorn,sorns,sos,speos,spore,spores","ceiklps|pickles,pickle,slice,spice,clip,like,peck,pick,pile,sick,silk,skip,slip,elk,ice,lie,lip,pie,sip,ski|ceil,ceils,cel,cels,cep,ceps,ciel,ciels,cis,cleik,clies,clips,eik,eiks,elks,els,epic,epics,ices,ick,ickle,icks,ilk,ilks,isle,kelp,kelps,kep,kepi,kepis,keps,kilp,kilps,kip,kipe,kipes,kips,kis,kisel,lei,leis,lek,leks,lep,leps,les,lesk,lice,lick,licks,lies,likes,lipe,lips,lis,lisk,lisp,pec,pecks,pecs,pel,pels,pes,pic,pice,picks,pics,pies,pike,pikes,piles,pis,pise,plie,plies,psi,sec,sei,seik,seil,sel,sepic,sic,sice,sickle,sik,sike,sile,sipe,skelp,skep,slick,slipe,spec,speck,speil,spek,spelk,spick,spie,spiel,spik,spike,spile,splice","ceiprtu|picture,price,cure,cute,pier,pure,rice,ripe,tire,trip,true,cue,cup,cut,ice,pet,pie,pit,put,rip|cep,cert,cire,cit,cite,citer,crept,crip,cripe,crit,cru,crue,cruet,cuit,cuprite,cur,curet,curie,curiet,curite,curt,cuter,cutie,ecru,ecu,epic,eric,eruct,erupt,etic,etui,icer,ire,pec,per,perc,peri,pert,pic,pice,piet,pir,piu,pre,precut,ptui,puce,puer,puir,pur,puri,rec,recit,recti,recut,rei,rep,ret,ript,rit,rite,ruc,rue,rut,tec,tic,tice,tie,tier,tip,trice,tricep,trie,tripe,truce,tui,tup,uptie,ure,ureic,uretic,uric,urite,urp,ute,uteri","illopsw|pillows,pillow,spill,pill,plow,slip,slow,soil,will,ill,lip,low,oil,owl,sip,sow|ills,ios,iso,lilo,lilos,lipo,lipos,lips,lis,lisp,lol,lop,lops,los,lowp,lowps,lows,oils,ois,ops,owls,pills,pis,piso,plows,poi,pois,pol,polis,poll,polls,pols,pos,pow,pows,psi,sill,silo,slop,sol,soli,sop,sowl,sowp,spoil,swill,swop,wills,wis,wisp,wos","cehinps|pinches,inches,pinch,shine,since,spice,chin,chip,inch,nice,pine,ship,spin,hen,hip,his,ice,nip,pen,pie|cens,cep,ceps,che,chi,chine,chines,chins,chinse,chips,chis,cine,cines,cis,ech,ehs,eish,ens,epic,epics,hens,hep,heps,hes,hesp,hic,hie,hies,hin,hins,hips,hisn,ices,ich,iches,ichs,ins,ish,nep,neps,nesh,niche,niches,nie,nies,nips,nis,nish,pec,pech,pechs,pecs,peh,pehs,pein,peins,peni,pens,pes,phenic,phi,phis,pic,pice,pics,pies,pin,pines,pins,pis,pise,pish,psi,sec,sech,sei,sen,sepic,she,shen,shin,sic,sice,sich,sien,sin,sine,sinh,sip,sipe,snip,snipe,spec,sphenic,spie,spine","aelnpst|planets,planet,least,panel,petal,plane,plant,plate,spent,east,lane,last,late,lean,leap,lens,neat,nest,pale,pane|ale,ales,alp,alps,als,alt,alts,ane,anes,ans,ant,ante,antes,ants,ape,apes,apse,apt,apts,asp,aspen,ate,ates,ats,ean,eans,eas,eat,eats,elan,elans,els,elt,elts,ens,est,eta,etas,etna,etnas,lanes,lant,lants,lap,laps,lapse,las,lase,lat,laten,latens,lats,lea,leans,leant,leaps,leapt,leas,leat,leats,lent,lep,leps,lept,lepta,les,lest,let,lets,nae,naes,nap,nape,napes,naps,nas,nat,nates,nats,neal,neals,neap,neaps,neats,nep,neps,net,nets,pal,pales,palest,palet,palets,pals,pan,panels,panes,pans,pant,pants,pas,pase,past,paste,pastel,pat,pate,paten,patens,pates,pats,pea,peal,peals,pean,peans,peas,peat,peats,pel,pela,pelas,pels,pelt,pelta,pelts,pen,penal,pens,pent,pents,pes,pest,pet,petals,pets,plan,planes,plans,plants,plast,plat,platen,platens,plates,plats,plea,pleas,pleat,pleats,plena,pst,sae,sal,sale,salep,salet,salp,salt,san,sane,sant,sap,sat,sate,sea,seal,sean,seat,sel,sen,sena,sent,sepal,sept,septa,septal,set,seta,setal,slae,slane,slant,slap,slat,slate,slept,snap,sneap,spa,spae,spale,spalt,span,spane,spat,spate,speal,spean,speat,spelt,spet,splat,splent,stale,stane,stap,staple,steal,stean,stela,sten,step,tae,tael,taels,taes,tale,tales,tan,tane,tans,tap,tape,tapen,tapes,taps,tas,tase,tea,teal,teals,teas,tel,tela,tels,ten,tens,tepa,tepal,tepals,tepas,tes,tesla","cekopst|pockets,pocket,cope,cost,kept,peck,pest,poet,pose,post,sock,spot,step,stop,cot,opt,pet,pot,set,toe|cep,ceps,coke,cokes,cop,copes,cops,copse,cos,cose,coset,cote,cotes,cots,eco,ecos,epos,escot,est,estoc,estop,kep,keps,kest,ket,keto,kets,kop,kops,kos,kose,oes,oke,okes,ope,opes,ops,opts,ose,pec,pecks,pecs,pes,peso,pesto,pets,pock,pocks,poets,poke,pokes,pos,pote,potes,pots,pst,scop,scope,scot,sec,seco,sect,sekt,sept,skeo,skep,sket,soc,socket,soke,sop,sot,spec,speck,spect,spek,spet,spoke,stock,stoep,stoke,stope,tec,tecs,tes,toc,tock,tocks,tocs,toes,top,tope,topek,topes,tops,tose,tsk","cehoprs|porches,chose,horse,perch,porch,score,shore,chop,cope,core,crop,echo,hero,hope,hose,pose,rope,rose,shoe,shop|cep,ceps,cero,ceros,che,cher,chops,chore,chores,cop,coper,copers,copes,cops,copse,cor,cores,corps,cors,corse,cos,cose,cosh,cosher,crops,ech,echos,eco,ecos,ehs,ephor,ephors,epoch,epochs,epos,eros,ers,hep,heps,her,heros,hers,hes,hesp,hoc,hoe,hoer,hoers,hoes,hop,hoper,hopers,hopes,hops,hore,hors,hos,hoser,och,oche,ocher,ochers,oches,ochre,ochres,oes,ohs,ope,opes,ops,orc,orcs,ore,ores,ors,ose,pec,pech,pechs,pecs,peh,pehs,per,perc,percs,pes,peso,pho,phos,poh,pore,pores,pos,poser,posh,posher,pre,pro,pros,prose,rec,recs,reh,rehs,reo,reos,rep,repo,repos,reps,res,resh,rho,rhos,roc,roch,rocs,roe,roes,ropes,scop,scope,sec,sech,seco,ser,she,shero,sho,shoer,shope,soc,soh,sop,soph,sore,spec,spore","cehopsu|pouches,chose,house,pouch,chop,cope,echo,hope,hose,pose,push,shoe,shop,soup,such,cue,cup,hop,hue,she|cep,ceps,che,chops,chou,chouse,chuse,cop,copes,cops,copse,cos,cose,cosh,coup,coupe,coupes,coups,cues,cups,cush,cusp,ech,echos,eco,ecos,ecu,ecus,ehs,epoch,epochs,epos,hep,heps,hes,hesp,hoc,hocus,hoe,hoes,hopes,hops,hos,hues,hup,hups,huso,och,oche,oches,oes,ohs,ope,opes,ops,opus,ose,ouch,ouche,ouches,ouph,ouphe,ouphes,ouphs,ous,pec,pech,pechs,pecs,peh,pehs,pes,peso,pho,phos,poh,pos,posh,puce,puces,puh,pus,scop,scope,scoup,scup,sec,sech,seco,sho,shope,soc,soh,sop,soph,sou,souce,spec,spue,sue,sup,supe,upo,ups,use","belmopr|problem,bore,mole,more,poem,pole,robe,role,rope,elm,mob,mop,orb,ore,pro,rob|bel,berm,blore,boep,bole,bop,bor,borel,borm,bro,brome,emo,eorl,erm,lep,lerp,lob,lobe,lome,lop,lope,loper,lor,lore,mel,merl,mobe,moble,moe,mol,mope,moper,mor,morel,obe,ole,olm,olpe,omber,ombre,omer,ope,orle,pel,per,perm,pleb,pol,poler,pom,pombe,pome,pore,pre,prem,prob,probe,proem,prole,prom,reb,rebop,rem,reo,rep,repo,roble,roe,rom,romp","ikmnppu|pumpkin,pink,pump,ink,kin,nip,pin,pun,pup|imp,kip,kipp,mink,mun,muni,nim,nimp,pinup,pip,piu,pium,punk,ump,uni","abbirst|rabbits,rabbit,stair,bait,star,stir,air,art,bar,bat,bib,bit,its,rat,rib,sat,sir,sit,tab,tar|abb,abbs,abri,abris,abs,absit,airs,airt,airts,ais,ait,aits,arb,arbs,aris,ars,arti,artis,arts,astir,ats,baits,barb,barbs,bars,bas,bast,bats,bias,bibs,bis,bist,bits,brast,brat,brats,bris,brit,brits,isba,ita,itas,rabbi,rabbis,rabi,rabis,rai,rais,rait,raits,ras,rats,ria,rias,riba,ribas,ribs,rit,rits,sab,sabir,sai,sair,sar,sari,sati,sib,sibb,sitar,sri,stria,tabbis,tabi,tabis,tabs,tai,tais,tars,tarsi,tas,tiar,tiars,tis,tsar","abinorw|rainbow,brain,brown,robin,barn,boar,born,brow,iron,rain,warn,air,ban,bar,bin,bow,ion,nab,nor,now|abo,aborn,abri,abrin,ain,airn,ani,anow,arb,arow,awn,bairn,bani,baron,bawn,bawr,bio,biro,boa,boi,bon,bona,bor,bora,bowr,bran,braw,brawn,brin,brio,bro,inorb,inro,nabi,naoi,naw,nib,nob,noir,nori,noria,oar,oba,obi,obia,ora,orb,own,rabi,rai,raion,ran,rani,raw,rawin,rawn,ria,rib,riba,rin,rna,roan,rob,roin,row,rowan,wab,wai,wain,wair,wan,war,warb,win,won,worn","acehnrs|ranches,arches,chase,crane,crash,ranch,reach,scare,share,ache,acre,arch,cane,care,case,cash,each,earn,hear,near|ace,acer,acers,aces,ach,aches,acne,acnes,acres,aesc,ahs,ance,ane,anes,ans,arc,arcs,are,ares,ars,ash,ashen,can,caneh,caner,caners,canes,cans,car,cares,carn,carns,cars,carse,casern,cens,cha,char,chare,chares,chars,chas,chaser,che,cher,cran,cranes,crans,crena,ean,eans,ear,earns,ears,eas,ech,ehs,enarch,encash,ens,era,eras,ern,erns,ers,escar,eschar,hae,haen,haes,han,hance,hances,hanse,hare,hares,harn,harns,has,hears,hen,hens,her,hern,herns,hers,hes,nach,nache,naches,nacre,nacres,nae,naes,nah,narc,narcs,nare,nares,nas,nears,nesh,race,races,rach,rache,rah,rahs,ran,rance,rances,ras,rase,rash,rean,reans,rec,recs,reh,rehs,ren,rens,res,resh,rhea,rheas,rna,sac,sacre,sae,san,sane,saner,sar,scan,scar,scena,scran,sea,sean,sear,search,sec,sech,sen,sena,ser,sera,serac,sha,shan,sharn,she,shea,shear,shen,snar,snare","aceehrs|reaches,arches,chase,cheer,crash,reach,scare,share,ache,acre,arch,care,case,cash,each,ease,hear,here,race,rash|ace,acer,acers,aces,ach,aches,acres,aesc,ahs,arc,arcs,are,ares,ars,ash,car,cares,cars,carse,cease,cee,cees,cere,ceres,cha,char,chare,chares,chars,chas,chaser,che,cheers,cher,crease,cree,crees,creesh,ear,ears,eas,easer,ech,eche,eches,eech,ehs,era,eras,erase,ere,eres,ers,escar,eschar,ese,hae,haeres,haes,hare,hares,has,hears,hearse,her,heres,hers,herse,hes,races,rach,rache,rah,rahs,ras,rase,rec,recs,ree,reech,rees,reh,rehs,res,resh,rhea,rheas,sac,sacre,sae,sar,saree,scar,scree,sea,sear,searce,search,sec,sech,see,seer,ser,sera,serac,sere,sha,she,shea,shear,sheer,shere","aeelrsx|relaxes,laser,relax,ease,else,real,sale,seal,are,axe,ear,era,sea,see|ale,alee,ales,als,ares,arle,arles,ars,axel,axels,axes,axle,axles,eale,eales,earl,earls,ears,eas,easel,easer,eel,eels,els,eras,erase,ere,eres,ers,ese,exes,laer,laers,lar,lare,laree,larees,lares,lars,las,lase,lax,laxer,laxes,lea,lear,lears,leas,lease,leaser,lee,leer,leers,lees,lere,leres,les,lex,lexes,rale,rales,ras,rase,rax,raxes,reales,reals,ree,reel,reels,rees,res,resale,reseal,rex,rexes,sae,sal,sar,saree,sax,saxe,sealer,sear,seel,seer,sel,sele,ser,sera,seral,sere,sexer,slae,slee,sleer","enrrstu|returns,return,nurse,nest,rent,rest,rust,sent,sure,true,tune,turn,user,net,nut,run,rut,set,sun,ten|ens,ern,erns,err,errs,ers,erst,est,nerts,nets,nur,nurr,nurrs,nurs,nurser,nus,nuts,ren,rens,rents,rerun,reruns,res,ret,rets,rue,ruer,ruers,rues,rune,runes,runs,runt,runts,ruse,ruts,sen,ser,serr,sten,stern,stun,sture,sue,suent,suer,suet,surer,tens,tern,terns,tes,tres,truer,trues,tun,tuner,tuners,tunes,tuns,turner,turners,turns,turr,turrs,unrest,uns,unset,ure,ures,urn,urns,use,ute,utes,uts","cekorst|rockets,rocket,score,store,core,cost,rest,rock,rose,sock,sore,sort,cot,ore,rot,set,toe|cero,ceros,cert,certs,coke,cokes,cor,cores,cork,corks,cors,corse,corset,cos,cose,coset,coster,cote,cotes,cots,crest,eco,ecos,erk,erks,eros,ers,erst,escort,escot,est,estoc,estro,kero,keros,kest,ket,keto,kets,kor,kore,kores,kors,kos,kose,ocker,ockers,oes,oke,okes,orc,orcs,ores,ors,ort,orts,ose,rec,reck,recks,recs,recto,rectos,reo,reos,res,resto,restock,ret,rets,roc,rocks,rocs,roe,roes,rok,roke,rokes,roks,roset,rost,rote,rotes,rots,scot,scoter,scrote,sec,seco,sect,sector,sekt,ser,serk,skeo,sker,sket,skort,soc,socket,soke,sot,stock,stocker,stoke,stoker,stork,stroke,tec,tecs,tes,toc,tock,tocks,tocs,toes,toker,tokers,tor,torc,torcs,tore,tores,tors,torse,torsk,tose,treck,trek,treks,tres,trock,trocks,troke,trokes,tsk","ailorss|sailors,sailor,solar,also,loss,rail,sail,soil,air,oar,oil,sir|ail,ails,airs,ais,als,aril,arils,aris,ars,arsis,assoil,ios,iso,isos,lair,lairs,lar,lari,laris,lars,las,lass,lassi,lasso,liar,liars,lias,lira,liras,lis,loir,loirs,lor,loris,los,oars,oasis,oils,ois,ora,oral,orals,ors,osar,ossa,ossia,rai,rails,rais,ras,ria,rial,rials,rias,roil,roils,sai,sails,sair,sairs,sais,sal,sals,sar,sari,saris,saros,sars,sial,sials,silo,silos,sirs,sis,sisal,soar,soars,soils,sol,sola,solars,solas,soli,sols,sora,soras,sori,sos,sri,sris","adhossw|shadows,shadow,dash,show,wash,ash,had,has,how,sad,saw,sod,sow,was,who|ado,ados,ads,ahs,dah,dahs,das,daw,daws,dhow,dhows,doh,dohs,dos,dosa,dosas,dosh,dosha,doshas,doss,dow,dows,dso,dsos,hads,hao,hass,haw,haws,hoa,hoas,hod,hods,hos,hoss,hows,oda,odah,odahs,odas,ods,ohs,ossa,sado,sados,sads,sash,saws,sha,shad,shads,shaw,shaws,sho,shod,shows,shwa,shwas,soda,sodas,sods,soh,sohs,sos,sows,swad,swads,swash,wad,wads,wah,wha,whoa,woad,woads,wos","aeklprs|sparkle,laser,pearl,spare,spark,speak,lake,leak,leap,pale,park,peak,pear,rake,real,sake,sale,seal,ape,are|ake,akes,ale,ales,alp,alps,als,aper,apers,apes,apres,apse,ares,ark,arks,arle,arles,ars,ask,asker,asp,asper,ear,earl,earls,ears,eas,elk,elks,els,era,eras,erk,erks,ers,eskar,kae,kaes,kale,kales,kas,kea,keas,kelp,kelps,kep,keps,kesar,klap,klaps,ksar,laer,laers,laker,lakers,lakes,lap,laps,lapse,lapser,lar,lare,lares,lark,larks,lars,las,lase,lea,leaks,leaps,lear,lears,leas,lek,leks,lep,lepra,leps,lerp,lerps,les,lesk,pak,paks,pal,paler,pales,pals,par,pare,pares,parks,parle,parles,pars,parse,pas,pase,pea,peaks,peal,peals,pearls,pears,peas,pel,pela,pelas,pels,per,perk,perks,pes,plea,pleas,prase,pre,presa,rakes,rale,rales,rap,raps,ras,rase,rasp,reak,reaks,reals,reap,reaps,rep,reps,res,sae,saker,sal,salep,salp,sap,sar,sark,sea,sear,sel,sepal,ser,sera,seral,serk,ska,skelp,skep,sker,slae,slake,slaker,slap,spa,spae,spaer,spake,spale,spar,speal,spear,spek,spelk,splake","deiprss|spiders,spider,dress,press,pride,drip,pier,ride,ripe,rise,side,dip,pie,red,rid,rip,sip,sir|dei,dep,deps,desi,desis,dips,dire,dis,diss,dries,drips,eds,ers,ess,ide,ides,ids,ire,ired,ires,ped,peds,per,peri,peris,pes,pied,piers,pies,pir,pirs,pis,pise,pises,pissed,pisser,pre,prides,pried,pries,prise,prised,prises,priss,prissed,psi,psis,redip,redips,reds,rei,reis,rep,reps,res,resid,resids,rides,rids,riped,ripes,rips,rises,risp,risps,sed,sei,seir,seis,seps,ser,sers,sider,sides,sies,sipe,siped,sipes,sips,sire,sired,sires,sirs,sis,sped,speir,speirs,spide,spie,spied,spier,spiers,spies,spire,spired,spires,spred,sri,sris","ginprss|springs,spring,grin,grip,ring,sign,sing,spin,nip,pig,pin,rig,rip,sip,sir|gins,gip,gips,girn,girns,gis,grins,grips,gris,ing,ings,ins,nips,nis,pigs,ping,pings,pins,pir,pirn,pirns,pirs,pis,prig,prigs,priss,psi,psis,rigs,rin,rings,rins,rips,risp,risps,sig,signs,sigs,sin,sings,sins,sips,sirs,sis,snig,snigs,snip,snips,spins,sprig,sprigs,sri,sris","aeqrssu|squares,square,sure,user,are,ear,era,sea,use|ares,ars,arses,assure,aue,aures,ears,eas,eau,eaus,eras,ers,ess,qua,quare,quass,ras,rase,rases,rasse,res,rue,rues,rusa,rusas,ruse,ruses,sae,sar,sars,sarus,sau,sear,sears,seas,ser,sera,sers,sue,suer,suers,sues,suq,suqs,sura,suras,sus,urase,urases,ure,urea,ureas,ures,ursa,ursae,users,uses","ainostt|station,toast,into,ant,ion,its,not,oat,sat,sit,son,tan,tin,ton,tot|ain,ains,ais,ait,aits,ani,anis,ans,anti,antis,ants,ats,att,ins,ions,ios,iota,iotas,iso,ita,itas,naoi,naos,nas,nat,natis,nats,nis,nit,nits,nos,nota,nott,oast,oats,oint,oints,ois,ons,onst,ostia,sai,sain,saint,san,sant,santo,sati,satin,sin,snit,snot,sot,stain,stat,statin,stint,stoa,stoai,stoat,stoit,stot,stotin,tai,tain,tains,taint,taints,tais,tait,taits,tanist,tans,tanto,tantos,tao,taos,tas,tat,tats,tatsoi,tian,tians,tina,tins,tint,tints,tis,titan,titans,toit,toits,tons,tosa,tost,tots","ginrsst|strings,string,sting,grin,ring,sign,sing,stir,its,rig,sir,sit,tin|gins,girn,girns,girt,girts,gis,gist,gists,git,gits,grins,gris,grist,grists,grit,grits,ing,ings,ins,nis,nit,nits,rigs,rin,rings,rins,rit,rits,sig,signs,sigs,sin,sings,sins,sirs,sis,sist,sits,snig,snigs,snirt,snit,snits,sri,sris,stings,stirs,strig,tig,tigs,ting,tings,tins,tis,trig,trigs,trin,trins","abelstt|tablets,tablet,beast,blast,least,state,table,taste,able,base,beat,belt,best,east,last,late,sale,salt,seal,seat|abet,abets,ables,ablest,ablet,abs,alb,albe,albs,ale,ales,als,alt,alts,ate,ates,ats,att,bael,baels,bal,bale,bales,bals,bas,bast,baste,bastle,bat,bate,bates,batlet,bats,batt,battel,battle,battles,batts,beal,beals,beats,bel,bels,belts,bes,bet,beta,betas,bets,betta,bettas,blae,blaes,blase,blat,blate,blats,bleat,bleats,blest,blet,blets,eas,eat,eats,els,elt,elts,esbat,est,eta,etas,etat,etats,lab,labs,las,lase,lat,latest,lats,latte,lattes,lea,leas,leat,leats,les,lest,let,lets,sab,sabe,sable,sae,sal,salet,sat,sate,sea,sel,set,seta,setal,sett,slab,slae,slat,slate,sleb,stable,stale,stat,steal,stela,stet,tab,tabes,tables,tabs,tae,tael,taels,taes,tale,tales,tas,tase,taslet,tat,tate,tates,tats,tea,teal,teals,teas,teat,teats,tel,tela,tels,telt,tes,tesla,test,testa,tet,tets","aceehrt|teacher,chart,cheer,earth,heart,reach,teach,there,three,ache,acre,arch,care,cart,chat,each,hear,heat,here,race|ace,acer,ach,act,aether,arc,are,aret,arete,art,ate,car,caret,carte,cat,cate,cater,cee,cerate,cere,cert,cete,cha,char,chare,charet,che,cheat,cheater,cher,chert,crate,create,cree,ear,eat,eater,eath,ecarte,ech,eche,echt,eech,era,ere,eta,etch,etcher,eth,ethe,ether,hae,haet,hare,hart,hat,hater,heater,hectare,her,hereat,het,hete,rach,rache,rachet,rah,rat,ratch,rate,rath,rathe,react,reate,rec,recheat,recta,ree,reech,reh,reheat,ret,retch,rete,reteach,rhea,tace,tach,tache,tae,tahr,tar,tare,tea,tear,tec,tech,tee,teer,tehr,terce,thae,thar,the,theca,thecae,thee,trace,tree","aceehst|teaches,chase,chest,sheet,teach,these,ache,case,cash,cast,chat,each,ease,east,heat,seat,ace,act,ash,ate|aces,ach,aches,acts,aesc,ahs,ashet,ates,ats,caste,cat,cate,cates,cats,cease,cee,cees,cesta,cete,cetes,cha,chas,chaste,chats,che,cheat,cheats,eas,eat,eath,eats,ech,eche,eches,echt,eech,ehs,escheat,ese,est,eta,etas,etch,etches,eth,ethe,eths,hae,haes,haet,haets,has,hast,haste,hat,hats,heats,hes,hest,het,hete,hets,sac,sachet,sae,sat,sate,scat,scath,scathe,sceat,sea,sec,sech,sect,see,set,seta,setae,sha,shat,she,shea,shet,stee,tace,taces,tach,tache,taches,tachs,tae,taes,tas,tase,tash,tea,teas,tease,tec,tech,techs,tecs,tee,tees,tes,thae,the,theca,thecae,thee","aeopstt|teapots,teapot,state,taste,toast,east,past,pest,poet,pose,post,seat,soap,spot,step,stop,tape,test,ape,apt|apes,apo,apos,apse,apso,aptest,aptote,apts,asp,ate,ates,atop,ats,att,eas,eat,eats,epos,est,estop,eta,etas,etat,etats,oast,oat,oats,oes,opa,opas,ope,opes,ops,opt,opts,ose,pas,pase,paseo,paste,pat,pate,pates,pats,patte,pea,peas,peat,peats,pes,peso,pesto,pet,pets,petto,poa,poas,poets,pos,pot,pote,potes,pots,pott,potts,psoae,pst,sae,sap,sapote,sat,sate,sea,sept,septa,set,seta,sett,sop,sot,spa,spae,spat,spate,speat,spet,stap,stat,stet,stoa,stoae,stoat,stoep,stope,stopt,stot,tae,taes,tao,taos,tap,tapes,tapet,taps,tas,tase,tat,tate,tates,tats,tea,teas,teat,teats,tepa,tepas,tes,testa,tet,tets,toe,toea,toeas,toes,top,tope,topes,tops,tosa,tose,tost,tot,tote,totes,tots","dehnrtu|thunder,under,dune,herd,hunt,hurt,rent,rude,tend,then,true,tune,turn,den,due,end,hen,her,hue,hut|dent,dern,derth,drent,duet,duh,dun,dunt,dure,durn,edh,erhu,ern,eth,hend,hent,hern,het,hued,huer,hun,hunted,hunter,hurden,ned,nerd,net,nth,nuder,nur,nurd,nut,red,reh,ren,rend,ret,retund,rud,rue,rued,run,rund,rune,runed,runt,runted,rut,ruth,ted,tehr,ten,tendu,tern,the,thru,thud,trend,trued,tun,tund,tuned,tuner,turned,unde,uneth,unred,urd,urde,ure,urn,ute","ceikstt|tickets,ticket,stick,kite,sick,site,test,tick,ice,its,kit,set,sit,ski,tie|cesti,cis,cist,cit,cite,cites,cits,eik,eiks,est,etic,etics,ices,ick,icks,kest,ket,kets,kis,kist,kites,kits,sec,sect,sei,seik,sekt,sett,sic,sice,sik,sike,sket,skit,skite,stet,stie,tec,tecs,tes,tet,tets,tic,tice,tices,ticks,tics,ties,tik,tike,tikes,tis,tite,tsk","ghinott|tonight,night,thing,tight,hint,into,thin,hit,hog,hot,ion,not,tin,ton,tot|ghi,gio,git,gon,got,goth,hin,hing,hoi,hon,hong,hongi,hotting,ing,ingo,ingot,nigh,nit,nog,noh,nott,nth,ohing,oint,thig,thio,tho,thon,tig,tigon,ting,tint,tog,toit,tong,toting","cehorst|torches,chest,chose,horse,score,shore,short,store,those,torch,core,cost,echo,hero,hose,host,rest,rose,shoe,sore|cero,ceros,cert,certs,che,cher,chert,cherts,chore,chores,cor,cores,cors,corse,corset,cos,cose,coset,cosh,cosher,coster,cot,cote,cotes,coth,coths,cots,crest,ech,echos,echt,eco,ecos,ehs,eros,ers,erst,escort,escot,est,estoc,estro,etch,eth,ethos,eths,hector,hectors,her,heros,hers,hes,hest,het,hets,hoc,hoe,hoer,hoers,hoes,hore,hors,horst,horste,hos,hoser,hot,hote,hots,och,oche,ocher,ochers,oches,ochre,ochres,oes,ohs,orc,orcs,ore,ores,ors,ort,orts,ose,other,others,rec,recs,recto,rectos,reh,rehs,reo,reos,res,resh,reshot,resto,ret,retch,rets,rho,rhos,roc,roch,rochet,rochets,rocs,roe,roes,roset,rost,rot,rotch,rotche,rotches,rote,rotes,rots,scot,scoter,scrote,sec,sech,seco,sect,sector,ser,set,she,shero,shet,sho,shoer,shote,soc,soh,sort,sot,soth,tec,tech,techs,tecs,tehr,tehrs,tes,the,tho,thro,throe,throes,toc,tocher,tochers,toches,tocs,toe,toes,tor,torc,torcs,tore,tores,tors,torse,tose,tosh,tosher,tres,troche,troches","cehostu|touches,chest,chose,house,scout,shout,south,those,touch,cost,cute,echo,hose,host,shoe,shut,such,cot,cue,cut|che,chou,chouse,chout,chuse,chut,chute,chutes,cos,cose,coset,cosh,cote,cotes,coth,coths,cots,couth,couths,cues,cush,cutes,cuts,ech,echos,echt,eco,ecos,ecu,ecus,ehs,escot,est,estoc,etch,eth,ethos,eths,hes,hest,het,hets,hoc,hocus,hoe,hoes,hos,hot,hote,hots,hout,houts,hue,hues,huso,hut,huts,och,oche,oches,oes,ohs,ose,ouch,ouche,ouches,ous,oust,out,outs,scot,scouth,scut,scute,sec,sech,seco,sect,set,she,shet,sho,shote,shute,soc,soh,sot,soth,sou,souce,sout,sue,suet,tec,tech,techs,tecs,tes,teuch,the,tho,thou,thous,thus,toc,toches,tocs,toe,toes,tose,tosh,touche,touse,tusche,tush,use,ute,utes,uts","aelrstv|travels,travel,alert,laser,later,least,east,last,late,rate,real,rest,sale,salt,save,seal,seat,star,tale,tear|ale,alerts,ales,als,alt,alter,alters,alts,are,ares,aret,arets,arle,arles,ars,art,artel,artels,arts,aster,ate,ates,ats,ave,avel,avels,aver,avers,avert,averts,aves,ear,earl,earls,ears,earst,eas,eat,eats,els,elt,elts,era,eras,ers,erst,est,estral,eta,etas,laer,laers,lar,lare,lares,lars,las,lase,laster,lat,lats,lav,lave,laver,lavers,laves,lavs,lea,lear,lears,leas,leat,leats,les,lest,let,lets,lev,leva,levas,levs,rale,rales,ras,rase,rat,ratel,ratels,rates,rats,rav,rave,ravel,ravels,raves,ravs,reals,reast,res,resat,ret,rets,rev,revs,sae,sal,salet,salter,salve,salver,sar,sat,sate,sav,saver,sea,sear,sel,selva,ser,sera,seral,serval,set,seta,setal,sev,slae,slat,slate,slater,slaver,stale,staler,stare,starve,stave,steal,stela,stelar,strae,tae,tael,taels,taes,taler,talers,tales,tar,tare,tares,tars,tas,tase,taser,tav,tavs,tea,teal,teals,tears,teas,tel,tela,tels,teras,tes,tesla,trave,traves,tres,tsar,vae,vaes,vale,vales,valet,valets,valse,var,vare,vares,varlet,varlets,vars,vas,vase,vast,vaster,vat,vats,veal,veals,vela,velar,velars,vera,vers,versal,verst,vert,verts,vest,vesta,vestal,vestral,vet,vets","ekrstuy|turkeys,turkey,rusty,rest,rust,sure,true,user,key,rut,set,sky,sty,try,use,yes,yet|erk,erks,ers,erst,esky,est,euk,euks,kest,ket,kets,keys,kue,kues,kye,kyes,kyte,kytes,kyu,kyus,res,resty,ret,rets,rue,rues,ruse,rusk,ruts,rye,ryes,ryke,rykes,ryu,ryus,sekt,ser,serk,sey,sker,sket,skry,skyer,skyr,skyte,stey,sture,stye,sue,suer,suet,suety,suk,surety,sye,syke,syker,tes,trek,treks,tres,trey,treys,trues,trye,tsk,turk,turks,tusk,tusker,tusky,tuyer,tuyers,tye,tyer,tyers,tyes,tyke,tykes,tyre,tyres,uey,ueys,uke,ukes,ure,ures,ute,utes,uts,yer,yerk,yerks,yesk,yest,yeuk,yeuks,yuk,yuke,yukes,yuks,yurt,yurts,yus","elrsttu|turtles,turtle,trust,rest,rule,rust,sure,test,true,user,let,rut,set,use|els,elt,elts,ers,erst,est,les,lest,lets,leu,lues,lur,lure,lures,lurs,luser,luster,lustre,lute,luter,lutes,res,result,ret,rets,rue,rues,rules,ruse,rustle,ruts,sel,ser,sett,slue,slur,stet,strut,sture,sturt,sue,suer,suet,sutler,suttle,tel,tels,telt,tes,tet,tets,tres,trest,tret,trets,trues,truest,tule,tules,tut,tuts,ule,ules,ulster,ure,ures,ute,utes,uts,utter,utters","cinnoru|unicorn,coin,corn,iron,inn,ion,nor,our,run,urn|cion,coir,con,coni,conin,conn,cor,cornu,cour,cru,cur,curio,curn,icon,incur,inro,inrun,inurn,noir,non,noni,nori,noun,nun,nuncio,nur,orc,orcin,ourn,rin,roc,roin,ronin,ruc,ruin,runic,unci,unco,uni,union,uric","eilostv|violets,violet,olive,solve,stove,evil,list,live,lose,lost,love,site,slot,soil,sole,tile,vest,vote,its,let|els,elt,elts,est,evils,evo,evos,ios,isle,islet,iso,istle,lei,leis,les,lest,lets,lev,levis,levo,levs,lie,lies,lis,lit,lite,lites,lits,lives,livest,los,lot,lote,lotes,loti,lots,loves,loviest,oes,oil,oils,ois,ole,oles,olives,ose,ovel,ovels,ovist,sei,seil,sel,set,sev,sile,silo,silt,sit,slit,slive,sloe,sol,solei,soli,sot,sov,soviet,stie,stile,stive,stole,teil,teils,tel,teloi,telos,tels,tes,tie,ties,til,tiles,tils,tis,toe,toes,toil,toile,toiles,toils,toise,tole,toles,tose,veil,veils,vet,veto,vets,vie,vies,vile,vilest,viol,viols,vis,vise,visto,vite,vlei,vleis,vlies,voe,voes,voile,voiles,vol,vole,voles,volet,vols,volt,volte,voltes,volti,volts,votes","acehstw|watches,chase,chest,teach,watch,wheat,ache,case,cash,cast,chat,chew,each,east,heat,seat,stew,wash,west,what|ace,aces,ach,aches,act,acts,aesc,ahs,ash,ashet,ate,ates,ats,awe,awes,cashew,caste,cat,cate,cates,cats,caw,caws,cesta,cha,chas,chaste,chats,chaw,chaws,che,cheat,cheats,chews,eas,eat,eath,eats,ech,echt,ehs,est,eta,etas,etch,eth,eths,ewt,ewts,hae,haes,haet,haets,has,hast,haste,hat,hats,haw,haws,hawse,heats,hes,hest,het,hets,hew,hews,sac,sachet,sae,sat,sate,saw,scat,scath,scathe,scaw,sceat,schwa,sea,sec,sech,sect,set,seta,sew,sha,shat,shaw,she,shea,shet,shew,shwa,staw,swat,swatch,swath,swathe,sweat,tace,taces,tach,tache,taches,tachs,tae,taes,tas,tase,tash,taw,taws,tawse,tea,teas,tec,tech,techs,tecs,tes,tew,tews,thae,thaw,thaws,the,theca,thew,thews,twa,twae,twaes,twas,wae,waes,wah,was,wase,wast,waste,wat,wate,wats,wecht,wechts,wet,weta,wetas,wets,wha,whae,whats,wheats,whet,whets","aeehrtw|weather,earth,heart,there,three,threw,water,wheat,where,hear,heat,here,rate,tear,tree,wear,were,what,are,art|aether,aret,arete,arew,ate,awe,awee,ear,eat,eater,eath,eew,era,ere,eta,eth,ethe,ether,ewe,ewer,ewt,hae,haet,hare,hart,hat,hater,haw,heater,her,hereat,het,hete,hew,hewer,rah,rat,rath,rathe,raw,reate,ree,reh,reheat,ret,rete,rew,rewet,rewth,rhea,tae,tahr,tar,tare,taw,tawer,tea,tee,teer,tehr,tew,thae,thar,thaw,thawer,the,thee,thew,thraw,trew,twa,twae,twee,tweer,wae,wah,war,ware,wart,wat,wate,wee,weer,weet,wert,wet,weta,wether,wha,whae,whare,whee,whereat,whet,wrath,wreath,wreathe","ehilstw|whistle,while,white,list,site,stew,this,tile,west,wise,wish,with,his,hit,its,let,lie,lit,set,sew|ehs,eish,elhi,els,elt,elts,est,eth,eths,ewt,ewts,heil,heils,heist,hes,hest,het,hets,hew,hews,hie,hies,hilt,hilts,hist,hits,ish,isle,islet,istle,lei,leis,les,lest,lets,lew,lewis,lies,lis,lite,lites,lith,lithe,liths,lits,lwei,lweis,sei,seil,sel,she,shet,shew,shiel,sile,silt,sit,sith,sithe,slew,slit,stie,stile,swelt,swile,swith,swithe,teil,teils,tel,tels,tes,tew,tews,the,thew,thews,tie,ties,til,tiles,tils,tis,weil,weils,wels,welsh,welt,welts,wet,wets,whet,whets,whiles,whilst,whist,whit,whites,whits,wiel,wiels,wile,wiles,wilt,wilts,wis,wist,wit,wite,wites,withe,withes,wits","dinosww|windows,window,down,snow,wind,ion,nod,now,own,sod,son,sow,win,won,wow|din,dino,dinos,dins,dis,disown,don,dons,dos,dow,downs,dows,dso,ids,indow,indows,ins,ions,ios,iso,nid,nids,nis,nodi,nods,nos,nows,ods,ois,ons,owns,sin,sind,snod,sown,widow,widows,winds,wins,wis,wons,wos,wows","einrstw|winters,winter,rinse,wines,write,nest,rent,rest,rise,sent,site,stew,stir,tire,twin,went,west,wire,wise,its|ens,ern,erns,ers,erst,est,estrin,ewt,ewts,inert,inerts,ins,insert,inset,inter,inters,ire,ires,neist,nerts,net,nets,new,news,newt,newts,nie,nies,nis,nit,nite,niter,niters,nites,nitre,nitres,nits,rei,rein,reins,reis,reist,ren,rens,rents,res,resin,resit,ret,rets,rew,rewin,rewins,rews,rin,rine,rines,rins,risen,rit,rite,rites,rits,sei,seir,sen,senti,ser,serin,set,sew,sewin,sewn,sien,sin,sine,sinew,sinter,sir,sire,siren,sit,snirt,snit,sri,stein,sten,stern,stie,strew,strewn,strine,sweir,swine,swire,tein,teins,ten,tens,tern,terns,tes,tew,tews,tie,tier,tiers,ties,tin,tine,tines,tins,tires,tis,tres,trew,trews,trie,triens,tries,trin,trine,trines,trins,twier,twiers,twine,twiner,twiners,twines,twins,twire,weir,weirs,wen,wens,wert,wet,wets,win,wins,wires,wis,wisent,wiser,wist,wit,wite,wites,wits,wren,wrens,wrest,wries,wriest,wrist,writ,writes,writs","cehistw|witches,switch,chest,twice,white,witch,chew,site,stew,this,west,wise,wish,with,his,hit,ice,its,set,sew|cesti,che,chews,chi,chis,chit,chits,cis,cist,cit,cite,cites,cits,ech,echt,ehs,eish,est,etch,eth,ethic,ethics,eths,etic,etics,ewt,ewts,heist,hes,hest,het,hets,hew,hews,hic,hie,hies,hist,hits,ices,ich,iches,ichs,ish,itch,itches,sec,sech,sect,sei,she,shet,shew,sic,sice,sich,sicht,sit,sith,sithe,stich,stie,swith,swithe,tec,tech,techs,tecs,tes,tew,tews,the,theic,thew,thews,tic,tice,tices,tich,tics,tie,ties,tis,wecht,wechts,wet,wets,whet,whets,whist,whit,whites,whits,wice,wich,wiches,wis,wist,wit,wite,wites,withe,withes,wits","adirswz|wizards,wizard,draw,raid,said,aid,air,raw,rid,sad,saw,sir,war,was|ads,adz,aids,airs,ais,ard,ards,arid,aris,ars,dais,dari,daris,das,daw,daws,dis,disa,draws,ids,izar,izard,izards,izars,rad,rads,rai,raids,rais,ras,raws,ria,riad,rias,rids,riz,riza,rizas,sadi,sai,sair,sar,sard,sari,saz,sida,sizar,sri,swad,sward,swiz,wad,wadi,wadis,wads,wai,waid,wair,wairs,wais,ward,wards,wars,wis,wiz,zari,zas","denorsw|wonders,wonder,owner,worse,does,done,dose,down,drew,node,nose,rode,rose,send,snow,sore,word,wore,den,dew|dens,dern,derns,dero,deros,dews,doe,doen,doer,doers,don,doner,dons,dor,dore,dores,dors,dorse,dos,doser,dow,dower,dowers,downer,downers,downs,dows,dowse,dowser,drone,drones,drow,drown,drowns,drows,drowse,dso,eds,end,endow,endows,ends,enow,enows,ens,eon,eons,ern,erns,eros,ers,ned,neds,nerd,nerds,new,news,nod,nodes,nods,noes,nor,nos,nosed,noser,now,nowed,nows,ode,odes,ods,oes,one,oner,oners,ones,ons,ord,ords,ore,ores,ors,ose,owe,owed,ower,owes,own,owned,owners,owns,owre,owres,owse,owsen,red,redo,redon,redons,redos,reds,ren,rend,rends,reno,renos,rens,reo,reos,res,resod,resow,resown,rew,rewon,rews,rod,rodes,rods,roe,roed,roes,ronde,rondes,rone,rones,rosed,row,rowed,rowen,rowens,rows,sed,sen,senor,ser,seron,serow,sew,sewn,sned,snod,snore,snored,snowed,sod,son,sonde,sonder,sone,sord,sored,sorn,sorned,sow,sowed,sower,sown,sowne,sword,swore,sworn,wed,weds,wen,wend,wends,wens,wero,weros,woe,woes,won,wone,wons,words,worn,worsen,wos,wren,wrens"]};

return { WHEEL_BANK };
})();

// ---- public/solo-wheel.js
const __m13 = (() => {
const { SoloError, seeded, shuffled, hashSeed } = __m3;
const { WHEEL_BANK } = __m14;
const { SCENES } = __m9;
// Word Wheel: a ring of letters and a little crossword. Drag across the letters (or tap them) to
// spell a word; words on the board fill in, other real words go in the bonus jar, and every few
// bonus words earn a free hint. Shared by the server, House Rules phones and the scorekeeper.
// Levels: a journey through scenes, 10 levels each, from 4 letters up to 7.

const fail = (m, counted = false) => { const e = new SoloError(m); e.counted = counted; throw e; };

const JAR = 5;                 // bonus words for one free hint
const COST = { letter: 10, pick: 15, word: 30 }; // seconds added when there's no free hint
const SIZES = { small: { L: [4, 5], words: [4, 6], par: 70 }, medium: { L: [6], words: [6, 9], par: 150 }, big: { L: [7], words: [8, 12], par: 240 } };
const sceneFor = (level) => SCENES[Math.floor((Math.max(1, level) - 1) / 10) % SCENES.length];
/** Letters on the wheel for a journey level: 4 at the start, 7 from level 61 on. */
function lettersForLevel(level) {
  if (level <= 10) return 4;
  if (level <= 30) return 5;
  if (level <= 60) return 6;
  return level % 3 === 0 ? 6 : 7;
}
const wordsForLevel = (L) => ({ 4: [4, 5], 5: [4, 7], 6: [6, 9], 7: [8, 12] })[L];

// ------------------------------------------------------------------ board layout
const K = (x, y) => `${x},${y}`;
function tryPlace(grid, w, x, y, d) {
  const dx = d === 'a' ? 1 : 0, dy = d === 'a' ? 0 : 1;
  if (grid.has(K(x - dx, y - dy)) || grid.has(K(x + dx * w.length, y + dy * w.length))) return -1;
  let cross = 0;
  for (let i = 0; i < w.length; i++) {
    const cx = x + dx * i, cy = y + dy * i;
    const at = grid.get(K(cx, cy));
    if (at) { if (at[0] !== w[i] || at.includes(d)) return -1; cross++; continue; }
    // No letters touching side by side, except where words cross.
    if (grid.has(K(cx + dy, cy + dx)) || grid.has(K(cx - dy, cy - dx))) return -1;
  }
  return cross === w.length ? -1 : cross;
}
// Each square holds its letter and the directions of the words through it ("ea" = e, across).
function put(grid, w, x, y, d) { for (let i = 0; i < w.length; i++) { const k = K(x + (d === 'a' ? i : 0), y + (d === 'a' ? 0 : i)); grid.set(k, (grid.get(k) || w[i]) + d); } }
function bounds(grid) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const k of grid.keys()) { const [x, y] = k.split(',').map(Number); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return { x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

/** Lay out a crossword from the words (longest first): every word crosses another. */
function layout(words, want, rand, maxSide = 10) {
  let best = null;
  for (let attempt = 0; attempt < 30; attempt++) {
    const grid = new Map();
    const placed = [];
    const first = words[0];
    const d0 = rand() < 0.5 ? 'a' : 'd';
    put(grid, first, 0, 0, d0); placed.push({ w: first, x: 0, y: 0, d: d0 });
    const rest = shuffled(words.slice(1), rand).sort((a, b) => (b.length - a.length) * (rand() < 0.7 ? 1 : 0));
    for (const w of rest) {
      if (placed.length >= want[1]) break;
      const opts = [];
      for (const p of placed) {
        const d = p.d === 'a' ? 'd' : 'a';
        for (let i = 0; i < p.w.length; i++) for (let j = 0; j < w.length; j++) {
          if (p.w[i] !== w[j]) continue;
          const px = p.x + (p.d === 'a' ? i : 0), py = p.y + (p.d === 'a' ? 0 : i);
          const x = px - (d === 'a' ? j : 0), y = py - (d === 'a' ? 0 : j);
          const c = tryPlace(grid, w, x, y, d);
          if (c < 0) continue;
          const g2 = new Map(grid); put(g2, w, x, y, d);
          const b = bounds(g2);
          if (b.w > maxSide || b.h > maxSide) continue;
          opts.push({ x, y, d, score: c * 4 - (b.w * b.h) / 6 + Math.abs(b.w - b.h) * -0.5 + rand() });
        }
      }
      if (!opts.length) continue;
      opts.sort((a, b) => b.score - a.score);
      const o = opts[0];
      put(grid, w, o.x, o.y, o.d); placed.push({ w, x: o.x, y: o.y, d: o.d });
    }
    const b = bounds(grid);
    const score = Math.min(placed.length, want[1]) * 10 - b.w * b.h / 8 - Math.abs(b.w - b.h);
    if (!best || score > best.score) best = { score, placed: placed.map((p) => ({ ...p, x: p.x - b.x0, y: p.y - b.y0 })), w: b.w, h: b.h };
    if (placed.length >= want[1] && attempt > 8) break;
  }
  return best;
}

function parse(entry) {
  const [key, a, b] = entry.split('|');
  return { key, answers: a.split(','), bonus: b ? b.split(',') : [] };
}

/** Pick the letter set and lay out the board. opts: { size, level } (level wins). */
function build(seed, opts) {
  const rand = seeded(seed);
  const level = Number(opts.level) || 0;
  const size = SIZES[opts.size] ? opts.size : 'medium';
  const L = level ? lettersForLevel(level) : SIZES[size].L[rand.int(SIZES[size].L.length)];
  const want = level ? wordsForLevel(L) : SIZES[size].words;
  const bank = WHEEL_BANK[L];
  for (let tries = 0; tries < 20; tries++) {
    const e = parse(bank[(rand.int(bank.length) + tries) % bank.length]);
    // The long word always goes on the board; the rest are shuffled so boards differ.
    const longs = e.answers.filter((w) => w.length === L);
    const first = longs[rand.int(longs.length)];
    const others = e.answers.filter((w) => w !== first);
    const lay = layout([first, ...others], want, rand, L >= 7 ? 11 : 10);
    if (!lay || lay.placed.length < want[0]) continue;
    const onBoard = new Set(lay.placed.map((p) => p.w));
    const extra = [...e.answers.filter((w) => !onBoard.has(w)), ...e.bonus].sort();
    return { letters: shuffled([...e.key], rand), lay, extra, common: e.answers.filter((w) => !onBoard.has(w)), L, level, size };
  }
  throw new Error('Word Wheel: no board fits');
}

// ------------------------------------------------------------------ the puzzle
const cellsOf = (wd) => [...wd.w].map((_, i) => K(wd.x + (wd.d === 'a' ? i : 0), wd.y + (wd.d === 'a' ? 0 : i)));
const letterAt = (p, k) => { for (const wd of p.words) { const c = cellsOf(wd); const i = c.indexOf(k); if (i >= 0) return wd.w[i]; } return null; };
function settle(p) {
  // A word whose every square is showing counts as found.
  p.words.forEach((wd, i) => { if (!p.found[i] && cellsOf(wd).every((k) => p.shown.includes(k))) p.found[i] = true; });
}
function useHint(p, kind) {
  if (kind === 'word') {
    if (p.free >= 3) { p.free -= 3; return; }
  } else if (p.free > 0) { p.free -= 1; return; }
  p.penalty += COST[kind];
}

const wheel = {
  id: 'word-wheel',
  levels: true,
  deal(seed, opts = {}) {
    const b = build(seed, opts);
    const level = b.level || 0;
    return {
      kind: 'word-wheel', letters: b.letters, w: b.lay.w, h: b.lay.h,
      words: b.lay.placed, found: b.lay.placed.map(() => false), shown: [],
      extra: b.extra, common: b.common, bonus: [], jar: 0, free: 0, penalty: 0, hints: 0, moves: 0, last: null,
      level, scene: (level ? sceneFor(level) : SCENES[seed % SCENES.length]).id,
    };
  },

  apply(p, mv) {
    if (mv.t === 'word') {
      const w = String(mv.w || '').toLowerCase().replace(/[^a-z]/g, '');
      if (w.length < 3) fail('Words need 3 letters or more.');
      const have = {};
      for (const ch of p.letters) have[ch] = (have[ch] || 0) + 1;
      for (const ch of w) if (!have[ch]--) fail('Use the letters on the wheel.');
      p.moves++;
      const n = (p.last?.n || 0) + 1;
      const i = p.words.findIndex((wd) => wd.w === w);
      if (i >= 0) {
        if (p.found[i]) { p.last = { k: 'dup', w, i, n }; return; }
        p.found[i] = true;
        for (const k of cellsOf(p.words[i])) if (!p.shown.includes(k)) p.shown.push(k);
        settle(p);
        p.last = { k: 'found', w, i, n };
        return;
      }
      if (p.extra.includes(w)) {
        if (p.bonus.includes(w)) { p.last = { k: 'dupbonus', w, n }; return; }
        p.bonus.push(w);
        p.jar++;
        let earned = false;
        if (p.jar >= JAR) { p.jar = 0; p.free++; earned = true; }
        p.last = { k: earned ? 'jar' : 'bonus', w, n };
        return;
      }
      p.last = { k: 'miss', w, n };
      return;
    }
    if (mv.t === 'hint') {
      const n = (p.last?.n || 0) + 1;
      const open = p.words.map((wd, i) => ({ wd, i })).filter(({ i }) => !p.found[i]);
      if (!open.length) fail('Every word is found.');
      if (mv.k === 'pick') {
        const k = K(Number(mv.x), Number(mv.y));
        if (!letterAt(p, k)) fail('Tap a square on the board.');
        if (p.shown.includes(k)) fail('That square is already showing.');
        useHint(p, 'pick'); p.hints++; p.moves++;
        p.shown.push(k); settle(p);
        p.last = { k: 'hint', at: [k], n };
        return;
      }
      if (mv.k === 'word') {
        // The shortest word still hidden.
        const { wd } = open.sort((a, b) => a.wd.w.length - b.wd.w.length || a.i - b.i)[0];
        useHint(p, 'word'); p.hints++; p.moves++;
        const at = cellsOf(wd).filter((k) => !p.shown.includes(k));
        p.shown.push(...at); settle(p);
        p.last = { k: 'hint', at, n };
        return;
      }
      // A letter: the next hidden square of the word that's closest to done.
      const left = (wd) => cellsOf(wd).filter((k) => !p.shown.includes(k)).length;
      const { wd } = open.sort((a, b) => left(a.wd) - left(b.wd) || a.wd.w.length - b.wd.w.length || a.i - b.i)[0];
      const k = cellsOf(wd).find((c) => !p.shown.includes(c));
      useHint(p, 'letter'); p.hints++; p.moves++;
      p.shown.push(k); settle(p);
      p.last = { k: 'hint', at: [k], n };
      return;
    }
    fail('Unknown move.');
  },

  /** What a phone may see: the letters, the board with only the squares you've earned, and your jar. */
  redact(p, { over = false } = {}) {
    const cells = new Map();
    p.words.forEach((wd, i) => cellsOf(wd).forEach((k, j) => {
      const show = p.shown.includes(k) || p.found[i];
      const c = cells.get(k) || { k, ch: '', found: false, missed: false };
      if (show) c.ch = wd.w[j];
      else if (over) { c.ch = wd.w[j]; c.missed = true; }
      if (p.found[i]) c.found = true;
      cells.set(k, c);
    }));
    return {
      kind: 'word-wheel', letters: p.letters, w: p.w, h: p.h,
      cells: [...cells.values()].map((c) => { const [x, y] = c.k.split(',').map(Number); return { x, y, ch: c.ch, found: c.found, missed: c.missed && !c.found && !p.shown.includes(c.k) }; }),
      words: p.words.map((wd, i) => ({ x: wd.x, y: wd.y, d: wd.d, len: wd.w.length, found: p.found[i], w: p.found[i] || over ? wd.w : null })),
      bonus: p.bonus, bonusOf: p.extra.length, jar: p.jar, jarSize: JAR, free: p.free, penalty: p.penalty, hints: p.hints,
      moves: p.moves, last: p.last, level: p.level, scene: p.scene, cost: COST,
      missed: over ? (p.common || []).filter((w) => !p.bonus.includes(w)).slice(0, 8) : null,
    };
  },

  result(p) {
    const got = p.found.filter(Boolean).length, of = p.words.length;
    return { solved: got === of, prog: got, of, label: `${got} of ${of} words`, penalty: p.penalty || 0 };
  },

  /** Practice hint: the shortest word still to find. */
  hint(p) {
    const i = p.words.map((wd, k) => k).filter((k) => !p.found[k]).sort((a, b) => p.words[a].w.length - p.words[b].w.length)[0];
    return i == null ? null : { t: 'word', w: p.words[i].w };
  },

  par(opts = {}) {
    if (Number(opts.level)) return { 4: 50, 5: 90, 6: 150, 7: 240 }[lettersForLevel(Number(opts.level))];
    return (SIZES[opts.size] || SIZES.medium).par;
  },
};

/** The seed for a journey level: the same board for everyone on that level. */
const levelSeed = (level) => hashSeed(`word-wheel:level:${level}`);

return { JAR, COST, SIZES, sceneFor, lettersForLevel, layout, wheel, levelSeed };
})();

// ---- scripts/scorekeeper-solo/entry.js
const __m0 = (() => {
const { mountSolo, unmountSolo } = __m1;
const { hive } = __m10;
const { numbers } = __m11;
const { slide } = __m12;
const { chips } = __m6;
const { klondike, freecell, spider } = __m4;
const { pyramid, tripeaks, golf, clockGame, acesUp, yukon, fortyThieves, accordion } = __m5;
const { wheel } = __m13;
// The scorekeeper's "Play on this phone" puzzles: Hive Hunt, Number Place, Slide Puzzle,
// Chip Stack and Word Wheel, on the very same rules and board as House Rules. Built into the scorekeeper's
// solo-puzzles.js by scripts/scorekeeper-solo/build.mjs; don't edit that copy by hand.
// window.SoloPuzzles.play(container, { game, options, seed, limit, onDone(result) })
//   result: { solved, secs, prog, of, label, points }

const ENGINES = { 'hive-hunt': hive, 'number-place': numbers, 'slide-puzzle': slide, 'chip-stack': chips, 'word-wheel': wheel, klondike, freecell, spider,
  // The Dec 10 solitaires, under their House Rules ids (tally only in the scorekeeper, like the three above).
  pyramid, tripeaks, 'golf-solitaire': golf, clock: clockGame, 'aces-up': acesUp, yukon, 'forty-thieves': fortyThieves, accordion };

/** Points for the scorekeeper: a finish scores 100 plus every second left; otherwise 1 per percent done. Chip Stack scores its points. */
function pointsFor(game, r, limit) {
  if (game === 'chip-stack') return r.prog;
  if (r.solved) return 100 + Math.max(0, Math.floor(limit - r.secs));
  return r.of ? Math.min(99, Math.floor((100 * r.prog) / r.of)) : 0;
}

function play(container, o) {
  const E = ENGINES[o.game];
  const p = E.deal(o.seed, o.options || {});
  const limit = o.limit || 300;
  let phase = 'play', startAt = Date.now() + 3000, doneAt = null, flash = null, flashN = 0, finished = false, hiddenAt = 0;
  // Each turn starts clean: the last player's pencil marks on this same puzzle are not the next player's.
  try { localStorage.removeItem(`hr.notes.${o.seed}`); } catch {}
  container.textContent = '';
  const box = document.createElement('div');
  box.className = 'sk-solo';
  container.appendChild(box);
  const el = () => Math.max(0, Math.min(limit, ((hiddenAt || Date.now()) - startAt) / 1000));
  const res = () => { const r = E.result(p); return { ...r, secs: (doneAt ?? el()) + (r.penalty || 0) }; };
  function push() {
    mountSolo(box, { type: 'solo', game: E.id, phase, startAt, serverNow: Date.now(), limit, day: null, seed: o.seed, options: o.options || {},
      mine: E.redact(p, { over: doneAt != null }), res: res(), done: doneAt != null, flash, race: [] }, onAction, {});
  }
  // The clock stops while the app is in the background (a phone call, a text), so the turn isn't lost.
  function onHide() {
    if (finished) return;
    if (document.hidden) { if (!hiddenAt) hiddenAt = Date.now(); return; }
    if (hiddenAt) { startAt += Date.now() - hiddenAt; hiddenAt = 0; if (box.isConnected) push(); }
  }
  document.addEventListener('visibilitychange', onHide);
  function tidy() { finished = true; clearInterval(timer); document.removeEventListener('visibilitychange', onHide); }
  function end() {
    if (finished) return;
    tidy();
    const r = res();
    setTimeout(() => { if (!box.isConnected) return; unmountSolo(); o.onDone?.({ ...r, points: pointsFor(E.id, r, limit) }); }, r.solved ? 1600 : 900);
  }
  function onAction(a) {
    if (finished || !box.isConnected) return;
    if (a.type === 'done') { doneAt = el(); push(); end(); return; }
    if (a.type !== 'move' || doneAt != null) return;
    if (Date.now() < startAt) return;
    try { E.apply(p, a.m); flash = null; }
    catch (e) {
      // A move the rules refuse says why (a counted one marks its cell too); anything else is a real fault.
      if (!e?.userFacing) throw e;
      flash = { text: e.message, n: ++flashN, at: e.counted ? a.m.i : -1 };
    }
    const r = E.result(p);
    if (r.solved || r.over) doneAt = el();
    push();
    if (doneAt != null) end();
  }
  // A puzzle that was closed part-way stops here, so it can never take the board from the next one.
  const timer = setInterval(() => {
    if (!box.isConnected) { tidy(); return; }
    if (doneAt == null && !hiddenAt && el() >= limit) { doneAt = limit; push(); end(); }
  }, 500);
  push();
  return { stop() { if (!finished) tidy(); } };
}

window.SoloPuzzles = { play, pointsFor, games: Object.keys(ENGINES) };

return { pointsFor };
})();
})();
