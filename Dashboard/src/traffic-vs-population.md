---
title: Traffic vs. state population
toc: false
---

# Traffic vs. state population

<div class="rq" data-tier="r">
<span class="rq-ball" aria-hidden="true">3</span>
<span class="rq-label">Research question 3 of 7 <span class="rarity">R</span> Traffic</span>

How does U.S. domestic departing passenger activity compare with state population, and does Georgia stand out?

</div>

<div class="page-summary">
<span class="page-summary-label">Summary</span>

This page compares the number of **departing passenger segments per resident** in each state, using a map and a ranked bar chart. Select a year from 2015 to 2025 and click a state to inspect its values.


<p class="page-howto"><strong>How to use this page:</strong> move the year slider, then click a state on the map or a bar to see its details.</p>

</div>

<details class="defs">
<summary><span class="defs-title">Definitions</span><span class="defs-hint">Click to see what each term on this page means and where the data comes from</span></summary>
<div class="defs-body">

- **Departing passenger segment:** One passenger carried on a nonstop domestic flight segment departing an airport in the state. Connecting passengers may be counted on multiple segments.
- **Passengers per resident:** Departing passenger segments from airports in a state divided by that state's annual population. This does **not** measure the percentage of residents who flew.
- **Geographic scope:** The 50 states and Washington, D.C.; territories are excluded because their population estimates are not part of this comparison.
- **Source:** BTS T-100 Domestic Segment, scheduled passenger service (Class F), and U.S. Census annual state population estimates, 2015-2025.

</div>
</details>

```js
import {cssColor, seriesColors} from "./components/palette.js";
```

<style>
  .q3-summary {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    margin: 14px 0;
  }

  .q3-stat {
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 14px;
  }

  .q3-stat-label {
    font-size: 13px;
    color: var(--muted);
  }

  .q3-stat-value {
    font-size: 24px;
    font-weight: 650;
    margin-top: 5px;
  }

  .q3-note {
    font-size: 13px;
    color: var(--muted);
  }

  @media (max-width: 650px) {
    .q3-summary { grid-template-columns: 1fr; }
  }
</style>

```js
import * as d3 from "npm:d3";
import {feature} from "npm:topojson-client@3";

const records = await FileAttachment("./data/q3_state_year.csv").csv({typed: true});
// Public US Atlas boundary file. Requires internet access in the viewer's browser.
const atlas = await d3.json("https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json");

const fipsToCode = {
  "01":"AL","02":"AK","04":"AZ","05":"AR","06":"CA","08":"CO",
  "09":"CT","10":"DE","11":"DC","12":"FL","13":"GA","15":"HI",
  "16":"ID","17":"IL","18":"IN","19":"IA","20":"KS","21":"KY",
  "22":"LA","23":"ME","24":"MD","25":"MA","26":"MI","27":"MN",
  "28":"MS","29":"MO","30":"MT","31":"NE","32":"NV","33":"NH",
  "34":"NJ","35":"NM","36":"NY","37":"NC","38":"ND","39":"OH",
  "40":"OK","41":"OR","42":"PA","44":"RI","45":"SC","46":"SD",
  "47":"TN","48":"TX","49":"UT","50":"VT","51":"VA","53":"WA",
  "54":"WV","55":"WI","56":"WY"
};

const stateFeatures = feature(atlas, atlas.objects.states).features
  .map(d => ({...d, code: fipsToCode[String(d.id).padStart(2, "0")]}))
  .filter(d => d.code);

const stateNames = new Map(stateFeatures.map(d => [d.code, d.properties.name]));
const years = [...new Set(records.map(d => +d.year).filter(Number.isFinite))].sort((a,b) => a-b);
const validStates = new Set(Object.values(fipsToCode));

// Normalize numerical columns and respect the documented 50 states + DC scope.
const stateRows = records
  .map(d => ({
    ...d,
    year: +d.year,
    state: String(d.state || "").trim().toUpperCase(),
    passengers: d.passengers === "" || d.passengers == null ? NaN : +d.passengers,
    population: d.population === "" || d.population == null ? NaN : +d.population
  }))
  .filter(d => validStates.has(d.state));

const numberFormat = d3.format(",.0f");
const rateFormat = d3.format(".2f");
```

## Explore passenger activity per resident

```js
const year = view(Inputs.range(d3.extent(years), {
  label: "Year",
  value: years.includes(2025) ? 2025 : d3.max(years),
  step: 1
}));

const selectedState = Mutable("GA");
function chooseState(code) {
  if (validStates.has(code)) selectedState.value = code;
}
```

```js
const annual = stateRows
  .filter(d => d.year === year && Number.isFinite(d.passengers) && Number.isFinite(d.population) && d.population > 0)
  .map(d => ({...d, rate: d.passengers / d.population}));

const stateByCode = new Map(annual.map(d => [d.state, d]));
const maxRate = d3.max(annual, d => d.rate) || 1;
const color = d3.scaleSequential(d3.interpolateLab(cssColor("--viz-seq-lo"), cssColor("--viz-seq-hi"))).domain([0, maxRate]);
```

## Passenger activity relative to state population

The map and bar chart compare **the same ratio** for every state in the selected year. Darker states and longer bars represent more departing passenger segments per resident, not a higher share of residents who flew.

```js
const topState = [...annual].sort((a, b) => d3.descending(a.rate, b.rate))[0];
const georgia = stateByCode.get("GA");
const gaRank = georgia ? 1 + annual.filter(d => d.rate > georgia.rate).length : null;
const usRatio = d3.sum(annual, d => d.passengers) / d3.sum(annual, d => d.population);
const stats = html`<div class="q3-summary">
  <div class="q3-stat"><div class="q3-stat-label">Highest segments per resident</div><div class="q3-stat-value">${topState ? `${topState.state} · ${rateFormat(topState.rate)}` : "N/A"}</div></div>
  <div class="q3-stat"><div class="q3-stat-label">Georgia's state rank</div><div class="q3-stat-value">${gaRank ? `#${gaRank} of ${annual.length}` : "N/A"}</div></div>
  <div class="q3-stat"><div class="q3-stat-label">National ratio (50 states + D.C.)</div><div class="q3-stat-value">${Number.isFinite(usRatio) ? rateFormat(usRatio) : "N/A"}</div></div>
</div>`;
display(stats);
```

### Map: Passenger segments per resident

Click any state to select it; the bar chart and details section update together. Alaska and Hawaii are shown using the Albers USA projection's insets.

```js
const mapWidth = 920;
const mapHeight = 590;
const projection = d3.geoAlbersUsa().fitSize([mapWidth - 20, mapHeight - 30], {
  type: "FeatureCollection", features: stateFeatures
});
const path = d3.geoPath(projection);

const mapWrap = document.createElement("div");
mapWrap.style.position = "relative";
mapWrap.style.maxWidth = "920px";
const mapSvg = d3.create("svg")
  .attr("viewBox", `0 0 ${mapWidth} ${mapHeight}`)
  .style("max-width", "100%")
  .style("height", "auto");

const mapTip = document.createElement("div");
mapTip.className = "site-tip";
Object.assign(mapTip.style, {
  position: "absolute", pointerEvents: "none", display: "none",
  zIndex: "10", maxWidth: "230px"
});

function placeMapTip(event) {
  const rect = mapWrap.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const tipW = mapTip.offsetWidth || 180;
  const left = Math.max(0, Math.min(rect.width - tipW, x + 12));
  mapTip.style.left = `${left}px`;
  mapTip.style.top = `${Math.max(0, y - 18)}px`;
}

mapSvg.append("g")
  .selectAll("path")
  .data(stateFeatures)
  .join("path")
  .attr("d", path)
  .attr("fill", d => {
    const item = stateByCode.get(d.code);
    return item ? color(item.rate) : cssColor("--viz-grid");
  })
  .attr("stroke", d => d.code === selectedState ? cssColor("--viz-ink") : cssColor("--viz-surface"))
  .attr("stroke-width", d => d.code === selectedState ? 3 : 1)
  .attr("cursor", "pointer")
  .attr("tabindex", 0)
  .attr("role", "button")
  .attr("aria-label", d => `Select ${d.properties.name}`)
  .on("click", (event, d) => chooseState(d.code))
  .on("keydown", (event, d) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault(); chooseState(d.code);
    }
  })
  .on("pointerenter pointermove", (event, d) => {
    const item = stateByCode.get(d.code);
    mapTip.innerHTML = "";
    const lines = [d.properties.name,
      item ? `${rateFormat(item.rate)} segments / resident` : "No comparable data",
      item ? `Passengers: ${numberFormat(item.passengers)}` : "",
      item ? `Population: ${numberFormat(item.population)}` : ""
    ].filter(Boolean);
    for (const line of lines) {
      const div = document.createElement("div");
      div.textContent = line;
      mapTip.append(div);
    }
    mapTip.style.display = "block";
    placeMapTip(event);
  })
  .on("pointerleave", () => { mapTip.style.display = "none"; });

mapWrap.append(mapSvg.node(), mapTip);
display(mapWrap);
```

```js
const legend = document.createElement("div");
legend.style.maxWidth = "420px";
legend.style.margin = "8px 0 18px";
const legendLabel = document.createElement("div");
legendLabel.textContent = `Passenger segments per resident · ${year}`;
legendLabel.style.fontSize = "13px";
const gradient = document.createElement("div");
Object.assign(gradient.style, {
  height: "14px", borderRadius: "4px",
  background: `linear-gradient(to right, ${d3.range(11).map(i => color(maxRate*i/10)).join(",")})`
});
const scaleLabels = document.createElement("div");
Object.assign(scaleLabels.style, {display:"flex", justifyContent:"space-between",fontSize:"12px"});
const lo = document.createElement("span"); lo.textContent = "0";
const hi = document.createElement("span"); hi.textContent = rateFormat(maxRate);
scaleLabels.append(lo,hi);
legend.append(legendLabel,gradient,scaleLabels);
display(legend);
```

### Top 15 states: Ranked comparison

The bars rank states by departing passenger segments per resident in the selected year. Click a bar to select that state on the map. Georgia remains selectable even if it is outside the top 15.

```js
const topStates = [...annual].sort((a,b) => d3.descending(a.rate,b.rate)).slice(0,15);
const barW = 880, barH = 530;
const barMargin = {top:20,right:95,bottom:60,left:115};
const barX = d3.scaleLinear().domain([0,d3.max(topStates,d=>d.rate)||1])
  .nice().range([barMargin.left,barW-barMargin.right]);
const barY = d3.scaleBand().domain(topStates.map(d=>d.state))
  .range([barMargin.top,barH-barMargin.bottom]).padding(0.18);

const barSvg = d3.create("svg")
  .attr("viewBox",`0 0 ${barW} ${barH}`)
  .style("max-width","100%").style("height","auto");

barSvg.append("g").attr("transform",`translate(0,${barH-barMargin.bottom})`)
  .call(d3.axisBottom(barX).ticks(6));
barSvg.append("g").attr("transform",`translate(${barMargin.left},0)`)
  .call(d3.axisLeft(barY).tickFormat(d=>`${d} · ${stateNames.get(d)||d}`));
barSvg.append("text").attr("x",(barMargin.left+barW-barMargin.right)/2)
  .attr("y",barH-10).attr("text-anchor","middle")
  .attr("font-size",13).attr("fill","currentColor")
  .text("Departing passenger segments per resident");

barSvg.append("g").selectAll("rect")
  .data(topStates).join("rect")
  .attr("x",barMargin.left)
  .attr("y",d=>barY(d.state))
  .attr("width",d=>barX(d.rate)-barMargin.left)
  .attr("height",barY.bandwidth())
  .attr("fill",d=>d.state===selectedState?cssColor("--viz-s3"):color(d.rate))
  .attr("stroke",d=>d.state===selectedState?cssColor("--viz-ink"):"none")
  .attr("cursor","pointer")
  .on("click",(event,d)=>chooseState(d.state))
  .append("title")
  .text(d=>`${stateNames.get(d.state)||d} (${year})\n${rateFormat(d.rate)} segments per resident\nPassengers: ${numberFormat(d.passengers)}\nPopulation: ${numberFormat(d.population)}`);

barSvg.append("g").selectAll("text")
  .data(topStates).join("text")
  .attr("x",d=>barX(d.rate)+6)
  .attr("y",d=>barY(d.state)+barY.bandwidth()/2)
  .attr("dominant-baseline","middle")
  .attr("font-size",12).attr("fill","currentColor")
  .text(d=>rateFormat(d.rate));

display(barSvg.node());
```

### Selected state details

```js
const current = stateByCode.get(selectedState);
const summary = document.createElement("div");
summary.className = "card";
const heading = document.createElement("h3");
heading.textContent = `${stateNames.get(selectedState) || selectedState} (${selectedState}) · ${year}`;
summary.append(heading);
for (const line of current ? [
  `Departing passenger segments: ${numberFormat(current.passengers)}`,
  `Population: ${numberFormat(current.population)}`,
  `Segments per resident: ${rateFormat(current.rate)}`
] : ["No comparable data available for this state and year."]) {
  const p = document.createElement("p"); p.textContent = line; summary.append(p);
}
display(summary);
```

## Key findings

```js
const gaCompared = georgia && Number.isFinite(usRatio)
  ? (georgia.rate > usRatio ? "above" : georgia.rate < usRatio ? "below" : "equal to")
  : null;
const differencePct = georgia && usRatio > 0
  ? 100 * (georgia.rate / usRatio - 1)
  : null;
const topName = topState ? (stateNames.get(topState.state) || topState.state) : "Unknown";
const gaMessage = georgia
  ? `Georgia recorded **${rateFormat(georgia.rate)} departing passenger segments per resident** in ${year}, placing **#${gaRank} among ${annual.length} states and D.C.** It is ${gaCompared} the national ratio of ${rateFormat(usRatio)} (${differencePct >= 0 ? "+" : ""}${d3.format(".1f")(differencePct)}%).`
  : `Georgia has no comparable record for ${year}.`;
const findings = html`<div>
  <p><strong>Highest ratio.</strong> ${topName} (${topState?.state || ""}) ranks first in ${year}, with ${topState ? rateFormat(topState.rate) : "N/A"} departing passenger segments per resident.</p>
  <p>${gaMessage.replaceAll("**", "")}</p>
  <p><strong>How to interpret it.</strong> This ratio describes airport activity relative to resident population. It includes travelers who live elsewhere and passengers connecting through airports in the state; it is not a measure of how frequently residents fly.</p>
</div>`;
display(findings);
```

## How the data was prepared

BTS T-100 domestic scheduled passenger-service (Class F) departures were grouped by **origin state and year**. Departing passenger segments were summed across airports in each state and joined to same-year U.S. Census population figures. The calculation shown in both charts is:

`Passengers per resident = State departing passenger segments / State population`

The processed file is `q3_state_year.csv`. Records with missing passenger totals, missing population, or nonpositive population are not plotted. The map and ranked bars use the same selected-year data and preserve state values when a different state is highlighted.

<p class="page-credit">Views built by Joe Perinchery.</p>
