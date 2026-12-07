---
title: Passenger traffic recovery
toc: false
---

<style>
.q2-controls { display: flex; align-items: end; flex-wrap: wrap; gap: 14px; margin: 16px 0; }
.q2-controls label { min-width: 130px; }
.q2-card { border: 1px solid var(--line); border-radius: 10px; padding: 16px; margin: 14px 0; min-width: 0; }
.q2-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.q2-grid .q2-card { margin: 0; }
.q2-number { font-size: 1.6rem; font-weight: 650; }
.q2-small { font-size: .86rem; opacity: .75; }
.q2-tip { position: absolute; pointer-events: none; background: var(--theme-background, white); color: var(--theme-foreground, black); padding: 9px 12px; border: 1px solid #999; border-radius: 7px; font-size: 12px; box-shadow: 0 3px 12px #0002; z-index: 4; white-space: nowrap; display: none; }
.q2-chart { position: relative; width: 100%; }
.q2-chart svg { width: 100%; height: auto; overflow: visible; }
.q2-legend { display: flex; flex-wrap: wrap; gap: 16px; margin: 8px 0; }
.q2-key { display: inline-flex; align-items: center; gap: 6px; font-size: .85rem; }
.q2-key i { display: inline-block; width: 12px; height: 4px; }
.q2-note { font-size: .9rem; opacity: .85; }
.q2-wide { max-width: 1200px; }
@media (max-width: 850px) { .q2-grid { grid-template-columns: 1fr; } }
</style>

# Passenger traffic recovery

<div class="rq" data-tier="r">
<span class="rq-ball" aria-hidden="true">2</span>
<span class="rq-label">Research question 2 of 7 <span class="rarity">R</span> Traffic</span>

How has U.S. domestic scheduled passenger traffic and capacity changed from 2015 to 2025, and how did states and airports recover relative to 2019?

</div>

<div class="page-summary">
<span class="page-summary-label">Summary</span>

The first chart compares national passengers, available seats, and performed departures. The next chart tracks the recovery of selected states or airports. The final chart shows their share of national passenger traffic in a chosen year.


<p class="page-howto"><strong>How to use this page:</strong> start with the national chart, then choose states or airports to compare their recovery, and a year for the share chart.</p>

</div>

<details class="defs">
<summary><span class="defs-title">Definitions</span><span class="defs-hint">Click to see what each term on this page means and where the data comes from</span></summary>
<div class="defs-body">

- **Passenger segments:** passengers carried on domestic flight segments, not unique travelers.
- **Available seats:** seats available on performed passenger flight segments.
- **Performed departures:** departures that actually took place, not scheduled-but-cancelled flights.
- **Recovery index:** `100 × current-year traffic ÷ 2019 traffic`. A value of 100 matches 2019; 120 means 20% above 2019.
- **National passenger share:** a location's departing passenger segments divided by national departing passenger segments in the same year.
- **Source:** BTS T-100 Domestic Segment, scheduled passenger service (Class F), calendar years 2015-2025.

</div>
</details>

```js
import {cssColor, seriesColors} from "./components/palette.js";
```

```js
import * as d3 from "npm:d3";

// Place both processed files in src/data/. These are the outputs from the Q2 pipeline.
const nationalRaw = await FileAttachment("./data/q2_national_year_F.csv").csv({typed: true});
const airportRaw = await FileAttachment("./data/q2_airport_year_F.csv").csv({typed: true});
const fields = [
  {key: "passengers", label: "Passengers", color: cssColor("--viz-s1")},
  {key: "seats", label: "Available seats", color: cssColor("--viz-s2")},
  {key: "departures_performed", label: "Performed departures", color: cssColor("--viz-s3")}
];
const fmt = d3.format(",.0f");
const pct = d3.format("+.1f");
const years = d3.range(2015, 2026);
const national = nationalRaw.map(d => ({...d, year: +d.year})).sort((a, b) => a.year - b.year);
const airportData = airportRaw.map(d => ({...d, year: +d.year, airport: String(d.airport ?? d.airport_code ?? d.origin ?? d.airport_id ?? ""), state: String(d.state ?? "").trim()}));
const baseNational = national.find(d => d.year === 2019);
function index(value, base) { return Number.isFinite(+value) && Number.isFinite(+base) && +base > 0 ? 100 * +value / +base : null; }
function sumRows(rows, field) { return d3.sum(rows, d => +d[field] || 0); }
function lineChart(lines, options = {}) {
  const w = 1050, h = options.height ?? 310;
  const margin = {top: 22, right: 28, bottom: 47, left: 58};
  const all = lines.flatMap(s => s.values.filter(v => Number.isFinite(v.value)));
  const max = d3.max(all, d => d.value) ?? 110;
  const y = d3.scaleLinear().domain([0, Math.max(110, max * 1.1)]).nice().range([h - margin.bottom, margin.top]);
  const x = d3.scaleLinear().domain([2015, 2025]).range([margin.left, w - margin.right]);
  const div = document.createElement("div"); div.className = "q2-chart";
  const tip = document.createElement("div"); tip.className = "q2-tip";
  const svg = d3.create("svg").attr("viewBox", `0 0 ${w} ${h}`);
  svg.append("g").attr("transform", `translate(0,${h-margin.bottom})`).call(d3.axisBottom(x).ticks(11).tickFormat(d3.format("d")));
  svg.append("g").attr("transform", `translate(${margin.left},0)`).call(d3.axisLeft(y).ticks(6).tickFormat(d => `${d}`));
  svg.append("g").selectAll("line").data(y.ticks(6)).join("line")
    .attr("x1", margin.left).attr("x2", w - margin.right)
    .attr("y1", y).attr("y2", y).attr("stroke", "currentColor").attr("opacity", .12);
  svg.append("line").attr("x1", margin.left).attr("x2", w - margin.right)
    .attr("y1", y(100)).attr("y2", y(100)).attr("stroke", "currentColor")
    .attr("stroke-dasharray", "4,4").attr("opacity", .5);
  svg.append("text").attr("x", margin.left + 7).attr("y", y(100) - 5)
    .attr("font-size", 12).attr("fill", "currentColor").text("2019 baseline = 100");
  const path = d3.line().defined(d => Number.isFinite(d.value)).x(d => x(d.year)).y(d => y(d.value));
  lines.forEach((series, j) => {
    svg.append("path").datum(series.values).attr("d", path).attr("fill", "none")
      .attr("stroke", series.color).attr("stroke-width", 2.8);
    svg.append("g").selectAll("circle").data(series.values.filter(d => Number.isFinite(d.value)))
      .join("circle").attr("cx", d => x(d.year)).attr("cy", d => y(d.value))
      .attr("r", 4).attr("fill", series.color).attr("stroke", "var(--theme-background,white)")
      .attr("stroke-width", 1.2).style("cursor", "crosshair")
      .on("pointerenter pointermove", (event, d) => {
        tip.textContent = `${series.label} · ${d.year}: ${d.value.toFixed(1)} (2019=100)${Number.isFinite(d.actual) ? ` · ${fmt(d.actual)} actual` : ""}`;
        tip.style.display = "block";
        const r = div.getBoundingClientRect();
        tip.style.left = `${Math.max(0, Math.min(r.width - tip.offsetWidth, event.clientX - r.left + 12))}px`;
        tip.style.top = `${Math.max(0, event.clientY - r.top - tip.offsetHeight - 8)}px`;
      }).on("pointerleave", () => { tip.style.display = "none"; });
  });
  div.append(svg.node(), tip);
  const legend = document.createElement("div"); legend.className = "q2-legend";
  for (const s of lines) {
    const label = document.createElement("span"); label.className = "q2-key";
    const mark = document.createElement("i"); mark.style.background = s.color;
    label.append(mark, document.createTextNode(s.label)); legend.append(label);
  }
  const out = document.createElement("div"); out.append(div, legend); return out;
}
```

## National traffic and capacity, 2015-2025

The three lines compare national annual passenger segments, available seats, and performed departures, each divided by its own 2019 value. This reveals whether passenger activity, seating capacity, and flight frequency recovered at the same pace.

```js
{
  if (!baseNational) {
    display(html`<p>2019 data is missing. A national recovery index cannot be calculated.</p>`);
  } else {
    const lines = fields.map(m => ({...m, values: national.map(d => ({
      year: d.year, actual: +d[m.key], value: index(d[m.key], baseNational[m.key])
    }))}));
    display(lineChart(lines));
  }
}
```

```js
const referenceYear = view(Inputs.range([2015, 2025], {label: "Selected year", value: 2025, step: 1}));
```

```js
{
  const row = national.find(d => d.year === referenceYear);
  const cards = document.createElement("div"); cards.className = "q2-grid";
  for (const m of fields) {
    const card = document.createElement("div"); card.className = "q2-card";
    const name = document.createElement("div"); name.textContent = m.label;
    const value = document.createElement("div"); value.className = "q2-number";
    const change = document.createElement("div"); change.className = "q2-small";
    value.textContent = row ? fmt(row[m.key]) : "Unavailable";
    const idx = row && baseNational ? index(row[m.key], baseNational[m.key]) : null;
    change.textContent = idx === null ? "No valid 2019 baseline" : `${idx.toFixed(1)} index (${pct(idx - 100)}% vs. 2019)`;
    card.append(name, value, change); cards.append(card);
  }
  display(cards);
}
```

## State and airport recovery comparison

The next chart compares passenger traffic recovery across selected states or departure airports. Each line uses **that location's own 2019 passenger total** as its baseline, rather than the national total.

```js
const geographicLevel = view(Inputs.radio(["State", "Airport"], {
  label: "Compare by",
  value: "State"
}));
```

```js
// Read the radio value in a different block so Framework reacts to changes.
const level = geographicLevel === "Airport" ? "Airport" : "State";
const groupedData = Array.from(d3.group(airportData.filter(d => level === "Airport" || d.state), d => level === "State" ? d.state : d.airport), ([code, rows]) => ({
  code, rows: d3.rollups(rows, vals => sumRows(vals, "passengers"), d => d.year).map(([year, passengers]) => ({year, passengers})).sort((a, b) => a.year - b.year)
})).filter(d => d.code);
const eligible = groupedData.filter(g => (g.rows.find(d => d.year === 2019)?.passengers ?? 0) > 0)
  .sort((a, b) => d3.descending(a.rows.find(d => d.year === 2019)?.passengers ?? 0, b.rows.find(d => d.year === 2019)?.passengers ?? 0));
const regionChoice = view(Inputs.select(eligible.map(d => d.code), {label: `Choose ${level.toLowerCase()}`, multiple: true, value: eligible.slice(0, 5).map(d => d.code)}));
display(html`<p class="viz-note">Listed from most to fewest 2019 passengers. Hold Ctrl (Cmd on a Mac) and click to select several ${level === "State" ? "states" : "airports"}.</p>`);
```

```js
{
  const colors = seriesColors();
  const chosen = Array.isArray(regionChoice) ? regionChoice : [regionChoice].filter(Boolean);
  const lines = eligible.filter(d => chosen.includes(d.code)).map((g, i) => {
    const base = g.rows.find(d => d.year === 2019)?.passengers;
    const byYear = new Map(g.rows.map(d => [d.year, d.passengers]));
    return {label: g.code, color: i < colors.length ? colors[i] : cssColor("--viz-muted"), values: years.map(year => ({
      year, actual: byYear.has(year) ? byYear.get(year) : null,
      value: byYear.has(year) ? index(byYear.get(year), base) : null
    }))};
  });
  display(lines.length ? lineChart(lines) : html`<p>Select at least one location with a valid 2019 baseline.</p>`);
}
```

<p class="q2-note">A missing year is left blank rather than treated as zero. Locations without a positive 2019 passenger baseline are excluded from indexed comparisons.</p>

## Contribution to national passenger traffic

The bars rank states or airports by their share of national departing passenger segments in the selected year. Unlike the indexed lines above, this view compares **traffic size**, not recovery speed.

```js
const topN = view(Inputs.select([5, 10, 15, 20], {label: "Number of locations", value: 10}));
```

```js
{
  const total = national.find(d => d.year === referenceYear)?.passengers;
  const rows = groupedData.map(g => ({code: g.code, passengers: g.rows.find(d => d.year === referenceYear)?.passengers ?? 0}))
    .filter(d => d.passengers > 0).sort((a, b) => d3.descending(a.passengers, b.passengers)).slice(0, topN);
  const w = 980, h = Math.max(210, rows.length * 30 + 50);
  const left = 95, right = 150;
  const x = d3.scaleLinear().domain([0, d3.max(rows, d => d.passengers) ?? 1]).range([left, w - right]);
  const y = d3.scaleBand().domain(rows.map(d => d.code)).range([12, h - 30]).padding(.18);
  const svg = d3.create("svg").attr("viewBox", `0 0 ${w} ${h}`).style("max-width", "100%");
  svg.append("g").attr("transform", `translate(${left},0)`).call(d3.axisLeft(y).tickSize(0));
  svg.append("g").selectAll("rect").data(rows).join("rect")
    .attr("x", left).attr("y", d => y(d.code)).attr("width", d => x(d.passengers) - left)
    .attr("height", y.bandwidth()).attr("fill", cssColor("--viz-s1"));
  svg.append("g").selectAll("text").data(rows).join("text")
    .attr("x", d => x(d.passengers) + 8).attr("y", d => y(d.code) + y.bandwidth()/2 + 4)
    .attr("font-size", 12).attr("fill", "currentColor")
    .text(d => `${total > 0 ? (100 * d.passengers / total).toFixed(2) : "?"}% · ${fmt(d.passengers)}`);
  display(svg.node());
}
```

## Key findings

```js
{
  const p19 = national.find(d => d.year === 2019);
  const p20 = national.find(d => d.year === 2020);
  const p25 = national.find(d => d.year === 2025);
  const section = document.createElement("div");
  if (!p19 || !p20 || !p25) {
    section.textContent = "The 2019, 2020 and 2025 national records are required to summarize recovery.";
  } else {
    const points = [
      `Passenger traffic in 2020 was ${index(p20.passengers, p19.passengers).toFixed(1)}% of its 2019 level.`,
      `By 2025, passenger traffic reached ${index(p25.passengers, p19.passengers).toFixed(1)}% of 2019, while available seats reached ${index(p25.seats, p19.seats).toFixed(1)}%.`,
      `Performed departures reached ${index(p25.departures_performed, p19.departures_performed).toFixed(1)}% of the 2019 level in 2025.`
    ];
    const ul = document.createElement("ul");
    for (const item of points) { const li = document.createElement("li"); li.textContent = item; ul.append(li); }
    section.append(ul);
  }
  display(section);
}
```

## How the data was prepared

The project's pipeline uses BTS T-100 Domestic Segment records for **scheduled passenger service (Class F)**. It aggregates passengers, available seats, and performed departures by year nationally and by departure airport and year. State totals are obtained by summing the airport records within each state. Each national, state, or airport recovery series is divided by its own 2019 total and multiplied by 100. State and airport shares divide the selected location's passenger segments by the national passenger-segment total for the same year.

The processed inputs are `q2_national_year_F.csv` and `q2_airport_year_F.csv`. Zero or missing 2019 denominators are not assigned recovery indices; locations lacking a comparable baseline are omitted from the recovery selector.

<p class="page-credit">Views built by Joe Perinchery.</p>
