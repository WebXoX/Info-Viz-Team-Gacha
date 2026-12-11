---
title: On-time performance
toc: false
---

# On-time performance

<div class="rq" data-tier="ssr">
<span class="rq-ball" aria-hidden="true">6</span>
<span class="rq-label">Research question 6 of 7 <span class="rarity">SSR</span> Reliability</span>

Did on-time performance keep pace with traffic, and which airports and carriers are most delay-prone, when, and why?

</div>

<div class="page-summary">
<span class="page-summary-label">Summary</span>

The question has two parts, so the page has two views:

- **View 1** compares two changes at each busy airport between 2018 and 2025: traffic and the on-time arrival rate. Did performance keep pace?
- **View 2** ranks airports or airlines by delay minutes per flight in 2025, split by cause, with each one's worst month. Which, why and when?


<p class="page-howto"><strong>How to use this page:</strong> hover a dot in View 1 for its numbers; in View 2, rank airports or airlines and choose how many to show.</p>

</div>

<details class="defs">
<summary><span class="defs-title">Definitions</span><span class="defs-hint">Click to see what each term on this page means and where the data comes from</span></summary>
<div class="defs-body">

- **Busy airports:** the 72 large and medium hubs of 2025 (0.25% or more of national passengers, the groups from [Hubs vs. small airports](./hubs-vs-small-airports)).
- **Traffic:** performed departures from the airport (BTS T-100, Class F).
- **On time:** arrived less than 15 minutes after schedule. Only flights that were not cancelled or diverted and have a recorded arrival delay count.
- **Arrivals belong to the destination airport,** where the flight landed.
- **On-time source:** BTS Reporting Carrier On-Time Performance. It covers only the larger airlines (0.5% or more of domestic scheduled passenger revenue), so rates describe those airlines' flights, not every flight.
- **Why 2018:** the reporting threshold changed in 2018. The set of reporting airlines can still change between years, so each airport's data coverage is shown.

</div>
</details>

```js
import * as d3 from "npm:d3";
import {CAUSES, causeBars, paceScatter} from "./components/q6-charts.js";
import {codeView, fmt, legend, swatch, tableView} from "./components/viz.js";

const change = await FileAttachment("./data/q6_airport_change.csv").csv({typed: true});
const airportDelays = await FileAttachment("./data/q6_airport_delays.csv").csv({typed: true});
const carrierDelays = await FileAttachment("./data/q6_carrier_delays.csv").csv({typed: true});
const chartSource = await FileAttachment("./components/q6-charts.js").text();
const drawn = change.filter((d) => d.included === true || d.included === "True");
const excluded = change.filter((d) => !drawn.includes(d));
const fell = drawn.filter((d) => d.on_time_change_pp < 0);
const trafficDown = drawn.filter((d) => d.traffic_change_pct < 0);
```

## View 1: Traffic change vs. on-time change, 2018 to 2025

<div class="viz-stats">
  <div><div class="s-label">Busy airports whose on-time rate fell</div><div class="s-value">${fell.length} of ${drawn.length}</div><div class="s-delta">median change ${fmt.signedPp2(d3.median(drawn, (d) => d.on_time_change_pp))} pp</div></div>
  <div><div class="s-label">Fell despite fewer departures</div><div class="s-value">${fmt.int(trafficDown.filter((d) => d.on_time_change_pp < 0).length)} of ${trafficDown.length}</div><div class="s-delta">busy airports that flew fewer flights in 2025 than in 2018</div></div>
</div>

```js
const keyBox = document.createElement("div");
keyBox.className = "viz-legend";
for (const [label, fill] of [["Large hub (filled)", "var(--viz-s1)"], ["Medium hub (hollow)", "var(--viz-surface)"]]) {
  const item = document.createElement("span");
  item.className = "item";
  const s = d3.create("svg").attr("width", 14).attr("height", 14).attr("aria-hidden", true);
  s.append("circle").attr("cx", 7).attr("cy", 7).attr("r", 5).style("fill", fill).style("stroke", "var(--viz-s1)").attr("stroke-width", 2);
  item.append(s.node(), document.createTextNode(label));
  keyBox.append(item);
}
display(keyBox);
display(paceScatter(drawn, {width, labelled: ["DCA", "SAN", "DEN", "DTW", "LAX", "SFO", "EWR", "BNA", "AUS", "HOU", "MIA"]}));
```

<p class="viz-note">One dot per busy airport. Dots in the shaded area lost on-time performance. If on-time performance had kept pace with traffic, airports that grew would sit near or above the zero line, and airports that shrank would sit above it. Sarasota (SRQ, +182% departures) is drawn at the right edge with its value so the other airports are not squeezed together. ${excluded.length ? `Not drawn: ${excluded.map((d) => d.airport).join(", ")}, where less than half of the T-100 flights have on-time records in at least one of the two years (coverage ${excluded.map((d) => `${d.coverage_pct_2018}% / ${d.coverage_pct_2025}%`).join(", ")}).` : ""} Hover near a dot for its numbers.</p>

```js
display(tableView(`Table: all ${drawn.length} airports in View 1`, drawn, [
  {label: "Airport", value: (d) => d.airport},
  {label: "Group 2025", value: (d) => d.tier_2025},
  {label: "Departures 2018", value: (d) => fmt.int(d.departures_performed_2018)},
  {label: "Departures 2025", value: (d) => fmt.int(d.departures_performed_2025)},
  {label: "Traffic change", value: (d) => `${fmt.signedPct1(d.traffic_change_pct)}%`},
  {label: "On-time 2018", value: (d) => `${d3.format(".2f")(d.on_time_rate_pct_2018)}%`},
  {label: "On-time 2025", value: (d) => `${d3.format(".2f")(d.on_time_rate_pct_2025)}%`},
  {label: "Change (pp)", value: (d) => fmt.signedPp2(d.on_time_change_pp)},
  {label: "Coverage 2018", value: (d) => `${d.coverage_pct_2018}%`},
  {label: "Coverage 2025", value: (d) => `${d.coverage_pct_2025}%`}
]));
```

## View 2: Most delay-prone in 2025, and why

```js
const controls = html`<div class="viz-controls"></div>`;
const byInput = Inputs.radio(["Airports", "Airlines"], {label: "Rank", value: "Airports"});
const nInput = Inputs.select([10, 15, 25, 72], {label: "Airports shown", value: 15, format: (n) => (n === 72 ? "All 72" : String(n))});
controls.append(byInput, nInput);
display(controls);
const by = Generators.input(byInput);
const topN = Generators.input(nInput);
```

```js
display(legend(CAUSES.map((c) => ({label: c.label, color: c.color}))));
const rows = by === "Airports" ? airportDelays.slice(0, topN) : carrierDelays;
nInput.querySelector("select").disabled = by !== "Airports"; // the airport count does not apply to airlines
display(causeBars(rows, {
  width,
  name: by === "Airports"
    ? (d, narrow) => (narrow ? d.airport : `${d.airport} · ${d.city.split(",")[0].split("/")[0]}`)
    : (d, narrow) => (narrow ? d.carrier_code : `${d.carrier_code} · ${d.carrier_name.replace(/ (Inc\.|Co\.|Corp\.)$/, "")}`),
  detail: "Cause minutes are recorded only for flights 15+ minutes late, and describe the late flight, not where the delay began."
}));
```

<p class="viz-note">${by === "Airports" ? `The ${rows.length} busy airports with the most delay minutes per arriving flight in 2025.` : `All ${rows.length} reporting airlines with at least 50,000 valid arrivals in 2025 (the airport-count control does not apply).`} Bar length is total delay minutes divided by every valid arrival, so it combines how often and how badly flights were late. The five causes are always in the same order; security delays are under 0.1 minute per flight and barely visible. The text after each bar gives the total, the on-time rate, and the month of 2025 with the most delay minutes per flight (months with fewer than 500 arrivals are skipped). Hover a row for every cause.</p>

```js
display(tableView(`Table: ${by === "Airports" ? `all ${airportDelays.length} busy airports` : `all ${carrierDelays.length} airlines`}, 2025`,
  by === "Airports" ? airportDelays : carrierDelays, [
    {label: "#", value: (d) => String(d.rank_most_delay_prone)},
    {label: by === "Airports" ? "Airport" : "Airline", value: (d) => (by === "Airports" ? d.airport : `${d.carrier_code} ${d.carrier_name}`)},
    {label: "Valid arrivals", value: (d) => fmt.int(d.valid_arrivals)},
    {label: "On-time", value: (d) => `${d3.format(".2f")(d.on_time_rate_pct)}%`},
    {label: "Delay min/flight", value: (d) => d3.format(".2f")(d.delay_min_per_flight)},
    ...CAUSES.map((c) => ({label: c.label, value: (d) => d3.format(".2f")(d[c.key])})),
    {label: "Worst month", value: (d) => `${d.worst_month} (${d3.format(".1f")(d.worst_month_delay_min_per_flight)})`}
  ]));
```

## Key findings

- **On-time performance did not keep pace.** The on-time rate fell at 68 of the 71 busy airports (median -3.2 points).
- **Punctuality fell at airports with rising and falling departure counts.** It fell at airports that grew, like Denver, and at airports that flew fewer flights, like Detroit. The three that improved, Newark, San Francisco and Houston Hobby, all flew fewer flights.
- **Most delay-prone in 2025:** Newark (24.7 delay minutes per flight), then Washington National, Dallas/Fort Worth, Philadelphia and Chicago O'Hare. New York and Washington area airports fill much of the top ten.
- **Leading reported delay category in 2025:** late incoming aircraft at 59 of 72 busy airports. At Newark, the air traffic system ranked first.
- **When:** July is the worst month at most airports (51 of 72), December at 12 more.
- **Airlines:** PSA Airlines (flying as American Eagle) and Frontier had the most delay minutes per flight; Hawaiian, Alaska and Southwest the fewest.

### Why it matters

Track reliability alongside traffic. On-time arrival rates declined at 35 of the 38 comparable busy airports that operated fewer departures. If each of the 71 comparable airports had kept its 2018 on-time rate with the same number of valid arrivals it recorded in 2025, the sample would have had about 185,000 fewer late arrivals in 2025.

Airline-reported carrier delays and late incoming aircraft accounted for about 79% of the increase in reported delay minutes per arrival in the [poster’s comparison of 2018 and 2025](./poster). That gives airlines a reason to review aircraft rotations and the time scheduled between flights. The reported categories describe where delay minutes were assigned. Tracing the cause of an individual delay would require following the aircraft across flights.

## How the data was prepared

1. `pipeline/download_ontime.py` downloads the 132 monthly BTS On-Time files (2015-2025).
2. `pipeline/prep_ontime.py` reads them and aggregates to destination airport x airline x month: flights, cancellations, valid arrivals, on-time arrivals and summed minutes for each delay cause. Rates are always computed later as ratios of these sums, so they are weighted by flights. The notebook's Q6 cells use the same definitions; the Milestone 2 version grouped arrivals by the origin airport.
3. `pipeline/prep_q6.py` joins T-100 departures and the airport groups, applies the 50% coverage rule, and writes the three tables used on this page.

```js
display(codeView("Show the D3 code for this page (components/q6-charts.js)", chartSource));
```

<p class="page-credit">Views built by Ronak Pradhan.</p>
