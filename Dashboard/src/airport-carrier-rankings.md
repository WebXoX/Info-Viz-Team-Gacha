---
title: Airport and carrier rankings
toc: false
---

<style>
  #observablehq-main { overflow-anchor: none; }
  .q1-controls, .q1-selection { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin: 8px 0; }
  .q1-controls form { margin: 0; }
  .q1-controls { justify-content: space-between; }
  .q1-controls .q1-search { flex: 0 1 270px; min-width: 150px; }
  .q1-search input { width: 100%; }
  .q1-search input:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; border-color: var(--accent); }
  .q1-selection { gap: 6px; }
  .q1-selection:empty { display: none; }
  .q1-selection button { border: 1px solid var(--line); border-radius: 999px; background: var(--card); color: inherit; padding: 4px 12px; font: 14px var(--display); cursor: pointer; }
  .q1-selection button:hover:not(:disabled) { border-color: var(--accent); color: var(--accent); }
  .q1-selection small { font-family: var(--display); color: var(--muted); }
  .q1-year-picker { display: flex; align-items: center; gap: 12px; }
  .q1-ruler { position: relative; width: 122px; }
  .q1-ruler-scroll {
    height: 120px; box-sizing: border-box; padding: 48px 0;
    overflow-y: auto; overscroll-behavior-y: contain;
    scroll-snap-type: y mandatory; scrollbar-width: none;
    mask-image: linear-gradient(transparent, black 15%, black 85%, transparent);
  }
  .q1-ruler-scroll::-webkit-scrollbar { display: none; }
  .q1-ruler-scroll:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
  .q1-year-tick {
    height: 24px; display: flex; align-items: center; justify-content: space-between;
    padding: 0 6px; scroll-snap-align: center; cursor: pointer;
    font-size: 13px; color: inherit; opacity: .8; font-variant-numeric: tabular-nums;
  }
  .q1-year-tick::after { content: ""; width: 22px; border-top: 2px solid currentColor; }
  .q1-year-tick.major::after { width: 36px; border-top-width: 3px; }
  .q1-year-tick.active { opacity: 1; font-weight: 700; }
  .q1-year-tick.active::after { border-color: var(--accent); }
  .q1-ruler::after {
    content: ""; position: absolute; right: 6px; top: 50%; width: 48px;
    border-top: 4px solid var(--accent); transform: translateY(-50%); pointer-events: none;
  }
  .q1-year-value { min-width: 64px; font-family: var(--display); font-size: 26px; font-weight: 750; font-variant-numeric: tabular-nums; }
  .q1-year-hint { font-family: var(--display); font-size: 12px; color: var(--muted); }
  .q1-table { width: 100%; max-width: none; border-collapse: collapse; font: 13px/1.4 var(--display); }
  .q1-table th, .q1-table td { padding: 6px 8px; border-bottom: 1px solid var(--line); text-align: left; white-space: nowrap; }
  .q1-table button { width: 100%; text-align: left; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
  .q1-table button:hover:not(:disabled) { text-decoration: underline; }
  .q1-table button:disabled { opacity: .65; cursor: default; }
  .q1-details { margin: 10px 0; padding: 8px 0; border-top: 1px solid var(--line); }
  .q1-details summary { cursor: pointer; font-family: var(--display); font-weight: 650; }
  .q1-top-one { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin: 10px 0 2px; font-size: 13px; font-weight: normal; }
  .q1-top-one span { display: block; }
  .q1-details[open] .q1-top-one { display: none; }
  .q1-scroll { overflow-x: auto; }
  .q1-full-scroll { max-height: 360px; overflow: auto; }
  #observablehq-main .q1-caption { font-size: 13px; color: var(--muted); margin: 6px 0; }
  .q1-chart-layout { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 12px; }
  .q1-chart-layout .q1-year-picker { flex-direction: column; gap: 4px; text-align: center; }
  .q1-plot { position: relative; overflow-x: auto; min-width: 0; }
  .q1-plot svg { display: block; width: 100%; min-width: 550px; height: auto; }
  .q1-plot [tabindex]:focus { outline: 2px solid currentColor; }
  @media (max-width: 650px) {
    .q1-controls .q1-search { flex: 1 1 100%; }
    .q1-top-one { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .q1-chart-layout { grid-template-columns: minmax(0, 1fr); }
    .q1-chart-layout .q1-year-picker { flex-direction: row; justify-content: center; }
  }
</style>

# Airport and carrier rankings

<div class="rq" data-tier="r">
<span class="rq-ball" aria-hidden="true">1</span>
<span class="rq-label">Research question 1 of 7 <span class="rarity">R</span> Traffic</span>

Which U.S. domestic airports and carriers move the most passengers, freight, mail and estimated payload, and how do their rankings differ?

</div>

<div class="page-summary">
<span class="page-summary-label">Summary</span>

The top-five table names the national leaders in each traffic type for any year from 2015 to 2025. The ranking chart then compares up to five airports or carriers across those traffic types, to show which ones specialize.

<p class="page-howto"><strong>How to use this page:</strong> choose airports or carriers, click an entry in the table (or search) to add it to the chart, and scroll the year ruler next to the chart to change the year.</p>

</div>

<details class="defs">
<summary><span class="defs-title">Definitions</span><span class="defs-hint">Click to see what each term on this page means and where the data comes from</span></summary>
<div class="defs-body">

<ul>
<li><strong>Passenger segments:</strong> Passengers transported on individual nonstop flight segments. A connecting traveler may contribute multiple segments.</li>
<li><strong>Freight:</strong> Transported air cargo excluding passenger baggage, in pounds.</li>
<li><strong>Mail:</strong> Transported mail weight, in pounds.</li>
<li><strong>Estimated payload carried:</strong> 200 × passengers + freight weight + mail weight, in pounds. This estimates transported weight, not available aircraft payload capacity.</li>
<li><strong>National rank:</strong> Position among all airports or carriers in the supplied dataset for the selected year and measure. Rank 1 is highest.</li>
</ul>
<p><strong>Source:</strong> BTS T-100 Domestic Segment, U.S. carriers, all service classes, 2015-2025.</p>

</div>
</details>

```js
import * as d3 from "npm:d3";
import {seriesColors} from "./components/palette.js";

const airports = await FileAttachment("./data/q1_airports_year_all_classes.csv").csv({typed: true});
const carriers = await FileAttachment("./data/q1_carriers_year.csv").csv({typed: true});

const measures = [
  {label: "Passengers", value: "passengers", rank: "passengers_rank", unit: "segments"},
  {label: "Freight", value: "freight_lb", rank: "freight_lb_rank", unit: "lb"},
  {label: "Mail", value: "mail_lb", rank: "mail_lb_rank", unit: "lb"},
  {label: "Estimated payload", value: "estimated_payload_carried_lb", rank: "estimated_payload_carried_lb_rank", unit: "lb"}
];

const number = d3.format(",.0f");
const compact = d3.format(".3~s");
const colors = seriesColors();
const shapes = [d3.symbolCircle, d3.symbolSquare, d3.symbolTriangle, d3.symbolDiamond, d3.symbolCross];
const dashes = ["", "7 4", "2 4", "10 3 2 3", "5 3 2 3"];

function hasRank(row, measure) {
  return row[measure.rank] > 0 && row[measure.value] > 0;
}

function topFive(rows, measure) {
  return rows.filter(d => hasRank(d, measure))
    .sort((a, b) => a[measure.rank] - b[measure.rank])
    .slice(0, 5);
}

const airportSelection = Mutable(airports.filter(d => d.year === 2025 && ["ATL", "LAX", "MEM"].includes(d.airport)).map(d => d.airport_id));
const carrierSelection = Mutable(carriers.filter(d => d.year === 2025 && ["WN", "FX", "5X"].includes(d.carrier_code)).map(d => d.carrier_id));

function setAirports(ids) { airportSelection.value = ids; }
function setCarriers(ids) { carrierSelection.value = ids; }
```

```js
const modeInput = Inputs.radio(["airport", "carrier"], {value: "airport", format: d => d === "airport" ? "Airports" : "Carriers"});
// Keep the ruler mounted.
const yearInput = html`<div class="q1-year-picker">
  <div class="q1-ruler">
    <div class="q1-ruler-scroll" tabindex="0" role="slider" aria-label="Year"
      aria-orientation="vertical" aria-valuemin="2015" aria-valuemax="2025" aria-valuenow="2025">
      ${d3.range(2015, 2026).map(y => html`<div class=${`q1-year-tick ${y % 5 === 0 ? "major" : ""}`} aria-hidden="true">${y}</div>`)}
    </div>
  </div>
  <div><div class="q1-year-value">2025</div><div class="q1-year-hint">Scroll to change year</div></div>
</div>`;
const ruler = yearInput.querySelector(".q1-ruler-scroll");
const yearLabel = yearInput.querySelector(".q1-year-value");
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

const mode = Generators.input(modeInput);
const year = Generators.input(yearInput);
invalidation.then(() => clearTimeout(scrollTimer));
```

```js
const isAirport = mode === "airport";
const data = isAirport ? airports : carriers;
const idField = isAirport ? "airport_id" : "carrier_id";
const codeField = isAirport ? "airport" : "carrier_code";
const entityType = isAirport ? "airports" : "carriers";
const selectedIds = isAirport ? airportSelection : carrierSelection;
const yearData = data.filter(d => d.year === year);
const selectedRows = selectedIds.map(id => yearData.find(d => d[idField] === id)).filter(Boolean);

const codeCounts = d3.rollup(yearData, rows => rows.length, d => d[codeField]);

function code(row) {
  const name = row[codeField];
  return codeCounts.get(name) > 1 ? `${name} (${row[idField]})` : name;
}

function add(id) {
  if (selectedIds.includes(id) || selectedIds.length >= 5) return;
  if (isAirport) setAirports([...selectedIds, id]);
  else setCarriers([...selectedIds, id]);
}

function remove(id) {
  const ids = selectedIds.filter(d => d !== id);
  if (isAirport) setAirports(ids);
  else setCarriers(ids);
}
```

## 1. Transportation leadership

```js
const leaders = measures.map(m => topFive(yearData, m));
```

```js
// Keep the table open/closed state.
const topDetails = html`<details class="q1-details" open><summary></summary><div></div></details>`;
display(topDetails);
```

```js
{
  const preview = html`<span class="q1-top-one"></span>`;
  const table = html`<table class="q1-table"><thead></thead><tbody></tbody></table>`;
  const header = html`<tr><th>Position</th></tr>`;

  for (const [i, measure] of measures.entries()) {
    const leader = leaders[i][0];
    const label = leader ? code(leader) : "N/A";
    const value = leader ? `${compact(leader[measure.value]).replace("G", "B")} ${measure.unit}` : "";
    preview.append(html`<span>${measure.label}<br><strong>${label}</strong> ${value}</span>`);
    header.append(html`<th>${measure.label} (${measure.unit})</th>`);
  }
  table.tHead.append(header);

  for (let i = 0; i < 5; i++) {
    const tr = html`<tr><th>${i + 1}</th></tr>`;
    for (const [j, measure] of measures.entries()) {
      const row = leaders[j][i];
      const cell = html`<td>N/A</td>`;
      if (row) {
        const id = row[idField];
        const rank = row[measure.rank];
        const value = compact(row[measure.value]).replace("G", "B");
        const rankLabel = rank !== i + 1 ? `(#${rank})` : "";
        const button = html`<button><strong>${code(row)}</strong> · ${value} ${rankLabel}</button>`;
        button.title = `${code(row)}: rank ${rank}, ${number(row[measure.value])} ${measure.unit}`;
        button.disabled = selectedIds.includes(id) || selectedIds.length >= 5;
        button.onclick = () => add(id);
        cell.replaceChildren(button);
      }
      tr.append(cell);
    }
    table.tBodies[0].append(tr);
  }

  topDetails.querySelector("summary").replaceChildren(`Table 1. Top five ${entityType}, ${year}`, preview);
  const caption = html`<p class="q1-caption">k = thousand, M = million, B = billion. Click an entry to compare it. Hover for exact values and national ranks.</p>`;
  const names = measures.map((measure, i) => `${measure.label}: ${leaders[i][0] ? code(leaders[i][0]) : "N/A"}`);
  const findings = html`<p><strong>Leaders in ${year}:</strong> ${names.join("; ")}.</p>`;
  topDetails.lastElementChild.replaceChildren(html`<div class="q1-scroll">${table}</div>`, caption, findings);
}
```

## 2. Transportation specialization

```js
const searchArea = html`<div class="q1-search"></div>`;
const searchResults = html`<div class="q1-selection"></div>`;
const selectionArea = html`<div class="q1-selection"></div>`;
display(html`<div><div class="q1-controls">${modeInput}${searchArea}</div>${searchResults}</div>`);
```

```js
{
  const search = html`<input type="search" placeholder=${isAirport ? "Search airport or city" : "Search carrier code"} aria-label="Search entities">`;
  const results = searchResults;
  results.replaceChildren();
  search.oninput = () => {
    const query = search.value.trim().toLowerCase();
    const matches = query ? yearData.filter(d => !selectedIds.includes(d[idField]) && `${d[codeField]} ${d.city || ""} ${d.state || ""}`.toLowerCase().includes(query)).slice(0, 8) : [];
    results.replaceChildren(...matches.map(d => {
      const button = html`<button>+ ${code(d)} ${d.city || ""}</button>`;
      button.disabled = selectedIds.length >= 5;
      button.onclick = () => add(d[idField]);
      return button;
    }));
    if (query && !matches.length) results.textContent = "No matching unselected records.";
  };
  const chips = selectedIds.map(id => {
    const row = yearData.find(d => d[idField] === id);
    const original = data.find(d => d[idField] === id);
    const button = html`<button>${row ? code(row) : `${original?.[codeField] || id} (no data)`} ×</button>`;
    button.onclick = () => remove(id);
    return button;
  });
  searchArea.replaceChildren(search);
  selectionArea.replaceChildren(...chips, html`<small>${selectedIds.length}/5 selected</small>`);
}
```

```js
const chartArea = html`<div class="q1-plot"></div>`;
display(html`<div><div class="q1-chart-layout">${chartArea}${yearInput}</div>${selectionArea}</div>`);
requestAnimationFrame(() => selectYear(2025));
```

```js
{
  const width = 1000, height = 360;
  const margin = {top: 25, right: 45, bottom: 85, left: 65};
  const x = d3.scalePoint().domain(measures.map(m => m.label)).range([margin.left, width - margin.right]);
  const ranks = selectedRows.flatMap(row => measures.filter(m => hasRank(row, m)).map(m => row[m.rank]));
  const y = d3.scaleLinear().domain([1, Math.max(10, d3.max(ranks) || 10)]).range([margin.top, height - margin.bottom]);
  const ticks = [...new Set([1, ...y.ticks(8).filter(d => d >= 1 && Number.isInteger(d))])];
  const svg = d3.create("svg").attr("viewBox", `0 0 ${width} ${height}`).attr("aria-label", `National rankings for ${year}`);
  const tip = html`<div class="site-tip" hidden></div>`;
  function showTip(event, content) {
    const box = chartArea.getBoundingClientRect();
    const target = event.type === "focus" ? event.currentTarget.getBoundingClientRect() : {left: event.clientX, top: event.clientY};
    tip.replaceChildren(content);
    tip.hidden = false;
    tip.style.left = `${Math.max(0, Math.min(target.left - box.left + chartArea.scrollLeft + 14, chartArea.scrollWidth - 240))}px`;
    tip.style.top = `${target.top - box.top + 14}px`;
  }
  function hideTip() { tip.hidden = true; }

  svg.append("g").selectAll("line").data(ticks).join("line")
    .attr("x1", margin.left).attr("x2", width - margin.right)
    .attr("y1", y).attr("y2", y).attr("stroke", "currentColor").attr("opacity", 0.12);

  svg.append("g").attr("transform", `translate(0,${height - margin.bottom})`).call(d3.axisBottom(x));
  svg.append("g").attr("transform", `translate(${margin.left},0)`).call(d3.axisLeft(y).tickValues(ticks).tickFormat(d3.format("d")));
  svg.append("text").attr("transform", "translate(15,150) rotate(-90)").attr("text-anchor", "middle").attr("fill", "currentColor").attr("font-size", 12).text("National rank (1 = highest)");

  const line = d3.line().defined(d => d.valid).x(d => x(d.label)).y(d => y(d.rank));
  const legend = svg.append("g").attr("transform", `translate(${margin.left},${height - 25})`);

  selectedRows.forEach((row, i) => {
    const index = selectedIds.indexOf(row[idField]);
    const color = colors[index];
    const points = measures.map(m => ({label: m.label, rank: row[m.rank], value: row[m.value], unit: m.unit, valid: hasRank(row, m)}));
    const shape = d3.symbol().type(shapes[index]).size(95);

    svg.append("path").datum(points).attr("d", line).attr("fill", "none")
      .attr("stroke", color).attr("stroke-width", 2.5).attr("stroke-dasharray", dashes[index]);

    const markers = svg.append("g").selectAll("path").data(points.filter(d => d.valid)).join("path")
      .attr("d", shape).attr("fill", color).attr("tabindex", 0)
      .attr("transform", d => `translate(${x(d.label)},${y(d.rank)})`)
      .attr("aria-label", d => `${code(row)}, ${d.label}, rank ${d.rank}, ${number(d.value)} ${d.unit}`);
    markers
      .on("pointerenter pointermove focus", (event, d) => showTip(event, html`<strong>${code(row)}</strong>, ${d.label}<br>National rank #${d.rank}<br>${number(d.value)} ${d.unit}`))
      .on("pointerleave blur", hideTip);

    const item = legend.append("g").attr("transform", `translate(${i * 180},0)`);
    item.append("line").attr("x2", 28).attr("stroke", color).attr("stroke-width", 2.5).attr("stroke-dasharray", dashes[index]);
    item.append("path").attr("d", shape()).attr("transform", "translate(14,0)").attr("fill", color);
    item.append("text").attr("x", 34).attr("y", 4).attr("font-size", 12).attr("fill", "currentColor").text(code(row));
  });

  if (!ranks.length) svg.append("text").attr("x", width / 2).attr("y", height / 2).attr("text-anchor", "middle").attr("fill", "currentColor").text("Select entities with ranked traffic.");
  chartArea.replaceChildren(svg.node(), tip);
}
```

<p class="q1-caption">Figure 1. National ${entityType} rankings in ${year}. Lines connect traffic categories, not years. The rank axis adjusts to the selected entities. Hover markers for exact values; missing and nonpositive measurements are omitted.</p>

```js
html`<p><strong>Selected comparison:</strong> ${selectedRows.map(row => {
  const ranked = measures.filter(m => hasRank(row, m)).sort((a, b) => row[a.rank] - row[b.rank]);
  if (!ranked.length) return `${code(row)}: no ranked measurements`;
  const best = ranked[0], worst = ranked[ranked.length - 1];
  return `${code(row)} ranks #${row[best.rank]} in ${best.label.toLowerCase()}${best === worst ? "" : ` and #${row[worst.rank]} in ${worst.label.toLowerCase()}`}`;
}).join("; ") || "No selected records for this year"}.</p>`
```

```js
const fullDetails = html`<details class="q1-details"><summary></summary><div class="q1-full-scroll"></div></details>`;
display(fullDetails);
```

```js
{
  fullDetails.querySelector("summary").textContent = `View complete rankings (${yearData.length} records, ${year})`;
  const rows = yearData.slice().sort((a, b) => (a.passengers_rank || Infinity) - (b.passengers_rank || Infinity));
  const table = html`<table class="q1-table"><thead></thead><tbody></tbody></table>`;
  const header = html`<tr><th>Code</th><th>ID</th></tr>`;
  for (const measure of measures) {
    header.append(html`<th>${measure.label} (${measure.unit})</th>`, html`<th>Rank</th>`);
  }
  table.tHead.append(header);

  for (const row of rows) {
    const tr = html`<tr><td>${code(row)}</td><td>${row[idField]}</td></tr>`;
    for (const measure of measures) {
      const value = row[measure.value] == null ? "N/A" : number(row[measure.value]);
      const rank = hasRank(row, measure) ? row[measure.rank] : "N/A";
      tr.append(html`<td>${value}</td>`, html`<td>${rank}</td>`);
    }
    table.tBodies[0].append(tr);
  }
  const scroll = fullDetails.lastElementChild;
  const previousTop = scroll.scrollTop;
  const previousLeft = scroll.scrollLeft;
  scroll.replaceChildren(table);
  scroll.scrollTop = previousTop;
  scroll.scrollLeft = previousLeft;
}
```

## Key findings

Who led each traffic type in 2015 and in 2025 (airports or carriers, following the choice above):

```js
{
  const list = html`<ul></ul>`;
  const firstYear = data.filter(d => d.year === 2015);
  const lastYear = data.filter(d => d.year === 2025);
  for (const measure of measures) {
    const first = topFive(firstYear, measure)[0];
    const last = topFive(lastYear, measure)[0];
    if (!first || !last) {
      list.append(html`<li>${measure.label}: insufficient data.</li>`);
      continue;
    }
    const firstValue = compact(first[measure.value]).replace("G", "B");
    const lastValue = compact(last[measure.value]).replace("G", "B");
    list.append(html`<li><strong>${measure.label}:</strong> ${first[codeField]} (${firstValue} ${measure.unit}) led in 2015; ${last[codeField]} (${lastValue} ${measure.unit}) led in 2025.</li>`);
  }
  display(list);
}
```

The national rankings show that aviation leadership is specialized rather than uniform. In the supplied 2025 data, ATL leads departing passenger activity, ANC leads freight, and SDF leads mail. Among carriers, WN leads passengers and estimated payload, FX leads freight, and 5X leads mail. The contrast between passenger and cargo rankings demonstrates that a high rank in one transportation category does not imply a high rank in another.

Leadership also changes over time: MEM led airport freight from 2015 through 2024 before ANC moved ahead in 2025. Estimated payload tends to follow passenger rankings because the calculation assigns a standard weight of 200 lb to each passenger segment, although freight and mail can change that ordering. These findings describe reported domestic departing activity, not international operations, unique travelers, or aircraft payload capacity.



## How the data was prepared

<details class="q1-details">
<summary>Methodology and references</summary>
<p>Data: <a href="https://www.transtats.bts.gov/DatabaseInfo.asp?QO_VQ=EED" target="_blank" rel="noopener">BTS T-100 Domestic Segment</a>, US carriers, 2015-2025. The two input files aggregate traffic by departure airport and year or by carrier and year. Both include all service classes represented in the supplied all-classes aggregations.</p>
<p>Estimated payload (lb) = 200 × passengers + freight (lb) + mail (lb). The 200 lb passenger weight including baggage follows the standard used for T-100 passenger ton-mile calculations in <a href="https://www.law.cornell.edu/cfr/text/14/291.45" target="_blank" rel="noopener">14 CFR § 291.45</a>; individual flight weights were not measured.</p>
<p>Ranks are precomputed in the supplied CSVs. Selection and year filtering do not recalculate the national ranking population. The top-five table shows five records per measure; if supplied ranks contain ties, the position column is the display position and differing ranks are shown beside the code.</p>
<p><strong>Input files:</strong> <code>data/q1_airports_year_all_classes.csv</code> and <code>data/q1_carriers_year.csv</code>.</p>
</details>

<details class="q1-details">
<summary>Data limitations</summary>
<ul>
<li>Only the two existing datasets are used. Individual service-class comparisons and airport-carrier relationships are outside this page's scope.</li>
<li>Airport IDs and carrier IDs distinguish entities even when codes are reused; the search operates on the selected year's records. Missing years remain unavailable rather than being filled with zero.</li>
<li>Nonpositive measurements and missing ranks are omitted from the plotted lines. The exact preprocessing tie rule should be checked before submission.</li>
<li>2025 reporting completeness should be verified against the source. Unusually large mail values, including SDF's reported 2025 value, are retained as supplied and do not establish the causes of changes.</li>
<li>Estimated payload is a simplified weight estimate, not a direct measure of available capacity. Passenger segments are not unique travelers.</li>
</ul>
</details>

<p class="page-credit">Views built by Joe Perinchery.</p>
