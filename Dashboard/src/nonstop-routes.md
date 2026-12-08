---
title: Nonstop routes
toc: false
---

# Nonstop routes

<div class="rq" data-tier="sr">
<span class="rq-ball" aria-hidden="true">4</span>
<span class="rq-label">Research question 4 of 7 <span class="rarity">SR</span> Network</span>

How have nonstop routes changed since 2015, and which airports gained or lost the most destinations?

</div>

<div class="page-summary">
<span class="page-summary-label">Summary</span>

The main chart compares one number for each airport, how many nonstop destinations it serves, in 2015 and in a later year you pick. It ranks the change, so the biggest gainers and losers stand out.


<p class="page-howto"><strong>How to use this page:</strong> choose the comparison year and how many airports to show on each side; hover a bar for its percent change.</p>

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
import {divergingBars, routesTrend} from "./components/q4-charts.js";
import {codeView, fmt, legend, tableView} from "./components/viz.js";

const airports = await FileAttachment("./data/q4_airport_year.csv").csv({typed: true});
const national = await FileAttachment("./data/q4_national_year.csv").csv({typed: true});
const chartSource = await FileAttachment("./components/q4-charts.js").text();
```

```js
const controls = html`<div class="viz-controls"></div>`;
const yearInput = Inputs.range([2016, 2025], {label: "Compare 2015 with", step: 1, value: 2025});
const topInput = Inputs.select([5, 10, 15, 20], {label: "Airports per side", value: 10});
controls.append(yearInput, topInput);
display(controls);
const year = Generators.input(yearInput);
const topN = Generators.input(topInput);
```

```js
const nat = national.find((d) => d.year === year);
const base = national.find((d) => d.year === 2015);
const inYear = airports.filter((d) => d.year === year);
const ids2015 = new Set(airports.filter((d) => d.year === 2015).map((d) => d.airport_id));
const idsYear = new Set(inYear.map((d) => d.airport_id));
const comparable = inYear.filter((d) => ids2015.has(d.airport_id));
const newAirports = inYear.filter((d) => !ids2015.has(d.airport_id))
  .sort((a, b) => d3.descending(a.nonstop_destinations, b.nonstop_destinations));
const goneAirports = airports.filter((d) => d.year === 2015 && !idsYear.has(d.airport_id))
  .sort((a, b) => d3.descending(a.nonstop_destinations, b.nonstop_destinations));
// Ties are broken by the 2015 count (larger airports first), so the ranking is stable.
const gainers = comparable.filter((d) => d.change_from_2015 > 0)
  .sort((a, b) => d3.descending(a.change_from_2015, b.change_from_2015) || d3.descending(a.destinations_2015, b.destinations_2015))
  .slice(0, topN);
const losers = comparable.filter((d) => d.change_from_2015 < 0)
  .sort((a, b) => d3.ascending(a.change_from_2015, b.change_from_2015) || d3.descending(a.destinations_2015, b.destinations_2015))
  .slice(0, topN)
  .reverse();
```

<div class="viz-stats">
  <div><div class="s-label">Active nonstop routes, ${year}</div><div class="s-value">${fmt.int(nat.active_nonstop_routes)}</div><div class="s-delta">${fmt.signedInt(nat.routes_change_from_2015)} (${fmt.signedPct1(nat.routes_pct_change_from_2015)}%) vs. ${fmt.int(base.active_nonstop_routes)} in 2015</div></div>
  <div><div class="s-label">Airports compared</div><div class="s-value">${fmt.int(comparable.length)}</div><div class="s-delta">active routes in both 2015 and ${year}</div></div>
  <div><div class="s-label">Not comparable</div><div class="s-value">${fmt.int(newAirports.length + goneAirports.length)}</div><div class="s-delta">${newAirports.length} new in ${year}, ${goneAirports.length} without an active route in ${year}</div></div>
</div>

## Biggest gainers and losers, 2015 vs. ${year}

```js
display(legend([
  {label: "Gained destinations", color: "var(--viz-gain)"},
  {label: "Lost destinations", color: "var(--viz-loss)"}
]));
display(divergingBars([...gainers, ...losers], {year, width}));
```

<p class="viz-note">Each bar is one airport's change in active nonstop destinations; the label gives the change and the two counts (2015 to ${year}). Direction is shown by the side of the zero line and the sign, not only by color. Only airports with an active route in both years are ranked; airports that started or stopped service are listed below instead of being counted as a change from or to zero. Hover a row for the percent change.</p>

```js
display(tableView(`Table: every compared airport, 2015 vs. ${year} (${comparable.length} rows)`,
  comparable.slice().sort((a, b) => d3.descending(a.change_from_2015, b.change_from_2015) || d3.ascending(a.airport, b.airport)),
  [
    {label: "Airport", value: (d) => d.airport},
    {label: "City", value: (d) => d.city},
    {label: "2015", value: (d) => fmt.int(d.destinations_2015)},
    {label: String(year), value: (d) => fmt.int(d.nonstop_destinations)},
    {label: "Change", value: (d) => fmt.signedInt(d.change_from_2015)},
    {label: "% change", value: (d) => `${fmt.signedPct1(d.pct_change_from_2015)}%`}
  ]));
display(tableView(`Not comparable: ${newAirports.length} airports new in ${year}, ${goneAirports.length} with no active route in ${year}`,
  [...newAirports.map((d) => ({...d, status: `New in ${year}`, n: d.nonstop_destinations})),
   ...goneAirports.map((d) => ({...d, status: `No active route in ${year}`, n: d.nonstop_destinations}))],
  [
    {label: "Airport", value: (d) => d.airport},
    {label: "City", value: (d) => d.city},
    {label: "Status", value: (d) => d.status},
    {label: "Destinations (in the year it had service)", value: (d) => fmt.int(d.n)}
  ]));
```

## Active nonstop routes nationwide, 2015-2025

```js
display(routesTrend(national, {year, width}));
display(tableView("Table: nationwide routes by year", national, [
  {label: "Year", value: (d) => String(d.year)},
  {label: "Active routes", value: (d) => fmt.int(d.active_nonstop_routes)},
  {label: "Change vs. 2015", value: (d) => fmt.signedInt(d.routes_change_from_2015)},
  {label: "% change", value: (d) => `${fmt.signedPct1(d.routes_pct_change_from_2015)}%`},
  {label: "Airports with service", value: (d) => fmt.int(d.airports_with_service)},
  {label: "New vs. 2015", value: (d) => fmt.int(d.airports_new_vs_2015)},
  {label: "Gone vs. 2015", value: (d) => fmt.int(d.airports_gone_vs_2015)}
]));
```

<p class="viz-note">The sum of every airport's active nonstop destinations, which is the number of active directional routes. This keeps the time dimension that a two-year comparison leaves out.</p>

## Key findings

- **The network got wider.** There were 23% more active routes in 2025 than in 2015 (7,773 vs. 6,324).
- **2020 cut flights, not routes.** Routes fell only 6% in 2020, while [passenger traffic recovery](./passenger-recovery) shows passengers fell by more than half. By 2021 there were more routes than in 2019.
- **Growth was strongest in the South and Southwest.** Nashville doubled its destinations (49 to 101). Sarasota, Denver, Phoenix and Dallas/Fort Worth follow.
- **Losses were small.** The largest was Detroit, 12 fewer destinations. Most losers are small airports that lost a few routes.

These are counts of routes, not of seats or flights: an airport can add destinations while flying each one less often. [Capacity vs. connectivity](./capacity-vs-connectivity) puts route counts next to seat capacity.

## How the data was prepared

`pipeline/prep_q4_q5.py` builds both tables from the notebook's route table (`q4_routes.csv`: performed departures per year, origin and destination, Class F): it keeps routes with at least 52 departures, counts distinct destinations per origin airport and year, and attaches the 2015 count. The notebook's Q4 cell uses the same 52-departure rule; the Milestone 2 version counted a route with a single departure (see `pipeline/README.md`).

```js
display(codeView("Show the D3 code for this page (components/q4-charts.js)", chartSource));
```

<p class="page-credit">Views built by Ronak Pradhan.</p>
