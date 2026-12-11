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
  .q1-table button:hover:not([aria-disabled="true"]) { text-decoration: underline; }
  .q1-table button[aria-disabled="true"] { cursor: default; }
  .q1-table button.q1-selected { color: var(--accent); }
  .q1-details { margin: 10px 0; padding: 8px 0; border-top: 1px solid var(--line); }
  .q1-details summary { cursor: pointer; font-family: var(--display); font-weight: 650; }
  .q1-top-one { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin: 10px 0 2px; font-size: 13px; font-weight: normal; }
  .q1-details[open] .q1-top-one { display: none; }
  #observablehq-main .q1-specialization-heading { margin-top: 1.35rem; padding-top: .9rem; }
  .q1-full-scroll {
    max-height: min(320px, 55vh);
    overflow-x: auto;
    overflow-y: scroll;
    overscroll-behavior-y: contain;
    scrollbar-gutter: stable;
    border: 1px solid var(--line);
    border-radius: 8px;
  }
  .q1-full-scroll thead th { position: sticky; top: 0; z-index: 1; background: var(--card); }
  #observablehq-main .q1-caption { font-size: 13px; color: var(--muted); margin: 6px 0; }
  .q1-chart-layout { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 12px; }
  .q1-chart-layout .q1-year-picker { flex-direction: column; gap: 4px; text-align: center; }
  .q1-plot { position: relative; overflow-x: auto; min-width: 0; }
  .q1-plot .site-tip { box-sizing: border-box; width: max-content; }
  .q1-plot svg { display: block; width: 100%; min-width: 550px; height: auto; }
  .q1-plot [tabindex]:focus { outline: 2px solid currentColor; }
  @media (max-width: 650px) {
    .q1-top-one { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .q1-controls .q1-search { flex: 1 1 100%; }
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

The leaders depend on what moves. In 2025, Atlanta led departing passenger traffic and estimated payload, Anchorage led freight, and Louisville led mail.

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

const airportSelection = Mutable(airports.filter(d => d.year === 2025 && ["ATL", "ANC", "SDF", "MEM"].includes(d.airport)).map(d => d.airport_id));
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

## 1. Who leads each traffic category?

```js
const trafficTableHeading = html`<summary></summary>`;
const trafficTableScroll = html`<div class="q1-full-scroll" tabindex="0" role="region" aria-label="Traffic totals"></div>`;
const trafficTableHint = html`<p class="q1-caption"></p>`;
display(html`<div>${modeInput}<details class="q1-details" open>
  ${trafficTableHeading}${trafficTableScroll}${trafficTableHint}
</details></div>`);
```

```js
{
  const columns = measures.map(measure => yearData
    .filter(row => hasRank(row, measure))
    .sort((a, b) => a[measure.rank] - b[measure.rank]));
  const rowCount = d3.max(columns, column => column.length) ?? 0;
  const table = html`<table class="q1-table"><thead></thead><tbody></tbody></table>`;
  const header = html`<tr><th scope="col">Position</th></tr>`;
  for (const measure of measures) {
    header.append(html`<th scope="col">${measure.label} (${measure.unit})</th>`);
  }
  table.tHead.append(header);

  for (let position = 0; position < rowCount; position++) {
    const tr = html`<tr><th scope="row">${number(position + 1)}</th></tr>`;
    for (const [index, measure] of measures.entries()) {
      const cell = html`<td></td>`;
      const row = columns[index][position];
      if (row) {
        const id = row[idField];
        const isSelected = selectedIds.includes(id);
        const button = html`<button type="button"><strong>${code(row)}</strong> · ${number(row[measure.value])}</button>`;
        button.classList.toggle("q1-selected", isSelected);
        if (isSelected || selectedIds.length >= 5) {
          button.setAttribute("aria-disabled", "true");
        } else {
          button.onclick = () => add(id);
        }
        cell.append(button);
      }
      tr.append(cell);
    }
    table.tBodies[0].append(tr);
  }

  const preview = html`<span class="q1-top-one"></span>`;
  for (const [index, measure] of measures.entries()) {
    const leader = columns[index][0];
    preview.append(html`<span>${measure.label}<br>${leader
      ? html`<strong>${code(leader)}</strong> · ${number(leader[measure.value])} ${measure.unit}`
      : "N/A"}</span>`);
  }
  trafficTableHeading.replaceChildren(`Table 1. Ranked ${entityType} by traffic type, ${year}`, preview);
  trafficTableHint.textContent = selectedIds.length >= 5
    ? "Remove a selection to add another."
    : "Click an entry to add it to the chart.";
  const {scrollTop, scrollLeft} = trafficTableScroll;
  trafficTableScroll.replaceChildren(table);
  trafficTableScroll.scrollTop = scrollTop;
  trafficTableScroll.scrollLeft = scrollLeft;
}
```

<h2 id="2-transportation-specialization" class="q1-specialization-heading">2. How do the same airports or carriers compare?</h2>

Switch between Volume and Rankings to see both the amount carried and its national position. In Volume, compare airports or carriers within each traffic category because each axis uses its own scale.

```js
const searchArea = html`<div class="q1-search"></div>`;
const searchResults = html`<div class="q1-selection"></div>`;
const selectionArea = html`<div class="q1-selection"></div>`;
display(html`<div><div class="q1-controls">${searchArea}</div>${searchResults}</div>`);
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
const chartViewInput = Inputs.radio(["Volume", "Rankings"], {label: "Chart view", value: "Volume"});
const chartView = Generators.input(chartViewInput);
const chartArea = html`<div class="q1-plot"></div>`;
display(html`<div>${chartViewInput}<div class="q1-chart-layout">${chartArea}${yearInput}</div>${selectionArea}</div>`);
requestAnimationFrame(() => selectYear(2025));
```

```js
{
  const width = 1000, height = 360;
  const showRank = chartView === "Rankings";
  const margin = {top: 25, right: showRank ? 45 : 65, bottom: 85, left: showRank ? 65 : 80};
  const x = d3.scalePoint().domain(measures.map(m => m.label)).range([margin.left, width - margin.right]);
  const maxRank = d3.max(selectedRows, row =>
    d3.max(measures, measure => hasRank(row, measure) ? row[measure.rank] : undefined));
  const rankScale = d3.scaleLinear().domain([1, Math.max(10, maxRank ?? 1)])
    .range([margin.top, height - margin.bottom]);
  const scales = new Map(measures.map(measure => [
    measure.label,
    d3.scaleLinear()
      .domain([0, d3.max(data, row => row[measure.value]) || 1])
      .nice(4)
      .range([height - margin.bottom, margin.top])
  ]));
  const svg = d3.create("svg").attr("viewBox", `0 0 ${width} ${height}`).attr("aria-label", `${showRank ? "National rankings" : "Traffic volumes"} for ${year}`);
  const tip = html`<div class="site-tip" hidden></div>`;
  function showTip(event, content) {
    const box = chartArea.getBoundingClientRect();
    const target = event.type === "focus"
      ? event.currentTarget.getBoundingClientRect()
      : {left: event.clientX, right: event.clientX, top: event.clientY, bottom: event.clientY};
    const gap = event.type === "focus" ? 10 : 34;
    const inset = 4;

    tip.replaceChildren(content);
    tip.style.maxWidth = `${Math.min(285, chartArea.clientWidth - 2 * inset)}px`;
    tip.hidden = false;
    const {width, height} = tip.getBoundingClientRect();
    const maxLeft = chartArea.clientWidth - width - inset;
    const maxTop = chartArea.clientHeight - height - inset;
    const right = target.right - box.left + gap;
    const left = target.left - box.left - width - gap;
    const below = target.bottom - box.top + gap;
    const above = target.top - box.top - height - gap;

    const x = right <= maxLeft ? right : left >= inset ? left : target.left - box.left;
    const y = below <= maxTop ? below : above >= inset ? above : target.top - box.top - height / 2;
    tip.style.left = `${chartArea.scrollLeft + Math.max(inset, Math.min(x, maxLeft))}px`;
    tip.style.top = `${Math.max(inset, Math.min(y, maxTop))}px`;
  }
  function hideTip() { tip.hidden = true; }

  if (showRank) {
    const ticks = [1, ...rankScale.ticks(8).filter(tick => tick > 1 && Number.isInteger(tick))];
    svg.append("g").selectAll("line").data(ticks).join("line")
      .attr("x1", margin.left).attr("x2", width - margin.right)
      .attr("y1", rankScale).attr("y2", rankScale).attr("stroke", "currentColor").attr("opacity", 0.12);
    svg.append("g").attr("transform", `translate(0,${height - margin.bottom})`).call(d3.axisBottom(x));
    svg.append("g").attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(rankScale).tickValues(ticks).tickFormat(d3.format("d")));
    svg.append("text").attr("transform", "translate(15,150) rotate(-90)")
      .attr("text-anchor", "middle").attr("fill", "currentColor").attr("font-size", 12)
      .text("National rank (1 = highest)");
  } else {
    for (const measure of measures) {
      svg.append("g")
        .attr("transform", `translate(${x(measure.label)},0)`)
        .call(d3.axisLeft(scales.get(measure.label)).ticks(4)
          .tickFormat(value => compact(value).replace("G", "B")));
    }
    const labels = new Map(measures.map(measure => [measure.label, `${measure.label} (${measure.unit})`]));
    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x).tickSize(0).tickPadding(9).tickFormat(label => labels.get(label)))
      .call(axis => axis.select(".domain").remove());
  }

  const pointY = point => showRank ? rankScale(point.rank) : scales.get(point.label)(point.value);
  const line = d3.line().defined(d => d.valid).x(d => x(d.label)).y(pointY);
  const legend = svg.append("g").attr("transform", `translate(${margin.left},${height - 25})`);

  let hasPoints = false;
  selectedRows.forEach((row, i) => {
    const index = selectedIds.indexOf(row[idField]);
    const color = colors[index];
    const points = measures.map(m => ({
      label: m.label,
      rank: hasRank(row, m) ? row[m.rank] : null,
      value: row[m.value],
      unit: m.unit,
      valid: showRank ? hasRank(row, m) : Number.isFinite(row[m.value]) && row[m.value] >= 0
    }));
    const visiblePoints = points.filter(d => d.valid);
    hasPoints ||= visiblePoints.length > 0;
    const shape = d3.symbol().type(shapes[index]).size(95);

    svg.append("path").datum(points).attr("d", line).attr("fill", "none")
      .attr("stroke", color).attr("stroke-width", 2.5).attr("stroke-dasharray", dashes[index]);

    const markers = svg.append("g").selectAll("path").data(visiblePoints).join("path")
      .attr("d", shape).attr("fill", color).attr("tabindex", 0)
      .attr("transform", d => `translate(${x(d.label)},${pointY(d)})`)
      .attr("aria-label", d => `${code(row)}, ${d.label}, ${number(d.value)} ${d.unit}${d.rank === null ? "" : `, national rank ${d.rank}`}`);
    markers
      .on("pointerenter pointermove focus", (event, d) => showTip(event, html`<strong>${code(row)}</strong>, ${d.label}<br>${number(d.value)} ${d.unit}${d.rank === null ? "" : html`<br>National rank #${d.rank}`}`))
      .on("pointerleave blur", hideTip);

    const item = legend.append("g").attr("transform", `translate(${i * 180},0)`);
    item.append("line").attr("x2", 28).attr("stroke", color).attr("stroke-width", 2.5).attr("stroke-dasharray", dashes[index]);
    item.append("path").attr("d", shape()).attr("transform", "translate(14,0)").attr("fill", color);
    item.append("text").attr("x", 34).attr("y", 4).attr("font-size", 12).attr("fill", "currentColor").text(code(row));
  });

  if (!hasPoints) svg.append("text").attr("x", width / 2).attr("y", height / 2).attr("text-anchor", "middle").attr("fill", "currentColor").text(showRank ? "Select entities with ranked traffic." : "Select entities with available traffic data.");
  chartArea.replaceChildren(svg.node(), tip);
}
```

<p class="q1-caption">Figure 1. ${chartView === "Rankings" ? "National rankings" : "Traffic volumes"} for selected ${entityType} in ${year}. ${chartView === "Rankings" ? "Rank 1 is highest. The axis adjusts to the selected entities." : "Each category uses its own scale, held constant across years within airport or carrier mode. Compare values on the same axis."} Hover or focus on a marker for the exact value and rank when available.</p>

```js
html`<p><strong>Selected comparison:</strong> ${selectedRows.map(row => {
  const ranked = measures.filter(m => hasRank(row, m)).sort((a, b) => row[a.rank] - row[b.rank]);
  if (!ranked.length) return `${code(row)}: no ranked measurements`;
  const best = ranked[0], worst = ranked[ranked.length - 1];
  return `${code(row)} ranks #${row[best.rank]} in ${best.label.toLowerCase()}${best === worst ? "" : ` and #${row[worst.rank]} in ${worst.label.toLowerCase()}`}`;
}).join("; ") || "No selected records for this year"}.</p>`
```

## Key findings

The 2019 and 2025 comparisons show how traffic volumes can change even when the leader stays the same. Atlanta kept its lead for passengers despite a 7% decline in departing passenger segments.

```js
{
  const list = html`<ul></ul>`;
  const firstYear = data.filter(d => d.year === 2019);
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
    const change = last[idField] === first[idField]
      ? `${last[codeField]} led in both years, from ${firstValue} ${measure.unit} in 2019 to ${lastValue} ${measure.unit} in 2025.`
      : `${first[codeField]} led in 2019 with ${firstValue} ${measure.unit}, and ${last[codeField]} led in 2025 with ${lastValue} ${measure.unit}.`;
    list.append(html`<li><strong>${measure.label}:</strong> ${change}</li>`);
  }
  display(list);
}
```

Atlanta’s departing passenger segments fell from 47.6 million in 2019 to 44.3 million in 2025. FedEx stayed first in domestic freight while its reported volume fell from 11.54 billion to 7.94 billion pounds, a 31% decline.

The freight lead changed as volumes moved in opposite directions between 2019 and 2025. Anchorage rose from third to first as its freight volume grew from 1.75 billion to 3.06 billion pounds. Memphis fell from first to second as its volume dropped from 4.35 billion to 2.83 billion pounds.

### Why it matters

Airports can play very different roles in the same network. Atlanta leads in passengers, while Anchorage leads in freight and Louisville leads in reported mail. A passenger ranking can miss airports that are important to the cargo network. Within each category, rank shows who leads and volume shows the scale of their operation. Reading both shows that Atlanta stayed first while handling about 3.4 million fewer departing passenger segments.

Anchorage also shows why the choice of years matters. It took the freight lead in 2025 even as its volume dipped from 2024, because Memphis’s volume fell much more that year. To understand how the freight shift happened, we would need to compare the carriers and routes serving both airports. Atlanta’s decline raises a separate question for [passenger recovery](./passenger-recovery). How did scheduled passenger traffic change nationwide?

## How the data was prepared

<details class="q1-details">
<summary>Methodology and references</summary>
<p>Data: <a href="https://www.transtats.bts.gov/DatabaseInfo.asp?QO_VQ=EED" target="_blank" rel="noopener">BTS T-100 Domestic Segment</a>, US carriers, 2015-2025. The two input files aggregate traffic by departure airport and year or by carrier and year. Both include all service classes represented in the supplied all-classes aggregations.</p>
<p>Estimated payload (lb) = 200 × passengers + freight (lb) + mail (lb). The 200 lb passenger weight including baggage follows the standard used for T-100 passenger ton-mile calculations in <a href="https://www.law.cornell.edu/cfr/text/14/291.45" target="_blank" rel="noopener">14 CFR § 291.45</a>; individual flight weights were not measured.</p>
<p>Ranks are precomputed in the supplied CSVs. Selection and year filtering do not recalculate the national ranking population. Each table column lists the supplied amounts in national rank order. The Position column numbers the displayed entries and gives tied records separate rows.</p>
<p><strong>Input files:</strong> <code>data/q1_airports_year_all_classes.csv</code> and <code>data/q1_carriers_year.csv</code>.</p>
</details>

<details class="q1-details">
<summary>Data limitations</summary>
<ul>
<li>Only the two existing datasets are used. Individual service-class comparisons and airport-carrier relationships are outside this page's scope.</li>
<li>Airport IDs and carrier IDs distinguish entities even when codes are reused; the search operates on the selected year's records. Missing years remain unavailable rather than being filled with zero.</li>
<li>Missing and negative measurements are omitted from the volume chart. Reported zeros appear at the base of their axes. The exact preprocessing tie rule should be checked before submission.</li>
<li>2025 reporting completeness should be verified against the source. Unusually large mail values, including SDF's reported 2025 value, are retained as supplied and do not establish the causes of changes.</li>
<li>Estimated payload is a simplified weight estimate, not a direct measure of available capacity. Passenger segments are not unique travelers.</li>
</ul>
</details>

<p class="page-credit">Views built by Joe Perinchery.</p>
