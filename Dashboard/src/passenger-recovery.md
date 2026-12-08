---
title: Passenger traffic recovery
toc: false
---

<style>
#observablehq-main {
  max-width: 1450px;
  margin: auto;
  padding: 16px 24px;
  overflow-anchor: none;
}

.q2-toolbar, .q2-selection, .q2-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 4px 0;
}

.q2-toolbar {
  justify-content: space-between;
}

.q2-toolbar form {
  margin: 0;
}

.q2-search {
  width: min(270px, 100%);
}

.q2-search input {
  width: 100%;
  box-sizing: border-box;
  font: 14px var(--display, system-ui);
  background: var(--card, transparent);
  color: inherit;
  border: 1px solid var(--line, #94a3b855);
  border-radius: 8px;
  padding: 6px 10px;
}

.q2-selection button, .q2-search button {
  font: inherit;
  color: inherit;
  background: transparent;
  border: 1px solid #94a3b855;
  border-radius: 4px;
  padding: 4px 8px;
  cursor: pointer;
}

.q2-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: 5px 0;
}

.q2-stat {
  background: var(--card, rgba(148, 163, 184, .08));
  border: 1px solid var(--line, #94a3b855);
  border-radius: 10px;
  padding: 8px 12px;
  line-height: 1.3;
  min-width: 0;
  font-family: var(--display, system-ui);
}

.q2-stat > div:first-child {
  font-size: 13px;
  font-weight: 600;
  color: var(--muted, currentColor);
}

.q2-number {
  font-size: clamp(1.15rem, 2vw, 1.6rem);
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  margin: 2px 0;
  overflow-wrap: anywhere;
}

.q2-small, .q2-caption {
  font-size: 13px;
  opacity: .85;
  margin: 4px 0;
}

.q2-stat .q2-small {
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

.q2-geography {
  container-type: inline-size;
}

.q2-pair {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
  gap: 20px;
  align-items: start;
}

.q2-panel {
  min-width: 0;
}

.q2-panel-heading {
  min-height: 42px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0 0 4px;
}

.q2-main-toolbar {
  justify-content: flex-start;
  gap: 8px 16px;
  margin-bottom: 8px;
}

.q2-main-toolbar .q2-search {
  margin-left: auto;
}

.q2-panel h3 {
  font-size: 16px;
  margin: 4px 0;
}

.q2-share-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
}

.q2-chart {
  position: relative;
  min-width: 0;
  overflow-x: auto;
}

.q2-chart svg {
  display: block;
  width: 100%;
  height: auto;
}

.q2-legend {
  font-size: 13px;
  margin: 2px 0;
}

.q2-legend span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.q2-legend svg {
  width: 30px;
  height: 16px;
}

.q2-details {
  border-top: 1px solid #94a3b855;
  margin: 12px 0;
  padding-top: 8px;
}

.q2-details summary {
  cursor: pointer;
  font-weight: 600;
}

.q2-year-picker {
  display: flex;
  align-items: center;
  gap: 12px;
}

.q2-ruler {
  position: relative;
  width: 122px;
}

.q2-ruler-scroll {
  height: 120px;
  box-sizing: border-box;
  padding: 48px 0;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  scroll-snap-type: y mandatory;
  scrollbar-width: none;
  mask-image: linear-gradient(transparent, black 15%, black 85%, transparent);
}

.q2-ruler-scroll::-webkit-scrollbar {
  display: none;
}

.q2-ruler-scroll:focus-visible {
  outline: 2px solid #5285b8;
  outline-offset: -2px;
}

.q2-year-tick {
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

.q2-year-tick::after {
  content: "";
  width: 22px;
  border-top: 2px solid currentColor;
}

.q2-year-tick.major::after {
  width: 36px;
  border-top-width: 3px;
}

.q2-year-tick.active {
  opacity: 1;
  font-weight: 700;
}

.q2-year-tick.active::after {
  border-color: var(--accent, #5285b8);
}

.q2-ruler::after {
  content: "";
  position: absolute;
  right: 6px;
  top: 50%;
  width: 48px;
  border-top: 4px solid var(--accent, #5285b8);
  transform: translateY(-50%);
  pointer-events: none;
}

.q2-year-value {
  min-width: 64px;
  font-size: 24px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.q2-year-hint {
  font-size: 11px;
  opacity: .7;
}

.q2-share-layout .q2-year-picker {
  flex-direction: column;
  gap: 2px;
  text-align: center;
}

.q2-share-layout .q2-ruler {
  width: 100px;
}

.q2-panel .q2-chart > svg {
  min-width: 360px;
}

.q2-chart [tabindex]:focus-visible,
.q2-search input:focus-visible {
  outline: 2px solid var(--accent, #5285b8);
  outline-offset: 2px;
}

.q2-selection button:hover:not(:disabled) {
  border-color: var(--accent, #5285b8);
  color: var(--accent, #5285b8);
}

.q2-selection button:disabled {
  opacity: .55;
  cursor: default;
}

.q2-chart .site-tip {
  position: absolute;
  pointer-events: none;
  z-index: 4;
  max-width: 230px;
  box-sizing: border-box;
  padding: 8px 12px;
  border: 1px solid var(--line, #94a3b8);
  border-radius: 6px;
  background: var(--card, var(--theme-background, white));
  color: var(--theme-foreground, #172033);
  font: 13px/1.5 var(--display, system-ui);
  box-shadow: 0 3px 12px #0002;
  white-space: normal;
}

.q2-chart .site-tip[hidden] {
  display: none;
}

.q2-share-layout .q2-chart {
  max-height: 390px;
  overflow-y: auto;
}


@container (max-width: 900px) {
  .q2-pair {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 1050px) {
  .q2-pair {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 550px) {
  #observablehq-main {
    padding: 12px;
  }
  .q2-grid {
    grid-template-columns: 1fr;
  }
  .q2-share-layout {
    grid-template-columns: 1fr;
  }
  .q2-share-layout .q2-year-picker {
    flex-direction: row;
    justify-content: center;
  }
  .q2-chart > svg {
    min-width: 340px;
  }
}
</style>

# Passenger traffic recovery

<div class="rq" data-tier="r">
<span class="rq-ball" aria-hidden="true">2</span>
<span class="rq-label">Research question 2 of 7 <span class="rarity">R</span> Traffic</span>

How has U.S. domestic scheduled passenger traffic and capacity changed from 2015 to 2025, and how did states and airports recover relative to 2019?
</div>

<div class="page-summary">
<span class="page-summary-label">Summary</span>

The first chart compares national passengers, available seats, and performed departures. The next two charts compare the recovery of selected states or airports and their share of the national total for the chosen metric.

<p class="page-howto"><strong>How to use this page:</strong> start with the national chart, then choose states or airports and select passengers, seats or departures. Search for locations to compare their recovery, and scroll the year ruler beside the share chart to update the national totals and traffic shares.</p>

</div>

<details class="defs">
<summary><span class="defs-title">Definitions</span><span class="defs-hint">Click to see what each term on this page means and where the data comes from</span></summary>
<div class="defs-body">
<ul>
<li><strong>Passenger segments:</strong> passengers carried on domestic flight segments, not unique travelers.</li>
<li><strong>Available seats:</strong> seats available on performed passenger flight segments.</li>
<li><strong>Performed departures:</strong> departures that actually took place, not scheduled-but-cancelled flights.</li>
<li><strong>Recovery index:</strong> 100 × current-year traffic ÷ 2019 traffic. A value of 100 matches 2019; 120 means 20% above 2019.</li>
<li><strong>National share:</strong> a location's total for the selected metric divided by the national total for that metric in the same year.</li>
<li><strong>Source:</strong> BTS T-100 Domestic Segment, Class F scheduled passenger/cargo service, 2015–2025.</li>
</ul>
</div>
</details>

```js
import * as d3 from "npm:d3";
import {cssColor, seriesColors} from "./components/palette.js";

const national = await FileAttachment("./data/q2_national_year_F.csv").csv({typed: true});
const airports = await FileAttachment("./data/q2_airport_year_F.csv").csv({typed: true});
const years = d3.range(2015, 2026);
const fields = [
  {key: "passengers", label: "Passengers", color: cssColor("--viz-s1")},
  {key: "seats", label: "Available seats", color: cssColor("--viz-s2")},
  {key: "departures_performed", label: "Performed departures", color: cssColor("--viz-s3")}
];
const number = d3.format(",.0f");
const pct = d3.format("+.1f");
const base = national.find(d => d.year === 2019);
const dashes = ["", "7 4", "2 4", "10 3 2 3", "5 3 2 3"];
const shapes = [d3.symbolCircle, d3.symbolSquare, d3.symbolTriangle, d3.symbolDiamond, d3.symbolCross];

function index(value, baseline) {
  return Number.isFinite(value) && Number.isFinite(baseline) && baseline > 0 ? 100 * value / baseline : null;
}

function chartTooltip(chart) {
  const tip = html`<div class="site-tip" hidden></div>`;
  chart.append(tip);

  function show(event, content) {
    const box = chart.getBoundingClientRect();
    const target = event.currentTarget.getBoundingClientRect();
    const keyboard = event.type === "focus";
    const x = (keyboard ? target.left + target.width / 2 : event.clientX) - box.left;
    const y = (keyboard ? target.top : event.clientY) - box.top;

    tip.replaceChildren(content);
    tip.hidden = false;
    const left = Math.max(0, Math.min(x + 12, chart.clientWidth - tip.offsetWidth - 4));
    const above = y - tip.offsetHeight - 8;
    const top = above >= 0 ? above : Math.max(0, Math.min(y + 12, chart.clientHeight - tip.offsetHeight));
    tip.style.left = `${left + chart.scrollLeft}px`;
    tip.style.top = `${top + chart.scrollTop}px`;
  }

  function hide() {
    tip.hidden = true;
  }

  chart.addEventListener("scroll", hide);
  return {show, hide};
}

function lineChart(lines, width = 1000, height = 270) {
  const margin = {top: 26, right: 24, bottom: 40, left: 52};
  const chart = html`<div class="q2-chart"></div>`;
  const tip = chartTooltip(chart);
  const x = d3.scaleLinear().domain([2015, 2025]).range([margin.left, width - margin.right]);
  const max = d3.max(lines.flatMap(s => s.values), d => d.value) ?? 110;
  const y = d3.scaleLinear().domain([0, Math.max(110, max * 1.1)]).nice().range([height - margin.bottom, margin.top]);
  const svg = d3.create("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("role", "img")
    .attr("aria-label", "Recovery index by year; 2019 equals 100");
  svg.append("g")
    .selectAll("line")
    .data(y.ticks(5))
    .join("line")
    .attr("x1", margin.left)
    .attr("x2", width - margin.right)
    .attr("y1", y)
    .attr("y2", y)
    .attr("stroke", "currentColor")
    .attr("opacity", .12);
  svg.append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(d3.axisBottom(x).tickValues(width < 700 ? [2015, 2017, 2019, 2021, 2023, 2025] : years).tickFormat(d3.format("d")))
    .attr("font-size", 13);
  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y).ticks(5))
    .attr("font-size", 13);
  svg.append("line")
    .attr("x1", margin.left)
    .attr("x2", width - margin.right)
    .attr("y1", y(100))
    .attr("y2", y(100))
    .attr("stroke", "currentColor")
    .attr("stroke-dasharray", "4 4")
    .attr("opacity", .6);
  svg.append("text")
    .attr("x", margin.left + 5)
    .attr("y", y(100) - 6)
    .attr("font-size", 13)
    .attr("fill", "currentColor")
    .text("2019 = 100");
  const path = d3.line().defined(d => Number.isFinite(d.value)).x(d => x(d.year)).y(d => y(d.value));
  const legend = html`<div class="q2-legend"></div>`;
  for (const [i, series] of lines.entries()) {
    const shape = d3.symbol().type(shapes[i % 5]).size(48)();
    const dash = dashes[i % 5];
    svg.append("path")
      .datum(series.values)
      .attr("d", path)
      .attr("fill", "none")
      .attr("stroke", series.color)
      .attr("stroke-width", 2.4)
      .attr("stroke-dasharray", dash);
    const markers = svg.append("g")
      .selectAll("path")
      .data(series.values.filter(d => Number.isFinite(d.value)))
      .join("path")
      .attr("d", shape)
      .attr("transform", d => `translate(${x(d.year)},${y(d.value)})`)
      .attr("fill", series.color)
      .attr("stroke", "var(--theme-background, white)")
      .attr("stroke-width", 1)
      .attr("tabindex", 0)
      .attr("aria-label", d => `${series.label}, ${d.year}, recovery index ${d.value.toFixed(1)}, actual ${number(d.actual)}`);
    markers.on("pointerenter pointermove focus", (event, d) => {
      const unit = series.key === "seats" ? "seats" : series.key === "departures_performed" ? "departures" : "passenger segments";
      tip.show(event, html`<div>
        <strong>${series.label} · ${d.year}</strong><br>
        Recovery index: ${d.value.toFixed(1)}<br>
        Change vs. 2019: ${pct(d.value - 100)}%<br>
        Actual: ${number(d.actual)} ${unit}
      </div>`);
    });
    markers.on("pointerleave blur", tip.hide);
    const key = d3.create("svg")
      .attr("viewBox", "0 0 30 16");
    key.append("line")
      .attr("x1", 0)
      .attr("x2", 30)
      .attr("y1", 8)
      .attr("y2", 8)
      .attr("stroke", series.color)
      .attr("stroke-width", 2)
      .attr("stroke-dasharray", dash);
    key.append("path")
      .attr("d", shape)
      .attr("transform", "translate(15,8)")
      .attr("fill", series.color);
    legend.append(html`<span>${key.node()} ${series.label}</span>`);
  }
  chart.prepend(svg.node());
  return html`<div>${chart}${legend}</div>`;
}
```

```js
const yearInput = html`<div class="q2-year-picker">
  <div class="q2-ruler">
    <div class="q2-ruler-scroll" tabindex="0" role="slider" aria-label="Year"
      aria-orientation="vertical" aria-valuemin="2015" aria-valuemax="2025" aria-valuenow="2025">
      ${d3.range(2015, 2026).map(y => html`<div class=${`q2-year-tick ${y % 5 === 0 ? "major" : ""}`} aria-hidden="true">${y}</div>`)}
    </div>
  </div>
  <div><div class="q2-year-value">2025</div><div class="q2-year-hint">Scroll to change year</div></div>
</div>`;
const ruler = yearInput.querySelector(".q2-ruler-scroll");
const yearLabel = yearInput.querySelector(".q2-year-value");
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

## 1. National traffic and capacity

Annual traffic is indexed to each measure's 2019 total. An index of 100 means the 2019 level has been reached.

```js
{
  const lines = fields.map(m => ({...m, values: years.map(y => {
    const row = national.find(d => d.year === y);
    return {year: y, actual: row?.[m.key], value: index(row?.[m.key], base?.[m.key])};
  })}));
  display(base ? lineChart(lines) : html`<p>2019 baseline is unavailable.</p>`);
}
```

<p class="q2-caption">Figure 1. National passenger segments, available seats and performed departures, 2015–2025 (2019 = 100). Hover or focus a marker for the index and actual total.</p>

```js
{
  const row = national.find(d => d.year === year);
  const stats = html`<div class="q2-grid"></div>`;
  for (const m of fields) {
    const value = row?.[m.key];
    const idx = index(value, base?.[m.key]);
    stats.append(html`<div class="q2-stat">
      <div>${m.label}</div>
      <div class="q2-number">${Number.isFinite(value) ? number(value) : "Unavailable"}</div>
      <div class="q2-small">${idx === null ? "No valid baseline" : `${pct(idx - 100)}% vs. 2019 · Index ${idx.toFixed(1)}`}</div>
    </div>`);
  }
  display(html`<div><div class="q2-small"><strong>${year} national totals</strong> · Change year using the ruler beside Figure 2b.</div>${stats}</div>`);
}
```

```js
{
  const p20 = national.find(d => d.year === 2020);
  const p25 = national.find(d => d.year === 2025);
  const values = [index(p20?.passengers, base?.passengers), ...fields.map(m => index(p25?.[m.key], base?.[m.key]))];
  if (values.every(Number.isFinite)) display(html`<p><strong>National findings.</strong> In 2020, passenger traffic fell to ${values[0].toFixed(1)}% of its 2019 level. By 2025, passengers reached ${values[1].toFixed(1)}%, seats ${values[2].toFixed(1)}%, and performed departures ${values[3].toFixed(1)}% of their 2019 levels.</p>`);
}
```

## 2. Geographic recovery and traffic contribution

Choose passengers, seats or departures to compare recovery relative to a location's own 2019 baseline (left) with its share of the national total (right).

```js
const levelInput = Inputs.radio(["State", "Airport"], {value: "State", format: d => d === "State" ? "States" : "Airports"});
const level = Generators.input(levelInput);
const metricInput = Inputs.radio(fields.map(d => d.key), {
  value: "passengers",
  format: key => fields.find(d => d.key === key).label
});
const metric = Generators.input(metricInput);
const topInput = Inputs.select([5, 10, 15, 20], {label: "Top", value: 10});
const topN = Generators.input(topInput);

function groupLocations(by) {
  const rows = airports.filter(d => by === "State" ? d.state : d.airport);
  return Array.from(d3.group(rows, d => by === "State" ? d.state : d.airport), ([code, records]) => ({
    code, name: by === "State" ? code : records[0].city,
    rows: d3.rollups(records, values => {
      const totals = {};
      for (const field of fields) {
        const valid = values.filter(d => Number.isFinite(d[field.key]));
        totals[field.key] = valid.length ? d3.sum(valid, d => d[field.key]) : null;
      }
      return totals;
    }, d => d.year)
      .map(([year, totals]) => ({year, ...totals}))
      .sort((a, b) => a.year - b.year)
  }));
}
function baseline(group, key = "passengers") {
  return group.rows.find(d => d.year === 2019)?.[key];
}
function eligibleGroups(groups, key = "passengers") {
  return groups.filter(g => baseline(g, key) > 0)
    .sort((a, b) => baseline(b, key) - baseline(a, key));
}
const states = groupLocations("State");
const locations = groupLocations("Airport");
const stateSelection = Mutable(eligibleGroups(states).slice(0, 5).map(g => g.code));
const airportSelection = Mutable(eligibleGroups(locations).slice(0, 5).map(g => g.code));
function setStates(codes) { stateSelection.value = codes; }
function setAirports(codes) { airportSelection.value = codes; }
```

```js
const groups = level === "State" ? states : locations;
const measure = fields.find(d => d.key === metric);
const eligible = eligibleGroups(groups, metric);
const selected = level === "State" ? stateSelection : airportSelection;
function changeSelection(codes) {
  if (level === "State") setStates(codes);
  else setAirports(codes);
}
```

```js
const searchBox = html`<div class="q2-search"><input type="search" aria-label="Search locations" placeholder="Search states or airports"><div class="q2-selection"></div></div>`;
const searchInput = searchBox.querySelector("input");
const results = searchBox.querySelector("div");
const recoveryPlot = html`<div></div>`;
const sharePlot = html`<div></div>`;
const selectionBox = html`<div class="q2-selection"></div>`;
const shareCaption = html`<p class="q2-caption"></p>`;
const recoveryCaption = html`<p class="q2-caption"></p>`;
const recoveryTitle = html`<h3></h3>`;
const shareTitle = html`<h3></h3>`;
const layout = html`<div class="q2-geography">
  <div class="q2-toolbar q2-main-toolbar">
    ${levelInput}
    ${metricInput}
    ${searchBox}
  </div>
  <div class="q2-pair">
    <section class="q2-panel">
      <div class="q2-panel-heading">${recoveryTitle}</div>
      ${recoveryPlot}
      ${selectionBox}
      ${recoveryCaption}
    </section>
    <section class="q2-panel">
      <div class="q2-toolbar q2-panel-heading">
        ${shareTitle}
        ${topInput}
      </div>
      <div class="q2-share-layout">${sharePlot}${yearInput}</div>
      ${shareCaption}
    </section>
  </div>
</div>`;
display(layout);
requestAnimationFrame(() => { ruler.scrollTop = 10 * 24; });
```

```js
{
  searchInput.placeholder = level === "State" ? "Search state code…" : "Search airport code or city…";
  function showResults() {
    results.replaceChildren();
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return;
    const matches = eligible.filter(g => !selected.includes(g.code) && `${g.code} ${g.name ?? ""}`.toLowerCase().includes(query)).slice(0, 8);
    for (const g of matches) {
      const button = html`<button type="button">+ ${g.code}</button>`;
      button.title = g.name || g.code;
      button.disabled = selected.length >= 5;
      button.onclick = () => { searchInput.value = ""; changeSelection([...selected, g.code]); };
      results.append(button);
    }
    if (!matches.length) results.textContent = "No matching locations.";
  }
  searchInput.oninput = showResults;
  showResults();
  selectionBox.replaceChildren();
  for (const code of selected) {
    const available = eligible.some(g => g.code === code);
    const button = html`<button type="button" aria-label=${`Remove ${code}`}>${code}${available ? "" : " (no baseline)"} ×</button>`;
    button.onclick = () => changeSelection(selected.filter(c => c !== code));
    selectionBox.append(button);
  }
  selectionBox.append(html`<span class="q2-small">${selected.length}/5 selected</span>`);
}
```

```js
{
  recoveryTitle.textContent = `${measure.label} recovery over time`;
  recoveryCaption.textContent = `Figure 2a. Selected locations, each indexed to its own 2019 total for ${measure.label.toLowerCase()}.`;
  const colors = seriesColors();
  const lines = [];
  for (const code of selected) {
    const group = eligible.find(g => g.code === code);
    if (!group) continue;
    const values = years.map(y => {
      const row = group.rows.find(d => d.year === y);
      const actual = row?.[metric];
      return {year: y, actual, value: index(actual, baseline(group, metric))};
    });
    lines.push({label: code, key: metric, color: colors[lines.length] ?? cssColor("--viz-muted"), values});
  }
  recoveryPlot.replaceChildren(lines.length ? lineChart(lines, 500, 325) : html`<p>Select a location with a positive 2019 baseline for this metric.</p>`);
}
```

```js
{
  shareTitle.textContent = `National share of ${measure.label.toLowerCase()}`;
  const total = national.find(d => d.year === year)?.[metric];
  const unit = metric === "passengers" ? "passenger segments" : measure.label.toLowerCase();
  const rows = groups.map(g => ({code: g.code, value: g.rows.find(d => d.year === year)?.[metric]}))
    .filter(d => d.value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, topN);
  const width = 440, height = Math.max(325, topN * 24 + 30);
  const left = 48, right = 65;
  const chart = html`<div class="q2-chart"></div>`;
  const tip = chartTooltip(chart);
  const x = d3.scaleLinear().domain([0, d3.max(rows, d => d.value) ?? 1]).range([left, width - right]);
  const y = d3.scaleBand().domain(rows.map(d => d.code)).range([8, height - 12]).padding(.25);
  const svg = d3.create("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("role", "img")
    .attr("aria-label", `National share of ${measure.label.toLowerCase()}, ${year}`);
  svg.append("g")
    .attr("transform", `translate(${left},0)`)
    .call(d3.axisLeft(y).tickSize(0))
    .attr("font-size", 13);
  const bars = svg.append("g")
    .selectAll("rect")
    .data(rows)
    .join("rect")
    .attr("x", left)
    .attr("y", d => y(d.code))
    .attr("width", d => x(d.value) - left)
    .attr("height", y.bandwidth())
    .attr("fill", measure.color)
    .attr("tabindex", 0)
    .attr("aria-label", d => `${d.code}, ${year}, ${number(d.value)} ${unit}, ${total > 0 ? (100 * d.value / total).toFixed(2) + "% national share" : "share unavailable"}`);
  bars.on("pointerenter pointermove focus", (event, d) => {
    const share = total > 0 ? `${(100 * d.value / total).toFixed(2)}%` : "N/A";
    tip.show(event, html`<div>
      <strong>${d.code} · ${year}</strong><br>
      ${measure.label}: ${number(d.value)}<br>
      National share: ${share}
    </div>`);
  });
  bars.on("pointerleave blur", tip.hide);
  svg.append("g")
    .selectAll("text")
    .data(rows)
    .join("text")
    .attr("x", d => x(d.value) + 5)
    .attr("y", d => y(d.code) + y.bandwidth() / 2 + 4)
    .attr("font-size", 13)
    .attr("fill", "currentColor")
    .text(d => total > 0 ? `${(100 * d.value / total).toFixed(2)}%` : "N/A");
  chart.prepend(svg.node());
  sharePlot.replaceChildren(chart);
  shareCaption.textContent = `Figure 2b. Top ${topN} ${level.toLowerCase()} locations by national share of ${measure.label.toLowerCase()}, ${year}. Hover or focus a bar for actual total and share.`;
}
```

Recovery and traffic share measure different things. A location can return to its own 2019 level while still accounting for a small share of national traffic. Missing years are left blank. Recovery requires a positive 2019 total for the selected metric; previously selected locations without that baseline remain selected but are not plotted.

## Key findings

```js
{
  const p20 = national.find(d => d.year === 2020);
  const p25 = national.find(d => d.year === 2025);
  const passengers2020 = index(p20?.passengers, base?.passengers);
  const passengers2025 = index(p25?.passengers, base?.passengers);
  const seats2025 = index(p25?.seats, base?.seats);
  const departures2025 = index(p25?.departures_performed, base?.departures_performed);

  if ([passengers2020, passengers2025, seats2025, departures2025].every(Number.isFinite)) {
    display(html`<ul>
      <li>Passenger traffic in 2020 was ${passengers2020.toFixed(1)}% of its 2019 level.</li>
      <li>By 2025, passenger traffic reached ${passengers2025.toFixed(1)}% of 2019, while available seats reached ${seats2025.toFixed(1)}%.</li>
      <li>Performed departures reached ${departures2025.toFixed(1)}% of the 2019 level in 2025.</li>
    </ul>`);
  }
}
```

<details class="q2-details">
<summary>Methodology and references</summary>

The pipeline aggregates [BTS T-100 Domestic Segment](https://www.transtats.bts.gov/DatabaseInfo.asp?QO_VQ=EED) records for Class F scheduled passenger/cargo service by year nationally and by departure airport and year. State totals sum airport records within each state. Airport comparisons retain the original grouping by airport code. Missing observations and nonpositive baselines are not assigned recovery indices.

Inputs: `q2_national_year_F.csv` and `q2_airport_year_F.csv` (2015–2025).

</details>

<p class="page-credit">Views built by Joe Perinchery.</p>
