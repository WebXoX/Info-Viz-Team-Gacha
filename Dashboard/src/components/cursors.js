// Gacha cursor: every page has its own aircraft as the mouse pointer, and the first visit to a page "unlocks" it
// with a small collection card (bottom left). Loaded on every page from observablehq.config.js.
//
// Each aircraft is drawn nose-up in a 32x32 box and rotated -45 degrees so it points up-left like a normal
// arrow; the cursor hotspot is the rotated nose. The cursor only applies to devices with a precise pointer.
// Links, buttons and other controls keep their own cursors (hand, text bar, crosshair) so it stays clear
// what is clickable.

const PURPLE = "#6c3fd1";
const GOLD = "#f0b429";
const DARK = "#2b2140";

// Shapes use their own fill; the outline pass strokes the same shapes in white underneath, so the cursor
// stays visible on light and dark pages.
const AIRCRAFT = {
  home: {
    name: "Gacha capsule", rarity: "R", tip: [3, 2], rotate: false,
    shapes: `<path fill="${PURPLE}" d="M3 2 L3 23 L8.6 18 L12.2 26.2 L15.8 24.6 L12.4 16.6 L19.6 16.6 Z"/>
      <circle cx="24" cy="24" r="5.6" fill="#ffffff" stroke="${DARK}" stroke-width=".9"/><path fill="${GOLD}" d="M18.4 24 A5.6 5.6 0 0 1 29.6 24 Z"/>
      <rect x="18.4" y="23.4" width="11.2" height="1.2" fill="${DARK}"/>`
  },
  "airport-carrier-rankings": {
    name: "Jumbo jet", rarity: "R", tip: [16, 1],
    shapes: `<path fill="${PURPLE}" d="M18.3 12 L31 20 L31 22 L18.2 18 Z M13.7 12 L1 20 L1 22 L13.8 18 Z M17.6 25 L23 28.6 L23 30 L17.2 28 Z M14.4 25 L9 28.6 L9 30 L14.8 28 Z"/>
      <path fill="${PURPLE}" d="M16 1 C18 2.6 18.7 5 18.7 9 L18 26 L16 30.6 L14 26 L13.3 9 C13.3 5 14 2.6 16 1 Z"/>
      <rect x="21.6" y="14.2" width="1.9" height="3.6" rx=".8" fill="${GOLD}"/><rect x="25.6" y="16.7" width="1.9" height="3.6" rx=".8" fill="${GOLD}"/>
      <rect x="8.5" y="14.2" width="1.9" height="3.6" rx=".8" fill="${GOLD}"/><rect x="4.5" y="16.7" width="1.9" height="3.6" rx=".8" fill="${GOLD}"/>`
  },
  "passenger-recovery": {
    name: "Twin-engine airliner", rarity: "R", tip: [16, 1.5],
    shapes: `<path fill="${PURPLE}" d="M17.6 12 L29 19 L29 20.8 L17.6 17.4 Z M14.4 12 L3 19 L3 20.8 L14.4 17.4 Z M17.2 25.2 L21.6 28.2 L21.6 29.4 L17 27.8 Z M14.8 25.2 L10.4 28.2 L10.4 29.4 L15 27.8 Z"/>
      <path fill="${PURPLE}" d="M16 1.5 C17.5 3 18 4.6 18 7.5 L17.8 26 L16 30 L14.2 26 L14 7.5 C14 4.6 14.5 3 16 1.5 Z"/>
      <rect x="21.4" y="14.4" width="2" height="4" rx=".9" fill="${GOLD}"/><rect x="8.6" y="14.4" width="2" height="4" rx=".9" fill="${GOLD}"/>`
  },
  "traffic-vs-population": {
    name: "Regional turboprop", rarity: "R", tip: [16, 2],
    shapes: `<rect x="1.5" y="12" width="29" height="3.4" rx="1.2" fill="${PURPLE}"/><rect x="10.5" y="25.6" width="11" height="2.6" rx="1" fill="${PURPLE}"/>
      <path fill="${PURPLE}" d="M16 2 C17.3 3.4 17.6 5 17.6 8 L17.4 26.5 L16 30 L14.6 26.5 L14.4 8 C14.4 5 14.7 3.4 16 2 Z"/>
      <rect x="21.4" y="9.8" width="2.4" height="6.2" rx="1" fill="${GOLD}"/><rect x="8.2" y="9.8" width="2.4" height="6.2" rx="1" fill="${GOLD}"/>
      <rect x="19" y="8.6" width="7.2" height="1.3" rx=".6" fill="${DARK}"/><rect x="5.8" y="8.6" width="7.2" height="1.3" rx=".6" fill="${DARK}"/>`
  },
  "nonstop-routes": {
    name: "Business jet", rarity: "SR", tip: [16, 2.5],
    shapes: `<path fill="${PURPLE}" d="M17.4 13 L26.5 19.4 L26.5 21 L17.4 17.8 Z M14.6 13 L5.5 19.4 L5.5 21 L14.6 17.8 Z"/>
      <rect x="11" y="27.4" width="10" height="2.2" rx="1" fill="${PURPLE}"/>
      <path fill="${PURPLE}" d="M16 2.5 C17.2 3.8 17.6 5.6 17.6 8.4 L17.4 28 L16 29.6 L14.6 28 L14.4 8.4 C14.4 5.6 14.8 3.8 16 2.5 Z"/>
      <rect x="18.1" y="20" width="2" height="4.4" rx=".9" fill="${GOLD}"/><rect x="11.9" y="20" width="2" height="4.4" rx=".9" fill="${GOLD}"/>`
  },
  "hubs-vs-small-airports": {
    name: "Bush plane", rarity: "SR", tip: [16, 2.2],
    shapes: `<rect x="1" y="10" width="30" height="3.6" rx="1.4" fill="${PURPLE}"/><rect x="11" y="25" width="10" height="2.8" rx="1.1" fill="${PURPLE}"/>
      <path fill="${PURPLE}" d="M16 3.4 C17.9 4 18.4 6 18.4 9 L17.6 25.5 L16 29 L14.4 25.5 L13.6 9 C13.6 6 14.1 4 16 3.4 Z"/>
      <rect x="11.4" y="2" width="9.2" height="1.4" rx=".7" fill="${DARK}"/><circle cx="16" cy="3.6" r="1.3" fill="${GOLD}"/>`
  },
  "on-time-performance": {
    name: "Supersonic jet", rarity: "SSR", tip: [16, 0.8],
    shapes: `<path fill="${PURPLE}" d="M16 9 L28.5 26 L28.5 27.6 L16 25.2 L3.5 27.6 L3.5 26 Z"/>
      <path fill="${PURPLE}" d="M16 0.8 L17 5 L17 26.5 L16 30.5 L15 26.5 L15 5 Z"/>
      <rect x="18.6" y="24.6" width="1.6" height="3.6" rx=".6" fill="${GOLD}"/><rect x="20.6" y="24.6" width="1.6" height="3.6" rx=".6" fill="${GOLD}"/>
      <rect x="11.8" y="24.6" width="1.6" height="3.6" rx=".6" fill="${GOLD}"/><rect x="9.8" y="24.6" width="1.6" height="3.6" rx=".6" fill="${GOLD}"/>`
  },
  "capacity-vs-connectivity": {
    name: "Helicopter", rarity: "SSR", tip: [16, 4.4],
    shapes: `<rect x="15.1" y="15" width="1.8" height="14" rx=".8" fill="${PURPLE}"/><rect x="12" y="27.6" width="8" height="1.6" rx=".7" fill="${GOLD}"/>
      <ellipse cx="16" cy="11" rx="4.6" ry="6.6" fill="${PURPLE}"/><ellipse cx="16" cy="8.6" rx="2.6" ry="2.4" fill="#cdbcf5"/>
      <rect x="1.5" y="10.2" width="29" height="1.6" rx=".8" fill="${DARK}" transform="rotate(32 16 11)"/>
      <rect x="1.5" y="10.2" width="29" height="1.6" rx=".8" fill="${DARK}" transform="rotate(-32 16 11)"/>
      <circle cx="16" cy="11" r="1.4" fill="${GOLD}"/>`
  }
};
const ORDER = Object.keys(AIRCRAFT);

function svg(a, size = 32) {
  // A unique id per aircraft: several drawings can share one page (the unlock card), and a shared id would
  // make every <use> point at the first drawing.
  const id = "aircraft-" + a.name.toLowerCase().replace(/[^a-z]+/g, "-");
  const body = `<defs><g id="${id}">${a.shapes}</g></defs>
    <use href="#${id}" stroke="#ffffff" stroke-width="2.6" stroke-linejoin="round"/><use href="#${id}"/>`;
  const inner = a.rotate === false ? body : `<g transform="rotate(-45 16 16)">${body}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">${inner}</svg>`;
}

// Where the rotated nose lands, rounded to a whole pixel, kept inside the image.
function hotspot(a) {
  const [x, y] = a.tip;
  if (a.rotate === false) return [x, y];
  const t = (-45 * Math.PI) / 180, dx = x - 16, dy = y - 16;
  const clamp = (v) => Math.max(0, Math.min(31, Math.round(v)));
  return [clamp(16 + dx * Math.cos(t) - dy * Math.sin(t)), clamp(16 + dx * Math.sin(t) + dy * Math.cos(t))];
}

const url = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const slug = location.pathname.replace(/\.html$/, "").split("/").filter(Boolean).pop() || "home";
const key = AIRCRAFT[slug] ? slug : slug === "index" ? "home" : null;

if (key) {
  const a = AIRCRAFT[key];
  const [hx, hy] = hotspot(a);
  const style = document.createElement("style");
  style.textContent = `@media (hover: hover) and (pointer: fine) {
  html { cursor: ${url(svg(a))} ${hx} ${hy}, auto; }
  input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea { cursor: text; }
  a[href], button:not(:disabled), summary, select, label, [role=button], input[type=range], input[type=checkbox], input[type=radio] { cursor: pointer; }
}`;
  document.head.append(style);

  // Collection: remember which aircraft this browser has met; show a card the first time.
  let seen = [];
  try { seen = JSON.parse(localStorage.getItem("gacha-aircraft") || "[]"); } catch { /* storage blocked: no card */ }
  if (!seen.includes(key)) {
    seen.push(key);
    try { localStorage.setItem("gacha-aircraft", JSON.stringify(seen)); } catch { /* ignore */ }
    const count = ORDER.filter((k) => seen.includes(k)).length;
    const card = document.createElement("div");
    card.className = "aircraft-card";
    card.dataset.tier = a.rarity.toLowerCase();
    card.setAttribute("role", "status");
    card.innerHTML = `<span class="aircraft-art" aria-hidden="true">${svg(a, 44)}</span>
      <span class="aircraft-text"><span class="aircraft-kicker">New aircraft unlocked <span class="rarity">${a.rarity}</span></span>
      <strong>${a.name}</strong><span class="aircraft-count">${count} of ${ORDER.length} collected${count === ORDER.length ? " - full set!" : ""}</span></span>
      <button type="button" class="aircraft-close" aria-label="Dismiss">&times;</button>`;
    const close = () => { card.classList.add("leaving"); setTimeout(() => card.remove(), 300); };
    card.querySelector(".aircraft-close").addEventListener("click", close);
    document.body.append(card);
    requestAnimationFrame(() => card.classList.add("shown"));
    setTimeout(close, 5000);
  }
}
// Exported for previewing the drawings outside the site.
export {AIRCRAFT, svg, hotspot};
