---
title: Nonstop routes
toc: false
---

<link rel="stylesheet" href="./components/q4-year-range.css">

<style>
  .q4-comparison {
    display: grid;
    grid-template: "chart range" auto / minmax(0, 1fr) 10.5rem;
    align-items: start;
    gap: 1rem;
  }
  .q4-comparison-chart { grid-area: chart; min-width: 0; }
  .q4-comparison-range { grid-area: range; }
  .q4-nashville { margin: 1rem 0; max-width: 44rem; }
  .q4-nashville svg {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: auto;
    padding: 0.5rem;
    border: 1px solid var(--viz-grid);
    border-radius: 0.75rem;
    background: var(--viz-surface);
  }
  .q4-nashville svg .hit { cursor: pointer; }
  .q4-route-legend form { margin: 0 0 0.25rem; }
  .q4-route-legend form > div { display: flex; flex-wrap: wrap; gap: 0.25rem; }
  .q4-route-legend form > div label {
    position: relative;
    margin: 0;
    min-height: 1.75rem;
    padding: 0 0.25rem;
    border: 1px solid transparent;
    border-radius: 0.375rem;
    cursor: pointer;
  }
  .q4-route-legend input {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    clip-path: inset(50%);
  }
  .q4-route-key { display: inline-flex; align-items: center; gap: 0.25rem; font-size: 0.8125rem; white-space: nowrap; }
  .q4-route-swatch { width: 0.625rem; border-top: 2px solid; }
  .q4-route-swatch[data-status="dropped"] { border-top-style: dashed; }
  .q4-route-legend form > div label:has(input:checked) {
    background: var(--viz-grid);
    border-color: var(--viz-axis);
    font-weight: 650;
  }
  .q4-route-legend label:has(input:focus-visible) { outline: 2px solid var(--viz-s1); }
  .q4-nashville svg .hit:is(:hover, :focus-visible) {
    outline: none;
    stroke: var(--viz-ink);
    stroke-width: 1.5;
  }
  @media (max-width: 760px) {
    .q4-comparison { grid-template: "range" "chart" / minmax(0, 1fr); }
  }
</style>

# Nonstop routes

<div class="rq" data-tier="sr">
<span class="rq-ball" aria-hidden="true">4</span>
<span class="rq-label">Research question 4 of 7 <span class="rarity">SR</span> Network</span>

How have nonstop routes changed since 2015, and which airports gained or lost the most destinations?

</div>

<div class="page-summary">
<span class="page-summary-label">Summary</span>

The bars compare each airport’s nonstop destinations in the first and last years of the selected range. The national trend shows how route counts changed between those years.


<p class="page-howto"><strong>How to use this page</strong> · Set the start and end years on the ruler and choose how many airports to show on each side. Hover or focus a bar for its percent change.</p>

</div>

<details class="defs">
<summary><span class="defs-title">Definitions</span><span class="defs-hint">Click to see what each term on this page means and where the data comes from</span></summary>
<div class="defs-body">

- **Route:** one direction of travel between two airports. Nashville to Denver and Denver to Nashville are two routes.
- **Active route:** at least 52 performed departures in the year (about one a week on average). This drops one-off and charter flights. It does not prove the route ran every week.
- **Nonstop destinations:** the number of different airports an airport has an active route to.
- **Source:** BTS T-100 Domestic Segment, scheduled passenger service (Class F), 2015-2025.

</div>
</details>

```js
import * as d3 from "npm:d3";
import {feature} from "npm:topojson-client@3";
import {nashvilleMap} from "./components/poster-charts.js";
import {divergingBars, routesTrend} from "./components/q4-charts.js";
import {yearRange} from "./components/q4-year-range.js";
import {bindTip, chartFrame, codeView, fmt, legend, tableView} from "./components/viz.js";

const airports = await FileAttachment("./data/q4_airport_year.csv").csv({typed: true});
const national = await FileAttachment("./data/q4_national_year.csv").csv({typed: true});
const chartSource = await FileAttachment("./components/q4-charts.js").text();
const airportsByYear = d3.index(airports, (d) => d.year, (d) => d.airport_id);
```

```js
const rangeInput = yearRange(national[0].year, national.at(-1).year);
const topInput = Inputs.select([5, 10, 15, 20], {label: "Airports per side", value: 10});
const selectedYears = Generators.input(rangeInput);
const topN = Generators.input(topInput);
const airportChart = html`<div class="q4-comparison-chart"></div>`;
const airportChartWidth = Generators.observe((notify) => {
  let width = 0;
  const observer = new ResizeObserver(([entry]) => {
    const nextWidth = Math.floor(entry.contentRect.width);
    if (nextWidth > 0 && nextWidth !== width) {
      width = nextWidth;
      notify(width);
    }
  });
  observer.observe(airportChart);
  return () => observer.disconnect();
});
```

```js
const [startYear, endYear] = selectedYears;
const base = national.find((d) => d.year === startYear);
const startAirports = airportsByYear.get(startYear);
const endAirports = airportsByYear.get(endYear);
const comparable = [...endAirports.values()].filter((d) => startAirports.has(d.airport_id))
  .map((d) => {
    const startDestinations = startAirports.get(d.airport_id).nonstop_destinations;
    const change = d.nonstop_destinations - startDestinations;
    return {...d, startDestinations, change, pctChange: 100 * change / startDestinations};
  });
const newAirports = [...endAirports.values()].filter((d) => !startAirports.has(d.airport_id))
  .sort((a, b) => d3.descending(a.nonstop_destinations, b.nonstop_destinations));
const goneAirports = [...startAirports.values()].filter((d) => !endAirports.has(d.airport_id))
  .sort((a, b) => d3.descending(a.nonstop_destinations, b.nonstop_destinations));
// Break ties by the starting destination count.
const gainers = comparable.filter((d) => d.change > 0)
  .sort((a, b) => d3.descending(a.change, b.change) || d3.descending(a.startDestinations, b.startDestinations))
  .slice(0, topN);
const losers = comparable.filter((d) => d.change < 0)
  .sort((a, b) => d3.ascending(a.change, b.change) || d3.descending(a.startDestinations, b.startDestinations))
  .slice(0, topN)
  .reverse();
const zoomedNational = national.filter((d) => d.year >= startYear && d.year <= endYear)
  .map((d) => {
    const yearAirports = airportsByYear.get(d.year);
    const routeChange = d.active_nonstop_routes - base.active_nonstop_routes;
    const onlyThisYear = [...yearAirports.keys()].filter((id) => !startAirports.has(id)).length;
    const onlyStartYear = [...startAirports.keys()].filter((id) => !yearAirports.has(id)).length;
    return {...d, routeChange, routePctChange: 100 * routeChange / base.active_nonstop_routes, onlyThisYear, onlyStartYear};
  });
const nat = zoomedNational.at(-1);
```

<div class="viz-stats">
  <div><div class="s-label">Active nonstop routes, ${endYear}</div><div class="s-value">${fmt.int(nat.active_nonstop_routes)}</div><div class="s-delta">${fmt.signedInt(nat.routeChange)} (${fmt.signedPct1(nat.routePctChange)}%) vs. ${fmt.int(base.active_nonstop_routes)} in ${startYear}</div></div>
  <div><div class="s-label">Airports compared</div><div class="s-value">${fmt.int(comparable.length)}</div><div class="s-delta">active routes in both ${startYear} and ${endYear}</div></div>
  <div><div class="s-label">Active at one endpoint</div><div class="s-value">${fmt.int(newAirports.length + goneAirports.length)}</div><div class="s-delta">${newAirports.length} active only in ${endYear}, ${goneAirports.length} only in ${startYear}</div></div>
</div>

## Biggest gainers and losers, ${startYear} vs. ${endYear}

<div class="viz-controls">${topInput}</div>
<div class="q4-comparison">
  <div class="q4-comparison-range">${rangeInput}</div>
  ${airportChart}
</div>

```js
airportChart.replaceChildren(legend([
  {label: "Gained destinations", color: "var(--viz-gain)"},
  {label: "Lost destinations", color: "var(--viz-loss)"}
]), divergingBars([...gainers, ...losers], {startYear, endYear, width: airportChartWidth}));
```

<p class="viz-note">Each bar shows one airport’s change in active nonstop destinations from ${startYear} to ${endYear}. The sign and position relative to zero indicate a gain or loss. Airports with an active route in just one of the two years appear in the separate table below.</p>

```js
display(tableView(`Table: every compared airport, ${startYear} vs. ${endYear} (${comparable.length} rows)`,
  comparable.slice().sort((a, b) => d3.descending(a.change, b.change) || d3.ascending(a.airport, b.airport)),
  [
    {label: "Airport", value: (d) => d.airport},
    {label: "City", value: (d) => d.city},
    {label: String(startYear), value: (d) => fmt.int(d.startDestinations)},
    {label: String(endYear), value: (d) => fmt.int(d.nonstop_destinations)},
    {label: "Change", value: (d) => fmt.signedInt(d.change)},
    {label: "% change", value: (d) => `${fmt.signedPct1(d.pctChange)}%`}
  ]));
display(tableView(`Airports active at one endpoint · ${newAirports.length} only in ${endYear}, ${goneAirports.length} only in ${startYear}`,
  [...newAirports, ...goneAirports],
  [
    {label: "Airport", value: (d) => d.airport},
    {label: "City", value: (d) => d.city},
    {label: "Year with active service", value: (d) => String(d.year)},
    {label: "Nonstop destinations", value: (d) => fmt.int(d.nonstop_destinations)}
  ]));
```

## Active nonstop routes nationwide, ${startYear}–${endYear}

<p class="viz-note"><strong>${fmt.signedInt(nat.routeChange)} routes (${fmt.signedPct1(nat.routePctChange)}%)</strong> from ${startYear} to ${endYear}. The vertical scale fits the selected years.</p>

```js
display(routesTrend(zoomedNational, {year: endYear, width, height: 240, fitY: true}));
display(tableView(`Table: nationwide routes by year, ${startYear}–${endYear}`, zoomedNational, [
  {label: "Year", value: (d) => String(d.year)},
  {label: "Active routes", value: (d) => fmt.int(d.active_nonstop_routes)},
  {label: `Change vs. ${startYear}`, value: (d) => fmt.signedInt(d.routeChange)},
  {label: "% change", value: (d) => `${fmt.signedPct1(d.routePctChange)}%`},
  {label: "Airports with service", value: (d) => fmt.int(d.airports_with_service)},
  {label: `Active this year only vs. ${startYear}`, value: (d) => fmt.int(d.onlyThisYear)},
  {label: `Active in ${startYear} only`, value: (d) => fmt.int(d.onlyStartYear)}
]));
```

<p class="viz-note">The sum of every airport's active nonstop destinations, which is the number of active directional routes. This keeps the time dimension that a two-year comparison leaves out.</p>

## Key findings for 2015–2025

- **The network got wider.** There were 23% more active routes in 2025 than in 2015 (7,773 vs. 6,324).
- **Route counts fell less than passenger traffic in 2020.** Active routes fell about 6%, while [passenger traffic recovery](./passenger-recovery) shows passenger segments fell by more than half. By 2021 there were more active routes than in 2019.
- **Some of the biggest gains were at Nashville, Sarasota, Denver, Phoenix, and Dallas/Fort Worth.** Nashville’s count roughly doubled, from 49 to 101 in this dataset.
- **Losses were small.** The largest was Detroit, 12 fewer destinations. Most losers are small airports that lost a few routes.

### Why it matters

The network added 1,449 active one-way routes on net from 2015 to 2025, even as the number of airports with active service fell slightly, from 663 to 656. Most of the net gains came from airports with active service in both years. In 2020, many routes still met the activity threshold even as passenger traffic dropped sharply. Route counts and passenger totals capture different parts of the recovery.

A new nonstop gives travelers another option for reaching a destination and can save a connection. The annual threshold tells us which links qualified. Checking frequency and seat capacity helps show how useful those links are throughout the year. [Hubs vs. small airports](./hubs-vs-small-airports) shows whether passenger growth also spread beyond the original large hubs.

### Nashville’s nonstop destinations, 2015–2025

```js
const [nashvilleRoutes, atlas] = await Promise.all([
  FileAttachment("./data/poster_bna_routes.csv").csv({typed: true}),
  FileAttachment("./data/us-atlas-states-10m.json").json()
]);
const lower48 = {
  type: "FeatureCollection",
  features: feature(atlas, atlas.objects.states).features
    .filter((state) => +state.id <= 56 && !["02", "15"].includes(state.id))
};
const nashvilleCounts = d3.rollup(nashvilleRoutes, (rows) => rows.length, (d) => d.status);
const gained = nashvilleCounts.get("new");
const kept = nashvilleCounts.get("kept");
const dropped = nashvilleCounts.get("dropped");
const mapPalette = {
  ink: "var(--viz-ink)",
  surface: "var(--viz-surface)",
  land: "var(--viz-grid)",
  boundary: "var(--viz-axis)",
  kept: "var(--viz-muted)",
  gained: "var(--viz-gain)",
  lost: "var(--viz-loss)"
};
const routeLabels = {all: "All", new: "New", kept: "Kept", dropped: "Dropped"};
const routeColors = {new: mapPalette.gained, kept: mapPalette.kept, dropped: mapPalette.lost};
const routeFilterInput = Inputs.radio(Object.keys(routeLabels), {
  value: "all",
  format: (status) => html`<span class="q4-route-key">
    ${status === "all" ? null : html`<span class="q4-route-swatch" data-status=${status}
      style=${{color: routeColors[status]}} aria-hidden="true"></span>`}
    ${status === "all" ? routeLabels.all : `${routeLabels[status]} (${nashvilleCounts.get(status)})`}
  </span>`
});
routeFilterInput.setAttribute("aria-label", "Show Nashville routes");
const routeFilter = Generators.input(routeFilterInput);
```

The airport bars show net change. Nashville gained ${gained} destinations, kept ${kept}, and lost ${dropped}. The new routes extended Nashville’s nonstop reach to places such as San Juan, Puerto Rico.

<p class="viz-note">Hover, tap, or focus a destination to see its route details.</p>

```js
const nashvilleFrame = chartFrame();
const activeYears = {new: "2025 only", kept: "2015 and 2025", dropped: "2015 only"};
const nashvilleMapNode = nashvilleMap(nashvilleRoutes, lower48, {
  width: 620,
  height: 340,
  palette: mapPalette,
  routeStatus: routeFilter,
  showLegend: false,
  bindDestinations(targets) {
    const title = (d) => `${d.airport} · ${d.city}`;
    const tooltip = (d) => [
      title(d),
      [
        {key: "Active in", value: activeYears[d.status]},
        ...(d.departures_performed_2025 == null ? [] : [
          {key: "2025 departures", value: fmt.int(d.departures_performed_2025)}
        ])
      ]
    ];
    targets.attr("role", "img")
      .attr("aria-label", (d) => {
        const [name, rows] = tooltip(d);
        return [name, ...rows.map(({key, value}) => `${key} ${value}`)].join(". ");
      })
      .on("click", (event, d) => nashvilleFrame.show(event, ...tooltip(d)));
    bindTip(targets, nashvilleFrame, tooltip);
  }
});
nashvilleFrame.root.append(nashvilleMapNode);
```

<figure class="q4-nashville">
  <div class="q4-route-legend">${routeFilterInput}</div>
  ${nashvilleFrame.root}
  <figcaption class="viz-note">The map compares 2015 and 2025, the same years shown on the <a href="./poster">poster</a>. Nashville’s ${kept + gained} destinations in 2025 exclude the same-airport return counted in the bar chart.</figcaption>
</figure>

## How the data was prepared

`pipeline/prep_q4_q5.py` builds both tables from the notebook’s Class F route table (`q4_routes.csv`). It keeps routes with at least 52 departures and counts distinct destinations per origin airport and year. The dashboard compares those counts using airport IDs and the selected years. The Milestone 2 version counted routes with a single departure (see `pipeline/README.md`).

The Nashville map uses the same BTS route data, with airport coordinates from [OurAirports](https://ourairports.com/data/) and boundaries from [U.S. Atlas](https://github.com/topojson/us-atlas). The map data are prepared by `pipeline/prep_poster.py`.

```js
display(codeView("Show the D3 code for this page (components/q4-charts.js)", chartSource));
```

<p class="page-credit">Views built by Ronak Pradhan.</p>
