/* =========================================================
   NVIDIA Image Studio — light, classic, focused.
   Type scale, spacing, motion: small + consistent.
   ========================================================= */

*,*::before,*::after { box-sizing: border-box; }
html, body { height: 100%; }

:root {
  --bg:           #f6f7fb;
  --bg-soft:      #ffffff;
  --bg-muted:     #f1f3f8;
  --surface:      #ffffff;
  --surface-2:    #fafbff;
  --border:       #e4e7ee;
  --border-strong:#cdd3df;
  --text:         #0f172a;
  --text-dim:     #475569;
  --text-muted:   #7a8497;
  --primary:      #76b900;     /* NVIDIA green */
  --primary-700:  #5d9300;
  --primary-50:   #f0f8e0;
  --accent:       #0ea5e9;
  --danger:       #dc2626;
  --warn:         #d97706;
  --ok:           #16a34a;
  --radius:       14px;
  --radius-sm:    10px;
  --radius-xs:    8px;
  --shadow-sm:    0 1px 2px rgba(15, 23, 42, .04), 0 1px 4px rgba(15, 23, 42, .04);
  --shadow:       0 4px 12px rgba(15, 23, 42, .06), 0 2px 4px rgba(15, 23, 42, .04);
  --shadow-lg:    0 16px 40px rgba(15, 23, 42, .12), 0 6px 16px rgba(15, 23, 42, .08);
  --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, system-ui, sans-serif;
  --mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

@media (prefers-color-scheme: dark) {
  html[data-theme="auto"] {
    --bg:           #0b0e15;
    --bg-soft:      #11151f;
    --bg-muted:     #161b27;
    --surface:      #141925;
    --surface-2:    #1a2030;
    --border:       #232a3a;
    --border-strong:#2f3850;
    --text:         #e6eaf2;
    --text-dim:     #9aa3b8;
    --text-muted:   #6d7689;
    --primary-50:   #1c2a0c;
    --shadow-sm:    0 1px 2px rgba(0,0,0,.4);
    --shadow:       0 4px 12px rgba(0,0,0,.5);
    --shadow-lg:    0 20px 40px rgba(0,0,0,.6);
  }
}

body {
  margin: 0;
  font: 14.5px/1.5 var(--sans);
  color: var(--text);
  background:
    radial-gradient(60rem 30rem at 110% -10%, rgba(118,185,0,.07), transparent 60%),
    radial-gradient(60rem 30rem at -10% 110%, rgba(14,165,233,.06), transparent 60%),
    var(--bg);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.wrap { width: min(1180px, 100% - 32px); margin-inline: auto; }
.hidden, [hidden] { display: none !important; }
.row { display: flex; align-items: center; gap: 8px; }
.row.between { justify-content: space-between; }

/* ---------- Top bar ---------- */
.topbar {
  position: sticky; top: 0; z-index: 20;
  background: color-mix(in srgb, var(--bg-soft) 85%, transparent);
  border-bottom: 1px solid var(--border);
  backdrop-filter: saturate(180%) blur(12px);
}
.topbar-inner {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 0;
}
.brand { display: flex; align-items: center; gap: 12px; text-decoration: none; color: inherit; }
.brand-mark {
  width: 36px; height: 36px; border-radius: 10px;
  display: grid; place-items: center;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  color: white; font-weight: 800; font-size: 18px;
  box-shadow: var(--shadow-sm);
}
.brand-text strong { display: block; font-size: 15px; letter-spacing: .1px; }
.brand-text small  { color: var(--text-muted); font-size: 11.5px; }
.top-actions { display: flex; gap: 8px; }

/* ---------- Buttons ---------- */
.btn {
  display: inline-flex; align-items: center; gap: 6px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  padding: 8px 14px;
  font: 500 13.5px/1 var(--sans);
  cursor: pointer;
  text-decoration: none;
  transition: background .15s, border-color .15s, transform .04s, box-shadow .15s;
  white-space: nowrap;
}
.btn:hover { border-color: var(--border-strong); background: var(--surface-2); }
.btn:active { transform: translateY(1px); }
.btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.btn.primary {
  background: var(--primary); color: #0f1d00; border-color: var(--primary);
  font-weight: 700;
  box-shadow: 0 1px 0 rgba(255,255,255,.4) inset, var(--shadow-sm);
}
.btn.primary:hover { background: var(--primary-700); border-color: var(--primary-700); color: #fff; }
.btn.primary:disabled { opacity: .65; cursor: not-allowed; }
.btn.big { padding: 12px 18px; font-size: 14.5px; width: 100%; justify-content: center; }
.btn.ghost {}
.btn.small { padding: 6px 10px; font-size: 12.5px; }

.iconbtn {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  width: 36px; height: 36px;
  display: grid; place-items: center;
  cursor: pointer;
  color: var(--text-dim);
  transition: background .15s, color .15s, border-color .15s;
}
.iconbtn:hover { background: var(--surface-2); color: var(--text); border-color: var(--border-strong); }

.chip {
  background: var(--bg-muted);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 12px;
  color: var(--text-dim);
  cursor: pointer;
  transition: background .15s, color .15s;
}
.chip:hover { background: var(--primary-50); color: var(--primary-700); border-color: var(--primary); }

/* ---------- Cards & layout ---------- */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
}
.layout {
  display: grid;
  grid-template-columns: minmax(320px, 420px) 1fr;
  gap: 20px;
  padding: 22px 0 40px;
  align-items: start;
}
@media (max-width: 980px) {
  .layout { grid-template-columns: 1fr; }
}

/* ---------- Controls panel ---------- */
.controls { padding: 18px; display: flex; flex-direction: column; gap: 14px; }

.seg {
  display: inline-flex;
  background: var(--bg-muted);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 4px;
  gap: 2px;
}
.seg.small { padding: 3px; }
.seg-btn {
  border: none; background: transparent; cursor: pointer;
  color: var(--text-dim);
  border-radius: 999px;
  padding: 7px 14px;
  font: 500 13px/1 var(--sans);
  transition: background .15s, color .15s, box-shadow .15s;
  display: inline-flex; align-items: center; gap: 6px;
}
.seg.small .seg-btn { padding: 6px 10px; font-size: 12.5px; }
.seg-btn:hover { color: var(--text); }
.seg-btn.active {
  background: var(--surface);
  color: var(--text);
  box-shadow: var(--shadow-sm);
}

.field { display: flex; flex-direction: column; gap: 6px; }
.label {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: .6px;
  color: var(--text-muted);
  font-weight: 600;
  display: flex; justify-content: space-between; align-items: center;
}
.hint { color: var(--text-muted); font-weight: 400; text-transform: none; letter-spacing: 0; font-size: 12px; }
.link { color: var(--accent); text-decoration: underline; cursor: pointer; }

input[type="text"], input[type="password"], input[type="number"],
input[type="search"], select, textarea {
  width: 100%;
  padding: 10px 12px;
  font: 14px/1.4 var(--sans);
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  outline: none;
  transition: border-color .12s, box-shadow .12s, background .12s;
}
input:focus, select:focus, textarea:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 22%, transparent);
}
textarea { resize: vertical; min-height: 90px; }
input[type="range"] { accent-color: var(--primary); }
select {
  appearance: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' stroke='%237a8497' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>");
  background-repeat: no-repeat; background-position: right 12px center; background-size: 10px;
  padding-right: 32px;
}

/* Model picker */
.model-picker { display: flex; flex-direction: column; gap: 8px; }
.model-meta {
  display: flex; flex-wrap: wrap; gap: 6px;
  font-size: 12px; color: var(--text-dim);
  padding: 8px 10px;
  background: var(--surface-2);
  border: 1px dashed var(--border);
  border-radius: var(--radius-sm);
}
.model-meta .vendor-badge {
  display: inline-flex; align-items: center; gap: 4px;
  background: var(--bg-muted);
  padding: 2px 8px; border-radius: 999px;
  font-weight: 600; color: var(--text);
  border: 1px solid var(--border);
}
.model-meta .vendor-dot {
  width: 8px; height: 8px; border-radius: 50%; background: var(--accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 30%, transparent);
}

/* Reference images / dropzone */
.dropzone {
  display: block;
  border: 1.5px dashed var(--border-strong);
  border-radius: var(--radius-sm);
  padding: 18px;
  cursor: pointer;
  background: var(--surface-2);
  transition: border-color .15s, background .15s;
  text-align: center;
}
.dropzone:hover, .dropzone.dragover {
  border-color: var(--primary);
  background: var(--primary-50);
}
.dropzone-inner { display: flex; flex-direction: column; gap: 4px; align-items: center; }
.dz-icon { font-size: 22px; }

.refs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(82px, 1fr));
  gap: 8px;
  margin-top: 8px;
}
.ref-tile {
  position: relative;
  aspect-ratio: 1/1;
  border-radius: var(--radius-xs);
  overflow: hidden;
  background: #000;
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
}
.ref-tile img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ref-tile .x {
  position: absolute; top: 4px; right: 4px;
  background: rgba(0,0,0,.65); color: #fff;
  border: none; width: 22px; height: 22px;
  border-radius: 50%; cursor: pointer; font-size: 13px;
}

/* Advanced */
.advanced { background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px 14px; }
.advanced summary {
  cursor: pointer;
  font-weight: 600;
  color: var(--text-dim);
  font-size: 13px;
  list-style: none;
}
.advanced summary::-webkit-details-marker { display: none; }
.advanced summary::after {
  content: "▾"; float: right; transition: transform .2s; color: var(--text-muted);
}
.advanced[open] summary::after { transform: rotate(180deg); }
.advanced .field { margin-top: 12px; }

/* Error box */
.errorbox {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  font-size: 13px;
}

/* ---------- Output panel ---------- */
.output { padding: 18px; display: flex; flex-direction: column; gap: 14px; min-height: 540px; }
.output-head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap;
}
.output-head h2 { margin: 0; font-size: 17px; font-weight: 700; }
.output-actions { display: flex; gap: 8px; flex-shrink: 0; }

.canvas {
  position: relative;
  flex: 1;
  min-height: 380px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background:
    linear-gradient(45deg, var(--bg-muted) 25%, transparent 25%),
    linear-gradient(-45deg, var(--bg-muted) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, var(--bg-muted) 75%),
    linear-gradient(-45deg, transparent 75%, var(--bg-muted) 75%);
  background-size: 24px 24px;
  background-position: 0 0, 0 12px, 12px -12px, -12px 0px;
  background-color: var(--surface-2);
  display: grid; place-items: center; overflow: hidden;
}
.canvas img {
  max-width: 100%; max-height: 70vh;
  border-radius: 6px;
  box-shadow: var(--shadow);
  background: #fff;
}
.placeholder { text-align: center; color: var(--text-muted); padding: 30px; }
.placeholder p { margin: 14px 0 0; font-size: 13.5px; }

.loading {
  position: absolute; inset: 0;
  background: color-mix(in srgb, var(--surface) 80%, transparent);
  display: grid; place-items: center;
  z-index: 2;
  backdrop-filter: blur(2px);
}
.loader {
  width: 44px; height: 44px;
  border-radius: 50%;
  border: 3px solid color-mix(in srgb, var(--primary) 25%, transparent);
  border-top-color: var(--primary);
  animation: spin 0.9s linear infinite;
}
.loading-text { margin-top: 12px; font-size: 13px; color: var(--text-dim); }
@keyframes spin { to { transform: rotate(360deg); } }

.spinner {
  width: 14px; height: 14px;
  border-radius: 50%;
  border: 2px solid rgba(0,0,0,.25);
  border-top-color: currentColor;
  animation: spin .8s linear infinite;
}

.meta {
  display: flex; flex-wrap: wrap; gap: 10px;
  font-size: 12.5px;
  color: var(--text-dim);
  padding: 10px 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}
.meta b { color: var(--text); }

/* ---------- Footer ---------- */
.footer { border-top: 1px solid var(--border); padding: 18px 0 30px; color: var(--text-dim); font-size: 12.5px; }
.footer-inner { display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; }

/* ---------- Drawer ---------- */
.drawer { position: fixed; inset: 0; z-index: 50; }
.drawer-backdrop { position: absolute; inset: 0; background: rgba(15,23,42,.42); backdrop-filter: blur(2px); animation: fade .15s ease-out; }
.drawer-panel {
  position: absolute; right: 0; top: 0; bottom: 0;
  width: min(440px, 100%);
  background: var(--bg-soft);
  border-left: 1px solid var(--border);
  box-shadow: var(--shadow-lg);
  display: flex; flex-direction: column;
  animation: slideIn .22s ease-out;
}
.drawer-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
}
.drawer-tab { display: none; padding: 16px 18px 24px; overflow-y: auto; flex: 1; flex-direction: column; gap: 14px; }
.drawer-tab.active { display: flex; }
.badge {
  background: var(--bg-muted);
  border-radius: 999px; padding: 0 7px; font-size: 11px;
  border: 1px solid var(--border); color: var(--text-dim);
  min-width: 18px; text-align: center;
}
.callout {
  background: var(--primary-50);
  border: 1px solid color-mix(in srgb, var(--primary) 40%, white);
  border-radius: var(--radius-sm);
  padding: 12px 14px;
  font-size: 13px;
  color: var(--text);
}
.callout ol { margin: 6px 0 0 18px; padding: 0; }
.callout code { background: rgba(0,0,0,.06); padding: 1px 5px; border-radius: 4px; font-family: var(--mono); font-size: 12px; }

@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideIn { from { transform: translateX(20px); opacity: 0; } to { transform: none; opacity: 1; } }

/* List items */
.list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.list.grid { display: grid; grid-template-columns: repeat(2, 1fr); }
.li {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  cursor: pointer;
  transition: border-color .12s, background .12s, transform .04s;
}
.li:hover { border-color: var(--primary); background: var(--primary-50); }
.li .li-title {
  font-size: 13px; line-height: 1.45;
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
}
.li .li-meta {
  display: flex; justify-content: space-between; align-items: center;
  margin-top: 6px; color: var(--text-muted); font-size: 11.5px;
}
.li .thumb {
  width: 100%; aspect-ratio: 1/1; object-fit: cover;
  border-radius: 6px; margin-bottom: 8px; background: #000;
}
.li .li-actions { display: flex; gap: 6px; }
.li .li-actions button { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 2px 4px; }
.li .li-actions button:hover { color: var(--danger); }

.empty { text-align: center; color: var(--text-muted); font-size: 13px; padding: 20px; }

/* Toast */
.toast {
  position: fixed; bottom: 20px; left: 50%;
  transform: translateX(-50%);
  background: var(--text); color: var(--bg-soft);
  padding: 10px 16px;
  border-radius: 999px;
  font-size: 13px;
  box-shadow: var(--shadow-lg);
  z-index: 100;
  animation: pop .2s ease-out;
}
@keyframes pop { from { transform: translate(-50%, 10px); opacity: 0; } to { transform: translateX(-50%); opacity: 1; } }
