---
title: Traffic vs. state population
toc: false
---

<style>
#observablehq-main {
  max-width: 1450px;
  margin: auto;
  padding: 16px 24px;
  overflow-anchor: none;
}
.q3-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: 5px 0;
}

.q3-stat {
  background: var(--card, rgba(148, 163, 184, .08));
  border: 1px solid var(--line, #94a3b855);
  border-radius: 10px;
  padding: 8px 12px;
  line-height: 1.3;
  min-width: 0;
  font-family: var(--display, system-ui);
}

.q3-stat > div:first-child {
  font-size: 13px;
  font-weight: 600;
  color: var(--muted, currentColor);
}

.q3-number {
  font-size: clamp(1.15rem, 2vw, 1.6rem);
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  margin: 2px 0;
  overflow-wrap: anywhere;
}

.q3-small, .q3-caption {
  font-size: 13px;
  opacity: .85;
  margin: 4px 0;
}

.q3-rank-comparison { overflow-x: auto; }
.q3-rank-comparison svg { display: block; height: auto; }
.q3-rank-comparison:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

.q3-stat .q3-small {
  margin: 2px 0 0;
  line-height: 1.3;
}

#observablehq-main h2 {
  margin-top: 28px;
  padding-top: 16px;
  margin-bottom: 8px;
}

#observablehq-main .page-summary {
  margin-bottom: 12px;
}

#observablehq-main .defs {
  margin-bottom: 14px;
}

.q3-year-picker {
  display: flex;
  align-items: center;
  gap: 12px;
}

.q3-ruler {
  position: relative;
  width: 122px;
}

.q3-ruler-scroll {
  height: 120px;
  box-sizing: border-box;
  padding: 48px 0;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  scroll-snap-type: y mandatory;
  scrollbar-width: none;
  mask-image: linear-gradient(transparent, black 15%, black 85%, transparent);
}

.q3-ruler-scroll::-webkit-scrollbar {
  display: none;
}

.q3-ruler-scroll:focus-visible {
  outline: 2px solid #5285b8;
  outline-offset: -2px;
}

.q3-year-tick {
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6px;
  scroll-snap-align: center;
  cursor: pointer;
  font-size: 13px;
  color: inherit;
  opacity: .8;
  font-variant-numeric: tabular-nums;
}

.q3-year-tick::after {
  content: "";
  width: 22px;
  border-top: 2px solid currentColor;
}

.q3-year-tick.major::after {
  width: 36px;
  border-top-width: 3px;
}

.q3-year-tick.active {
  opacity: 1;
  font-weight: 700;
}

.q3-year-tick.active::after {
  border-color: var(--accent, #5285b8);
}

.q3-ruler::after {
  content: "";
  position: absolute;
  right: 6px;
  top: 50%;
  width: 48px;
  border-top: 4px solid var(--accent, #5285b8);
  transform: translateY(-50%);
  pointer-events: none;
}

.q3-year-value {
  min-width: 64px;
  font-size: 24px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.q3-year-hint {
  font-size: 11px;
  opacity: .7;
}


.q3-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr) 104px;
  gap: 16px;
  align-items: start;
}
.q3-area {
  container-type: inline-size;
}
.q3-panel {
  min-width: 0;
}
.q3-panel h3 {
  margin: 6px 0;
  font-size: 16px;
}
.q3-panel svg {
  display: block;
  width: 100%;
  height: auto;
}
.q3-panel [tabindex]:focus-visible {
  outline: 2px solid var(--accent, #5285b8);
}
.q3-layout .q3-year-picker {
  align-self: center;
  flex-direction: column;
  gap: 4px;
  text-align: center;
}
.q3-ruler {
  width: 104px;
}
.q3-state {
  margin-top: 8px;
  min-height: 116px;
}
.q3-state .q3-grid {
  margin-bottom: 0;
}
.q3-state .q3-stat {
  padding: 4px 0;
  border: 0;
  background: none;
}
.q3-state .q3-number {
  font-size: clamp(1rem, 1.7vw, 1.35rem);
}
.q3-legend {
  max-width: 340px;
  margin: 4px 0;
  font-size: 12px;
}
.q3-gradient {
  height: 10px;
  border-radius: 2px;
}
.q3-scale {
  display: flex;
  justify-content: space-between;
}
.q3-tooltip.site-tip {
  position: fixed;
  z-index: 1000;
  pointer-events: none;
  max-width: min(240px, calc(100vw - 16px));
  box-sizing: border-box;
  padding: 8px 12px;
  border: 1px solid var(--line, #94a3b8);
  border-radius: 6px;
  background: var(--card, var(--theme-background, white));
  color: var(--theme-foreground, currentColor);
  font: 13px/1.5 var(--display, system-ui);
  box-shadow: 0 3px 12px #0002;
}
.q3-tooltip[hidden] {
  display: none;
}
@container (max-width: 900px) {
  .q3-layout {
    grid-template-columns: minmax(0, 1fr) 104px;
  }
  .q3-map-panel {
    grid-column: 1 / -1;
  }
}
@media (max-width: 550px) {
  .q3-layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .q3-layout .q3-year-picker {
    flex-direction: row;
    justify-content: center;
  }
  .q3-grid {
    grid-template-columns: 1fr;
  }
}
.q3-details {
  border-top: 1px solid #94a3b855;
  margin: 12px 0;
  padding-top: 8px;
}

.q3-details summary {
  cursor: pointer;
  font-weight: 600;
}

</style>

# Traffic vs. state population

<div class="rq" data-tier="r">
<span class="rq-ball" aria-hidden="true">3</span>
<span class="rq-label">Research question 3 of 7 <span class="rarity">R</span> Traffic</span>

How does U.S. domestic departing passenger activity compare with state population, and does Georgia stand out?

</div>

<div class="page-summary">
<span class="page-summary-label">Summary</span>

Across the 49 jurisdictions with comparable data in both years, departing passenger segments per resident barely changed from 2019 to 2025, moving from 2.47 to 2.46. The combined ratio hides a split: 27 jurisdictions rose and 22 fell. Georgia ranked fifth per resident in 2025.

<p class="page-howto"><strong>How to use this page:</strong> scroll the year ruler to change the map, bars, and rank comparison. Click a state or bar to inspect its details.</p>

</div>

<details class="defs">
<summary><span class="defs-title">Definitions</span><span class="defs-hint">Click to see what each term on this page means and where the data comes from</span></summary>
<div class="defs-body">
<ul>
<li><strong>Departing passenger segment:</strong> One passenger carried on a nonstop domestic flight segment departing an airport in the state. Connecting travelers may count multiple times.</li>
<li><strong>Segments per resident:</strong> Departing passenger segments divided by state population. This is not the percentage of residents who flew.</li>
<li><strong>Geographic scope:</strong> 50 states and Washington, D.C.; territories excluded. Only comparable records enter the rankings and aggregate ratio.</li>
<li><strong>Source:</strong> BTS T-100 Domestic Segment, Class F, and U.S. Census annual population estimates, 2015–2025.</li>
</ul>
</div>
</details>

```js
import * as d3 from "npm:d3";
import {feature} from "npm:topojson-client@3";
import {cssColor} from "./components/palette.js";
import {statesBeforeAfter} from "./components/poster-charts.js";
import {tableView} from "./components/viz.js";

const [records, atlas] = await Promise.all([
  FileAttachment("./data/q3_state_year.csv").csv({typed: true}),
  FileAttachment("./data/us-atlas-states-10m.json").json()
]);
const fips = {
  "01":"AL", "02":"AK", "04":"AZ", "05":"AR", "06":"CA", "08":"CO",
  "09":"CT", "10":"DE", "11":"DC", "12":"FL", "13":"GA", "15":"HI",
  "16":"ID", "17":"IL", "18":"IN", "19":"IA", "20":"KS", "21":"KY",
  "22":"LA", "23":"ME", "24":"MD", "25":"MA", "26":"MI", "27":"MN",
  "28":"MS", "29":"MO", "30":"MT", "31":"NE", "32":"NV", "33":"NH",
  "34":"NJ", "35":"NM", "36":"NY", "37":"NC", "38":"ND", "39":"OH",
  "40":"OK", "41":"OR", "42":"PA", "44":"RI", "45":"SC", "46":"SD",
  "47":"TN", "48":"TX", "49":"UT", "50":"VT", "51":"VA", "53":"WA",
  "54":"WV", "55":"WI", "56":"WY"
};
const features = feature(atlas, atlas.objects.states).features
  .map(d => ({...d, code: fips[String(d.id).padStart(2, "0")]}))
  .filter(d => d.code);
const names = new Map(features.map(d => [d.code, d.properties.name]));
const rows = records.filter(d => names.has(d.state) && Number.isFinite(d.passengers)
  && Number.isFinite(d.population) && d.population > 0)
  .map(d => ({...d, rate: d.passengers / d.population}));
const number = d3.format(",.0f");
const rate = d3.format(".2f");
const maxRate = d3.scaleLinear().domain([0, d3.max(rows, d => d.rate) || 1]).nice().domain()[1];
const color = d3.scaleSequential(d3.interpolateLab(cssColor("--viz-seq-lo"), cssColor("--viz-seq-hi")))
  .domain([0, maxRate]);
const selectedState = Mutable("GA");
function chooseState(code) {
  selectedState.value = code;
}
```

```js
const yearInput = html`<div class="q3-year-picker">
  <div class="q3-ruler">
    <div class="q3-ruler-scroll" tabindex="0" role="slider" aria-label="Year"
      aria-orientation="vertical" aria-valuemin="2015" aria-valuemax="2025" aria-valuenow="2025">
      ${d3.range(2015, 2026).map(y => html`<div class=${`q3-year-tick ${y % 5 === 0 ? "major" : ""}`} aria-hidden="true">${y}</div>`)}
    </div>
  </div>
  <div><div class="q3-year-value">2025</div><div class="q3-year-hint">Scroll to change year</div></div>
</div>`;
const ruler = yearInput.querySelector(".q3-ruler-scroll");
const yearLabel = yearInput.querySelector(".q3-year-value");
const yearTicks = [...ruler.children];
yearInput.value = 2025;
yearTicks[10].classList.add("active");

function selectYear(y) {
  y = Math.max(2015, Math.min(2025, y));
  ruler.scrollTop = (y - 2015) * 24;
  updateYear();
}

function updateYear() {
  const y = Math.max(2015, Math.min(2025, 2015 + Math.round(ruler.scrollTop / 24)));
  yearLabel.textContent = y;
  ruler.setAttribute("aria-valuenow", y);
  yearTicks.forEach((tick, i) => tick.classList.toggle("active", i === y - 2015));
  if (yearInput.value !== y) {
    yearInput.value = y;
    yearInput.dispatchEvent(new Event("input", {bubbles: true}));
  }
}

// Redraw after scrolling settles.
let scrollTimer;
ruler.onscroll = () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(updateYear, 100);
};
yearTicks.forEach((tick, i) => tick.onclick = () => selectYear(2015 + i));
ruler.onkeydown = event => {
  const y = yearInput.value;
  const next = {ArrowUp: y - 1, ArrowDown: y + 1, Home: 2015, End: 2025}[event.key];
  if (next !== undefined) {
    event.preventDefault();
    selectYear(next);
  }
};

const year = Generators.input(yearInput);
invalidation.then(() => clearTimeout(scrollTimer));
```

## Where is airport traffic high relative to population?

The map shows where high ratios occur, and the bars show how far apart the states are. Both use departing passenger segments divided by population and keep their scales fixed across years. Neutral map cells indicate missing comparable data.

```js
const stats = html`<div class="q3-grid"></div>`;
const details = html`<div class="q3-stat q3-state"></div>`;
const mapSvg = d3.create("svg")
  .attr("viewBox", "0 0 640 400")
  .attr("aria-label", "US state passenger segments per resident");
const projection = d3.geoAlbersUsa().fitExtent([[8, 8], [632, 392]], {
  type: "FeatureCollection", features
});
const mapPaths = mapSvg.append("g")
  .selectAll("path")
  .data(features)
  .join("path")
  .attr("d", d3.geoPath(projection))
  .attr("tabindex", 0)
  .attr("role", "button")
  .attr("cursor", "pointer");

const barSvg = d3.create("svg")
  .attr("viewBox", "0 0 420 440")
  .attr("aria-label", "Top 15 states by passenger segments per resident");
const x = d3.scaleLinear().domain([0, maxRate]).range([42, 365]);
const y = d3.scaleBand().domain(d3.range(15)).range([12, 402]).padding(.22);
barSvg.append("g")
  .attr("transform", "translate(0,402)")
  .call(d3.axisBottom(x).ticks(5))
  .attr("font-size", 13);
const bars = barSvg.append("g");
const reference = barSvg.append("line")
  .attr("y1", 8)
  .attr("y2", 402)
  .attr("stroke", "currentColor")
  .attr("stroke-dasharray", "4 4")
  .attr("pointer-events", "none");
const legend = html`<div class="q3-legend">
  <div>Segments per resident</div>
  <div class="q3-gradient"></div>
  <div class="q3-scale"><span>0</span><span>${rate(maxRate)}</span></div>
</div>`;
legend.querySelector(".q3-gradient").style.background = `linear-gradient(to right, ${d3.range(11).map(i => color(maxRate * i / 10)).join(",")})`;
const layout = html`<div class="q3-area">
  ${stats}
  <div class="q3-layout">
    <section class="q3-panel q3-map-panel">
      <h3>Geographic distribution</h3>
      ${mapSvg.node()}
      ${legend}
      <p class="q3-caption">Figure 1a. Passenger segments per resident.</p>
      ${details}
    </section>
    <section class="q3-panel">
      <h3>Top 15 states</h3>
      ${barSvg.node()}
      <p class="q3-caption">Figure 1b. Segments per resident. Dashed line: aggregate ratio.</p>
    </section>
    ${yearInput}
  </div>
</div>`;
display(layout);
requestAnimationFrame(() => selectYear(2025));

const tip = html`<div class="site-tip q3-tooltip" hidden></div>`;
document.body.append(tip);
function hideTip() {
  tip.hidden = true;
}
function showTip(event, code, row, year) {
  const target = event.currentTarget.getBoundingClientRect();
  const keyboard = event.type === "focus";
  const px = keyboard ? target.left + target.width / 2 : event.clientX;
  const py = keyboard ? target.top : event.clientY;
  tip.replaceChildren(html`<div>
    <strong>${names.get(code)} (${code}) · ${year}</strong><br>
    ${row ? html`<span>Departing passengers: ${number(row.passengers)}<br>
    Population: ${number(row.population)}<br>
    Segments per resident: ${rate(row.rate)}</span>` : "No comparable data"}
  </div>`);
  tip.hidden = false;
  const left = Math.max(8, Math.min(px + 12, window.innerWidth - tip.offsetWidth - 8));
  const top = py - tip.offsetHeight - 8;
  tip.style.left = `${left}px`;
  tip.style.top = `${Math.max(8, Math.min(top >= 8 ? top : py + 12, window.innerHeight - tip.offsetHeight - 8))}px`;
}
function keyboardSelect(event, code) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    chooseState(code);
  }
}
window.addEventListener("scroll", hideTip, true);
invalidation.then(() => {
  window.removeEventListener("scroll", hideTip, true);
  tip.remove();
});
```

```js
const annual = rows.filter(d => d.year === year).sort((a, b) => b.rate - a.rate);
const byCode = new Map(annual.map(d => [d.state, d]));
const topStates = annual.slice(0, 15);
const georgia = byCode.get("GA");
const gaRank = georgia ? 1 + annual.filter(d => d.rate > georgia.rate).length : null;
const ratio = d3.sum(annual, d => d.passengers) / d3.sum(annual, d => d.population);
```

```js
{
  hideTip();
  stats.replaceChildren();
  const cards = [
    ["Highest state ratio", annual[0] ? `${annual[0].state} · ${rate(annual[0].rate)}` : "N/A"],
    ["Georgia's rank", gaRank ? `#${gaRank} of ${annual.length}` : "N/A"],
    [`Aggregate ratio (${annual.length} states/DC)`, Number.isFinite(ratio) ? rate(ratio) : "N/A"]
  ];
  for (const [label, value] of cards) {
    stats.append(html`<div class="q3-stat"><div>${label}</div><div class="q3-number">${value}</div></div>`);
  }
  mapPaths.attr("fill", d => byCode.has(d.code) ? color(byCode.get(d.code).rate) : cssColor("--viz-grid"))
    .attr("aria-label", d => `${names.get(d.code)}, ${byCode.has(d.code) ? rate(byCode.get(d.code).rate) + " segments per resident" : "no data"}`)
    .on("click", (event, d) => chooseState(d.code))
    .on("keydown", (event, d) => keyboardSelect(event, d.code))
    .on("pointerenter pointermove focus", (event, d) => showTip(event, d.code, byCode.get(d.code), year))
    .on("pointerleave blur", hideTip);

  const groups = bars.selectAll("g.state-bar")
    .data(topStates, d => d.state)
    .join(enter => {
      const g = enter.append("g").attr("class", "state-bar");
      g.append("rect");
      g.append("text").attr("class", "code");
      g.append("text").attr("class", "value");
      return g;
    })
    .attr("transform", (d, i) => `translate(0,${y(i)})`);
  groups.select("rect")
    .attr("x", x(0))
    .attr("width", d => x(d.rate) - x(0))
    .attr("height", y.bandwidth())
    .attr("tabindex", 0)
    .attr("role", "button")
    .attr("cursor", "pointer")
    .attr("aria-label", d => `${names.get(d.state)}, ${rate(d.rate)} segments per resident`)
    .on("click", (event, d) => chooseState(d.state))
    .on("keydown", (event, d) => keyboardSelect(event, d.state))
    .on("pointerenter pointermove focus", (event, d) => showTip(event, d.state, d, year))
    .on("pointerleave blur", hideTip);
  groups.select("text.code")
    .attr("x", 35)
    .attr("y", y.bandwidth() / 2)
    .attr("dominant-baseline", "middle")
    .attr("text-anchor", "end")
    .attr("font-size", 13)
    .attr("fill", "currentColor")
    .text(d => d.state);
  groups.select("text.value")
    .attr("x", d => x(d.rate) + 6)
    .attr("y", y.bandwidth() / 2)
    .attr("dominant-baseline", "middle")
    .attr("font-size", 13)
    .attr("fill", "currentColor")
    .text(d => rate(d.rate));
  reference.attr("x1", x(ratio)).attr("x2", x(ratio))
    .attr("visibility", Number.isFinite(ratio) ? "visible" : "hidden");

}
const renderedYear = year;
```

```js
{
  mapPaths
    .attr("stroke", d => d.code === selectedState ? cssColor("--viz-ink") : cssColor("--viz-surface"))
    .attr("stroke-width", d => d.code === selectedState ? 3 : 1)
    .attr("aria-pressed", d => d.code === selectedState);
  bars.selectAll("rect")
    .attr("fill", d => d.state === selectedState ? cssColor("--viz-s3") : color(d.rate))
    .attr("stroke", d => d.state === selectedState ? cssColor("--viz-ink") : "none")
    .attr("aria-pressed", d => d.state === selectedState);
  const current = byCode.get(selectedState);
  const rank = current ? 1 + annual.filter(d => d.rate > current.rate).length : null;
  const values = [
    ["Departing passengers", current ? number(current.passengers) : "N/A"],
    ["Population", current ? number(current.population) : "N/A"],
    ["Segments / resident", current ? rate(current.rate) : "N/A"]
  ];
  const grid = html`<div class="q3-grid"></div>`;
  for (const [label, value] of values) {
    grid.append(html`<div class="q3-stat"><div>${label}</div><div class="q3-number">${value}</div></div>`);
  }
  details.replaceChildren(html`<strong>${names.get(selectedState)} (${selectedState}) · ${renderedYear}</strong>`, grid,
    html`<div class="q3-caption">${rank ? `Rank #${rank} of ${annual.length}` : "No comparable data"}${rank > 15 ? " · outside top 15" : ""}</div>`);
}
```

## How population changes the rankings

Each line connects the same jurisdiction’s two ranks in ${year}. The chart shows jurisdictions in the top seven on either measure. The table includes every jurisdiction with comparable data.

```js
const comparisonWidth = Math.max(860, Math.min(width, 1120));
const comparison = statesBeforeAfter(annual, {
  width: comparisonWidth,
  height: 475,
  year,
  headings: ["Total passenger segments", "Segments per resident"],
  palette: {
    ink: "var(--viz-ink)", muted: "var(--viz-ink-2)", faint: "var(--viz-muted)",
    axis: "var(--viz-axis)", grid: "var(--viz-grid)", teal: "var(--viz-gain)", red: "var(--viz-loss)"
  }
});
const byVolume = d3.sort(annual, (d) => -d.passengers).map((d, i) => ({...d, volumeRank: i + 1}));
const residentRanks = new Map(annual.map((d, i) => [d.state, i + 1]));
display(html`<div class="q3-rank-comparison" tabindex="0" role="region" aria-label="State rank comparison. Scroll horizontally if needed.">${comparison}</div>`);
display(tableView(`Table: state rankings by total traffic and per resident, ${year}`, byVolume, [
  {label: "State", value: (d) => names.get(d.state)},
  {label: "Total rank", value: (d) => d.volumeRank},
  {label: "Departing segments", value: (d) => number(d.passengers)},
  {label: "Per-resident rank", value: (d) => residentRanks.get(d.state)},
  {label: "Segments per resident", value: (d) => rate(d.rate)}
]));
```

In 2025, California ranked **first by total departing segments** and **19th per resident**, while Hawaii ranked **17th by total volume** and **first per resident**.

## Key findings

```js
{
  const leader = annual[0];
  const difference = georgia && ratio > 0
    ? 100 * (georgia.rate / ratio - 1)
    : null;
  const list = html`<ul></ul>`;

  if (leader) {
    list.append(html`<li><strong>Highest passenger activity:</strong> ${names.get(leader.state)} leads in ${year} with ${rate(leader.rate)} departing passenger segments per resident.</li>`);
  } else {
    list.append(html`<li>No comparable records are available for ${year}.</li>`);
  }

  if (georgia) {
    list.append(html`<li><strong>Georgia's position:</strong> Georgia ranks #${gaRank} among ${annual.length} comparable jurisdictions, with ${rate(georgia.rate)} segments per resident.</li>`);
  } else {
    list.append(html`<li>Georgia has no comparable record for ${year}.</li>`);
  }

  if (difference !== null) {
    const direction = difference >= 0 ? "higher" : "lower";
    list.append(html`<li><strong>Comparison with the aggregate:</strong> Georgia's ratio is ${Math.abs(difference).toFixed(1)}% ${direction} than the aggregate ratio of ${rate(ratio)}.</li>`);
  }

  display(list);
  display(html`<p class="q3-caption">The aggregate ratio covers ${annual.length} comparable state/DC records in ${year}, out of 51 jurisdictions.</p>`);
}
```

### What changed since 2019?

Montana had the largest percentage increase among jurisdictions with data in both years. Its ratio rose **30.3%**, from **2.24 to 2.92** segments per resident. Texas shows how the denominator matters: departing passenger segments grew **7.7%**, while population grew **9.9%**. Its ratio fell from **2.83 to 2.77** even as airports handled more passengers.

**Georgia’s rank held steady while its ratio fell.** Georgia ranked fifth in both 2019 and 2025, but its ratio fell from 4.66 to 4.14. Departing passenger segments fell 5.6% and population grew 6.2%, both pushing the ratio down.

**Most of Georgia’s traffic departed from ATL.** Atlanta’s ATL airport accounted for 94.5% of the state’s departing passenger segments in 2025. One airport strongly shapes the statewide result.

### Why it matters

Population alone can give an incomplete picture of airport activity. Hawaii and Alaska handled about 11.7 and 7.0 departing passenger segments per resident in 2025. Comparing those ratios with Georgia’s 4.14 shows how much airport activity can vary for a given population. Use total segments to compare the amount of traffic and the ratio to find places with high airport activity for their size.

Visitor traffic, connections, and reliance on air service are possible explanations worth investigating. Each departing passenger adds a segment, including visitors and connecting travelers. Estimating how often residents fly or how much traffic connects at a hub would require passenger residency and complete itineraries.

Traffic totals tell us how much activity airports handle. To understand what that service offers travelers, we also need to ask where they can fly nonstop and how those options have changed. [Nonstop routes](./nonstop-routes) answers that next.

<details class="q3-details">
<summary>Methodology and references</summary>

BTS T-100 Domestic Segment Class F records were grouped by origin state and year. Departing passenger segments were summed across airports in each state and joined to same-year U.S. Census population estimates.

**Calculation:** Segments per resident = state departing passenger segments / state population.

Records with missing passenger totals or missing or nonpositive population are excluded. The aggregate ratio divides total comparable passenger segments by total comparable population.

Passenger segments include visitors and connecting passengers, not just residents. The map and ranked bars use fixed scales across 2015–2025 for consistent comparisons.

**Inputs:** `q3_state_year.csv` (2015–2025). ATL’s 2025 share uses Class F airport totals from `q2_airport_year_F.csv` divided by Georgia’s state total.

**Geographic boundaries:** [US Atlas](https://github.com/topojson/us-atlas).

**References:** [BTS T-100](https://www.transtats.bts.gov/DatabaseInfo.asp?QO_VQ=EED) · [U.S. Census population estimates](https://www.census.gov/programs-surveys/popest.html).

</details>

<p class="page-credit">Views built by Joe Perinchery.</p>
