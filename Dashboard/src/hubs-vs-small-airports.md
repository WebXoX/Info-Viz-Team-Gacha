---
title: Hubs vs. small airports
toc: false
---

# Hubs vs. small airports

<div class="rq" data-tier="sr">
<span class="rq-ball" aria-hidden="true">5</span>
<span class="rq-label">Research question 5 of 7 <span class="rarity">SR</span> Network</span>

Do small airports follow different trends than major hubs, and has traffic concentrated at the busiest airports?

</div>

<div class="page-summary">
<span class="page-summary-label">Summary</span>

The main chart follows one number over time, each airport group's share of all U.S. domestic passengers, from 2015 to 2025. It draws the change since 2015, because the shares move by only a point or two and would otherwise look like flat lines.


<p class="page-howto"><strong>How to use this page:</strong> switch how airports are grouped, and click a legend entry to hide or show its line; hover the chart for every group's numbers.</p>

</div>

<details class="defs">
<summary><span class="defs-title">Definitions</span><span class="defs-hint">Click to see what each term on this page means and where the data comes from</span></summary>
<div class="defs-body">

- **Airport groups** use the FAA hub thresholds on each airport's share of that year's national passengers:
  - **Large hub:** 1% or more.
  - **Medium hub:** 0.25% to under 1%.
  - **Small & non-hub:** under 0.25% (the FAA's small hubs and non-hubs, merged). Called "small airports" below.
- **Top 10:** the ten airports with the most passengers. All ten are large hubs, so this line overlaps the large-hub line. It is not a fourth group.
- **Passengers:** T-100 passengers departing each airport. A connecting traveler counts at every airport they fly out of. The FAA uses enplanements, so our groups are close to the official ones but not identical.
- **Source:** BTS T-100 Domestic Segment, scheduled passenger service (Class F), 2015-2025.

</div>
</details>

```js
import * as d3 from "npm:d3";
import {SERIES, TOP, groupYears, membershipTable, shareChangeChart} from "./components/q5-charts.js";
import {codeView, fmt, swatch, tableView} from "./components/viz.js";

const airportYears = await FileAttachment("./data/q5_airport_year_tier.csv").csv({typed: true});
const chartSource = await FileAttachment("./components/q5-charts.js").text();
```

```js
const modeInput = Inputs.radio(new Map([
  ["Re-assigned every year (official-style tiers)", "annual"],
  ["Fixed at each airport's 2015 group", "fixed"]
]), {label: "Group membership", value: "annual"});
display(modeInput);
const mode = Generators.input(modeInput);
```

```js
// Legend doubles as a filter: click an entry to hide or show that line. Colors stay with the group.
const visibleState = Mutable(SERIES.map((s) => s.name));
const toggle = (name) => {
  const v = visibleState.value;
  visibleState.value = v.includes(name) ? (v.length > 1 ? v.filter((n) => n !== name) : v) : [...v, name];
};
```

```js
const rows = groupYears(airportYears, mode);
const box = document.createElement("div");
box.className = "viz-legend";
for (const s of SERIES) {
  const b = document.createElement("button");
  b.type = "button";
  b.setAttribute("aria-pressed", String(visibleState.includes(s.name)));
  b.title = `Show or hide ${s.name}`;
  b.append(swatch({color: s.color, shape: "line", dash: s.dash, symbol: s.symbol}), document.createTextNode(s.name));
  b.addEventListener("click", () => toggle(s.name));
  box.append(b);
}
display(box);
display(shareChangeChart(rows, {visible: visibleState, width}));
```

<p class="viz-note">${mode === "annual"
  ? "Groups re-assigned every year: an airport that grows past 1% of national passengers moves into the large-hub line that year, so a line mixes real growth with airports joining or leaving the group."
  : "Groups fixed in 2015: every airport stays in the group it was in during 2015 (airports with no 2015 passengers count as small), and the top 10 are 2015's top 10. A line now moves only because those airports' traffic changed."} Line style and marker shape tell the groups apart without color; hover anywhere on the chart for every group's share, change and airport count in that year. Click a legend entry to hide or show a line.</p>

```js
display(tableView(`Table: share of national passengers by group and year (${mode === "annual" ? "re-assigned every year" : "fixed 2015 groups"})`,
  rows, [
    {label: "Year", value: (d) => String(d.year)},
    {label: "Group", value: (d) => d.series},
    {label: "Airports", value: (d) => fmt.int(d.airport_count)},
    {label: "Passengers", value: (d) => fmt.int(d.passengers)},
    {label: "Share", value: (d) => `${d3.format(".2f")(d.share_of_national_pct)}%`},
    {label: "Change vs. 2015 (pp)", value: (d) => fmt.signedPp2(d.share_change_from_2015_pp)}
  ]));
```

## Which airports changed group?

```js
const moveYearInput = Inputs.range([2016, 2025], {label: "Compare 2015 with", step: 1, value: 2025});
display(moveYearInput);
const moveYear = Generators.input(moveYearInput);
```

```js
const wrap = document.createElement("div");
wrap.className = "viz-scroll-x";
wrap.append(membershipTable(airportYears, moveYear));
display(wrap);
const t15 = new Map(airportYears.filter((d) => d.year === 2015).map((d) => [d.airport_id, d.tier]));
const moved = airportYears.filter((d) => d.year === moveYear && t15.has(d.airport_id) && t15.get(d.airport_id) !== d.tier)
  .sort((a, b) => d3.ascending(t15.get(a.airport_id), t15.get(b.airport_id)) || d3.descending(a.passengers, b.passengers));
display(tableView(`List: the ${moved.length} airports in a different group in ${moveYear} than in 2015`, moved, [
  {label: "Airport", value: (d) => d.airport},
  {label: "City", value: (d) => d.city},
  {label: "2015 group", value: (d) => t15.get(d.airport_id)},
  {label: `${moveYear} group`, value: (d) => d.tier},
  {label: `${moveYear} share`, value: (d) => `${d3.format(".2f")(d.share_of_national_pct)}%`}
]));
```

<p class="viz-note">Rows are each airport's group in 2015, columns its group in the selected year; the diagonal is airports that stayed put. "No passengers" covers airports with no scheduled passenger departures in one of the two years.</p>

## Key findings

- **With groups re-assigned every year, the shares barely move.** Large hubs carried 68.5% of passengers in 2015 and 68.6% in 2025. The only visible shift is 2020, when large hubs briefly lost 1.5 points.
- **Following the same airports shows real change.** With groups fixed at 2015, the 2015 large hubs fell to 64.8% of passengers (-3.7 points). The 2015 small airports gained the most (+2.5 points).
- **The two views differ because growing airports moved up a group.** Nashville, Austin, Honolulu and Washington Dulles became large hubs. Nine small airports, including Charleston and Sarasota, became medium hubs.
- **Traffic did not concentrate at the very top.** The ten busiest airports' share fell from 36.0% to 34.7%.

### Why it matters

The airports that were large hubs in 2015 carried about 65 million more departing passenger segments in 2025, even as their national share fell by 3.7 percentage points. Airports outside that group grew faster overall. When the chart reassigns groups every year, growing airports like Nashville and Austin move into the large-hub group and help keep its share steady. Following the same airports shows how the share of passenger traffic shifted.

For planners, this points to the value of tracking individual airports as they grow and reviewing whether gates and terminals can handle the added traffic. Passenger segments include connecting travelers, so assessing local demand would also require itinerary data. [Capacity vs. connectivity](./capacity-vs-connectivity) shows how an airport’s seat capacity relates to the number of places it serves nonstop.

## How the data was prepared

`pipeline/prep_q4_q5.py` sums Class F passengers per departing airport and year (from the notebook's `shared_airport_year_F.csv`), computes each airport's share of that year's national total, assigns the group for every year, and ranks airports within each year. The fixed-2015 view is computed on this page from the same table. The notebook's Q5 cell makes the same two tables; the Milestone 2 version grouped airports by fixed 2019 passenger-volume terciles.

```js
display(codeView("Show the D3 code for this page (components/q5-charts.js)", chartSource));
```

<p class="page-credit">Views built by Ronak Pradhan.</p>
