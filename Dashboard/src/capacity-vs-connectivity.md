---
title: Capacity vs. connectivity
toc: false
---

# Capacity vs. connectivity

<div class="rq" data-tier="ssr">
<span class="rq-ball" aria-hidden="true">6</span>
<span class="rq-label">Research question 6 of 7 <span class="rarity">SSR</span> Reliability</span>

Where do capacity and connectivity indicators suggest a potential mismatch between an airport's seats and its nonstop destinations?

</div>

<div class="page-summary">
<span class="page-summary-label">Summary</span>

Airports with more nonstop destinations usually have more seats. This page looks for airports that break that pattern: many seats on few routes, or few seats spread over many routes. These airports are worth a closer look. The chart alone does not show unmet demand or a missing route.


<p class="page-howto"><strong>How to use this page:</strong> pick a year and a state, then click any dot to see that airport's delay history in the second chart.</p>

</div>

<details class="defs">
<summary><span class="defs-title">Definitions</span><span class="defs-hint">Click to see what each term on this page means and where the data comes from</span></summary>
<div class="defs-body">

- **Available departing seats:** seats on scheduled passenger flights leaving the airport in the year (BTS T-100, Class F).
- **Active nonstop destinations:** the same measure as [Nonstop routes](./nonstop-routes). A route counts when it had at least 52 performed departures in the year, so both pages give the same number (for example, Atlanta has 158 in 2025). An airport whose routes all stayed under 52 departures has 0.
- **Average arrival delay:** minutes late for flights arriving at the airport, with early arrivals counted as negative. Same on-time data as [On-time performance](./on-time-performance) (BTS Reporting Carrier On-Time Performance, larger airlines only). A year is shown only when it has data for all 12 months. Before 2018 a different set of airlines reported (the threshold changed in 2018, which is why the on-time page starts in 2018), so 2015-2017 are shown for context and shaded.

</div>
</details>

```js
import {cssColor, seriesColors} from "./components/palette.js";
```

```js
import * as d3 from "npm:d3";

const raw = await FileAttachment("./data/q7_airport_year_exploratory.csv").csv({typed: true});
// The Q7 export may omit state. Q2's airport-year table supplies origin-state metadata.
const airportMeta = await FileAttachment("./data/q2_airport_year_F.csv").csv({typed: true});

// Column aliases accommodate slightly different exported notebook versions.
// If a required field is not found, the page reports the problem explicitly.
const fields = Object.keys(raw[0] ?? {});
const field = (...names) => names.find(n => fields.includes(n)) ??
  fields.find(k => names.some(n => k.toLowerCase() === n.toLowerCase()));

const f = {
  year: field("year"),
  airport: field("airport", "airport_code", "origin", "origin_airport"),
  airportId: field("airport_id", "origin_airport_id"),
  city: field("city", "airport_city", "origin_city"),
  state: field("state", "state_code", "origin_state"),
  seats: field("seats", "available_seats", "departing_seats"),
  passengers: field("passengers", "passenger_segments"),
  destinations: field("nonstop_destinations", "active_nonstop_destinations", "destinations"),
  delay: field("avg_arrival_delay_min", "avg_arr_delay_min", "avg_arr_delay", "mean_arrival_delay_min", "average_arrival_delay_min", "mean_signed_arrival_delay", "avg_arrival_delay_minutes", "avg_arr_delay_minutes"),
  connectivity: field("connectivity_index_2019", "destinations_index_2019", "connectivity_recovery_index_2019"),
  coverage: field("delay_coverage", "delay_coverage_pct", "on_time_coverage")
};

const required = ["year", "airport", "seats", "destinations"];
const missing = required.filter(k => !f[k]);
if (missing.length) {
  throw new Error(`Capacity CSV missing required columns: ${missing.join(", ")}. Available columns: ${fields.join(", ")}`);
}

const number = value => value == null || value === "" ? NaN : Number(value);
// Resolve state names/codes from Q2, matching by year and airport ID when possible.
// The state value is the state of the departure airport, not the destination.
const metaColumns = Object.keys(airportMeta[0] ?? {});
const metaField = (...names) => names.find(n => metaColumns.includes(n));
const mf = {
  year: metaField("year"),
  id: metaField("airport_id", "origin_airport_id"),
  airport: metaField("airport", "airport_code", "origin"),
  state: metaField("state", "state_code", "origin_state")
};
if (!mf.year || !mf.state || (!mf.id && !mf.airport)) {
  throw new Error(`Q2 airport-year CSV lacks year, state, or airport identifier. Found: ${metaColumns.join(", ")}`);
}
const stateById = new Map();
const stateByCode = new Map();
for (const d of airportMeta) {
  const st = String(d[mf.state] ?? "").trim().toUpperCase();
  const yr = Number(d[mf.year]);
  if (!st || !Number.isFinite(yr)) continue;
  if (mf.id && d[mf.id] != null && d[mf.id] !== "")
    stateById.set(`${yr}|${d[mf.id]}`, st);
  if (mf.airport && d[mf.airport])
    stateByCode.set(`${yr}|${String(d[mf.airport]).trim().toUpperCase()}`, st);
}
const rows = raw.map(d => ({
  year: number(d[f.year]),
  airport: String(d[f.airport] ?? "").trim().toUpperCase(),
  city: f.city ? String(d[f.city] ?? "").trim() : "",
  state: (f.state ? String(d[f.state] ?? "").trim().toUpperCase() : "") ||
    (f.airportId ? stateById.get(`${number(d[f.year])}|${d[f.airportId]}`) : undefined) ||
    stateByCode.get(`${number(d[f.year])}|${String(d[f.airport] ?? "").trim().toUpperCase()}`) || "",
  seats: number(d[f.seats]),
  passengers: f.passengers ? number(d[f.passengers]) : NaN,
  destinations: number(d[f.destinations]),
  delay: f.delay ? number(d[f.delay]) : NaN,
  connectivity: f.connectivity ? number(d[f.connectivity]) : NaN,
  coverage: f.coverage ? number(d[f.coverage]) : NaN,
  validArrivals: number(d.valid_arrival_flights)
})).filter(d => d.airport && Number.isFinite(d.year));

const years = [...new Set(rows.map(d => d.year))].sort((a,b) => a-b);
const states = [...new Set(rows.map(d => d.state).filter(Boolean))].sort();
const missingStateCount = rows.filter(d => !d.state).length;
const fmt = d3.format(",.0f");
const dec = d3.format(".1f");
const selectedAirport = Mutable(rows.some(d => d.airport === "ATL") ? "ATL" : (rows[0]?.airport ?? ""));
const chooseAirport = code => { selectedAirport.value = code; };
```

## Explore airport capacity and connectivity

```js
if (!states.length) {
  display(document.createTextNode(
    "No states could be matched. Check airport_id/airport, year, and state columns in the recovery and capacity CSV files."
  ));
} else if (missingStateCount) {
  display(document.createTextNode(
    `${missingStateCount} capacity rows have no matching state in the recovery data and will only appear under All states.`
  ));
}
```

```js
const year = view(Inputs.range(d3.extent(years), {
  label: "Year", value: years.includes(2025) ? 2025 : d3.max(years), step: 1
}));
const stateFilter = view(Inputs.select(["All states", ...states], {
  label: "State filter", value: "All states"
}));
```

```js
const scatterData = rows.filter(d =>
  d.year === year &&
  (stateFilter === "All states" || d.state === stateFilter) &&
  Number.isFinite(d.seats) && d.seats >= 0 &&
  Number.isFinite(d.destinations) && d.destinations >= 0
);
```

## 1. Airport capacity versus connectivity

Each dot is one airport. Both axes use a log scale, so small and large airports fit on one chart. The dashed line shows how many seats an airport with a given number of destinations usually has, fitted to every U.S. airport in the selected year. Dots far above the line (pink) have more seats than usual for their number of destinations; dots far below it (blue) have fewer. "Far" means more than 1.5 standard deviations from the line.

The state filter only changes which dots are shown. The line is always fitted to the whole country. Click a dot to see that airport's delay history in chart 2.

```js
const mismatchMode = view(Inputs.select(
  ["All airports", "Higher than reference", "Lower than reference", "Typical"],
  {label:"Capacity comparison"}
));
```

```js
const nationalModelRows = rows.filter(d => d.year === year && d.seats > 0 && d.destinations > 0 &&
  Number.isFinite(d.seats) && Number.isFinite(d.destinations));

// Fit log(seats) = intercept + slope * log(destinations) by ordinary least squares.
// The regression is an explicit exploratory model, not a causal explanation.
const pairs = nationalModelRows.map(d => ({x: Math.log(d.destinations), y: Math.log(d.seats)}));
const meanX = d3.mean(pairs, d=>d.x);
const meanY = d3.mean(pairs, d=>d.y);
const sxx = d3.sum(pairs, d=>(d.x-meanX)**2);
const sxy = d3.sum(pairs, d=>(d.x-meanX)*(d.y-meanY));
const fitIsValid = pairs.length >= 30 && sxx > 0;
const slope = fitIsValid ? sxy / sxx : NaN;
const intercept = fitIsValid ? meanY - slope*meanX : NaN;
const modelResiduals = fitIsValid ? pairs.map(p=>p.y-(intercept+slope*p.x)) : [];
const residualSD = fitIsValid && pairs.length > 2
  ? Math.sqrt(d3.sum(modelResiduals, r=>r*r)/(pairs.length-2)) : NaN;
const modelReady = fitIsValid && Number.isFinite(residualSD) && residualSD > 0;
const predictSeats = dest => modelReady && dest > 0 ? Math.exp(intercept+slope*Math.log(dest)) : NaN;
const classify = d => {
  const predicted = predictSeats(d.destinations);
  if (!Number.isFinite(predicted) || d.seats <= 0) return {...d, predicted:NaN, logResidual:NaN, z:NaN, className:"Unavailable"};
  const logResidual = Math.log(d.seats / predicted);
  const z = logResidual/residualSD;
  return {...d,predicted,logResidual,z,className:z>=1.5?"Higher than reference":z<=-1.5?"Lower than reference":"Typical"};
};
const classified = scatterData.map(classify);
const visiblePoints = classified.filter(d => mismatchMode === "All airports" || d.className === mismatchMode);
const classColor = {"Higher than reference":cssColor("--viz-s2"),"Lower than reference":cssColor("--viz-s1"),"Typical":cssColor("--viz-muted"),"Unavailable":cssColor("--viz-axis")};
```


```js
const W = 920, H = 560;
const m = {top:35,right:60,bottom:85,left:100};
// Log axes need positive values: airports with 0 active destinations or 0 seats are counted below the chart.
const plotted = visiblePoints.filter(d => d.destinations > 0 && d.seats > 0);
const x = d3.scaleLog()
  .domain([0.8, 1.25*(d3.max(nationalModelRows,d=>d.destinations)||10)])
  .range([m.left,W-m.right]);
const y = d3.scaleLog()
  .domain(d3.extent(nationalModelRows,d=>d.seats).map((v,i)=>v||(i?10:1))).nice()
  .range([H-m.bottom,m.top]);
const xTicks = [1,2,5,10,20,50,100,200,500].filter(v => v <= x.domain()[1]);
const yTicks = d3.range(0,10).map(k => 10**k).filter(v => v >= y.domain()[0] && v <= y.domain()[1]);
const wrap = document.createElement("div");
Object.assign(wrap.style,{position:"relative",maxWidth:"1000px"});
const svg = d3.create("svg").attr("viewBox",`0 0 ${W} ${H}`)
  .style("max-width","100%").style("height","auto");

svg.append("g").attr("transform",`translate(0,${H-m.bottom})`)
  .call(d3.axisBottom(x).tickValues(xTicks).tickFormat(d3.format("d")));
svg.append("g").attr("transform",`translate(${m.left},0)`)
  .call(d3.axisLeft(y).tickValues(yTicks).tickFormat(d3.format("~s")));
svg.append("text").attr("x",(m.left+W-m.right)/2).attr("y",H-20)
  .attr("text-anchor","middle").attr("font-size",14)
  .attr("fill","currentColor").text("Active nonstop destinations (log scale)");
svg.append("text").attr("transform",`translate(25 ${(m.top+H-m.bottom)/2}) rotate(-90)`)
  .attr("text-anchor","middle").attr("font-size",14)
  .attr("fill","currentColor").text("Available departing seats (log scale)");

// The log-log fit is a straight line on log axes.
if(modelReady){
  const minDest = d3.min(nationalModelRows,d=>d.destinations);
  const maxDest = d3.max(nationalModelRows,d=>d.destinations);
  const curve = d3.range(101).map(i=>{
    const dest = minDest+(maxDest-minDest)*i/100;
    return {dest,seats:predictSeats(dest)};
  }).filter(d=>Number.isFinite(d.seats));
  svg.append("path").datum(curve)
    .attr("d",d3.line().x(d=>x(d.dest)).y(d=>y(d.seats)))
    .attr("fill","none").attr("stroke","currentColor")
    .attr("stroke-width",2).attr("stroke-dasharray","7 5")
    .attr("opacity",0.8);
  svg.append("text").attr("x",W-m.right-2).attr("y",m.top-12)
    .attr("text-anchor","end").attr("font-size",12)
    .attr("fill","currentColor").text("Dashed line: usual seats for that many destinations");
}

const tooltip = document.createElement("div");
Object.assign(tooltip.style,{
  position:"absolute",display:"none",pointerEvents:"none",zIndex:"5",
  maxWidth:"285px",padding:"12px",borderRadius:"8px",
  });
tooltip.className = "site-tip";
function showTip(event,d){
  tooltip.replaceChildren();
  const lines=[
    `${d.airport}${d.city?` · ${d.city}`:""} · ${d.year}`,
    `Active destinations: ${fmt(d.destinations)}`,
    `Available seats: ${fmt(d.seats)}`,
    `Seats the line predicts: ${Number.isFinite(d.predicted)?fmt(d.predicted):"Unavailable"}`,
    `Actual / predicted: ${Number.isFinite(d.predicted)?dec(d.seats/d.predicted)+"×":"Unavailable"}`,
    `Compared with the line: ${d.className}`,
    Number.isFinite(d.passengers)?`Passengers: ${fmt(d.passengers)}`:null,
    Number.isFinite(d.delay)?`Average arrival delay: ${dec(d.delay)} min`:"Average arrival delay: no full-year data",
    Number.isFinite(d.coverage)?`Delay coverage (as exported): ${dec(d.coverage)}`:null
  ].filter(Boolean);
  for(const [i,line] of lines.entries()){
    const item=document.createElement("div");item.textContent=line;
    if(i===0)item.style.fontWeight="bold";
    tooltip.append(item);
  }
  tooltip.style.display="block";
  const bounds=wrap.getBoundingClientRect();
  tooltip.style.left=`${Math.max(0,Math.min(event.clientX-bounds.left+14,bounds.width-290))}px`;
  tooltip.style.top=`${Math.max(0,event.clientY-bounds.top+12)}px`;
}

svg.append("g").selectAll("circle")
  .data([...plotted].sort((a,b)=>Number(a.airport===selectedAirport)-Number(b.airport===selectedAirport)))
  .join("circle")
  .attr("cx",d=>x(d.destinations)).attr("cy",d=>y(d.seats))
  .attr("r",d=>d.airport===selectedAirport?8:5)
  .attr("fill",d=>classColor[d.className])
  .attr("stroke",d=>d.airport===selectedAirport?"currentColor":cssColor("--viz-surface"))
  .attr("stroke-width",d=>d.airport===selectedAirport?2.5:0.8)
  .attr("fill-opacity",0.82)
  .style("cursor","pointer")
  .on("pointerenter pointermove",showTip)
  .on("pointerleave",()=>{tooltip.style.display="none";})
  .on("click",(event,d)=>chooseAirport(d.airport));

const active=plotted.find(d=>d.airport===selectedAirport);
if(active){
  svg.append("text").attr("x",x(active.destinations)+10)
    .attr("y",y(active.seats)-10)
    .attr("font-weight","bold").attr("font-size",13)
    .attr("fill","currentColor").text(active.airport);
}
wrap.append(svg.node(),tooltip);
display(wrap);

const legend=document.createElement("p");
legend.style.fontSize="13px";
legend.textContent=modelReady
  ? `Line fitted to ${nationalModelRows.length} airports in ${year}. Showing ${plotted.length} airports. Pink: more seats than the line predicts; blue: fewer; gray: close to the line.${visiblePoints.length > plotted.length ? ` ${visiblePoints.length - plotted.length} airports with no active route or no seats are not drawn (a log scale has no zero).` : ""}`
  : `The line cannot be fitted for ${year} (it needs at least 30 airports with seats and active routes). Showing ${plotted.length} airports without colors.`;
display(legend);
```


## 2. Arrival-delay history for the selected airport

The line shows how late flights arriving at the selected airport were on average each year. Below zero means flights arrived early on average. The dashed gold line is the airport's 2019 level, the last year before the pandemic. A gap means the year has no full-year data; it does not mean zero delay. The shaded years, 2015-2017, come from a different set of reporting airlines, so compare 2019 and later years with each other, not with them.

```js
const airportChoices = [...new Set(rows.map(d=>d.airport))].sort();
const airportPicker = Inputs.select(airportChoices, {
  label: "Choose airport for delay history", value: selectedAirport
});
airportPicker.addEventListener("input", () => chooseAirport(airportPicker.value));
display(airportPicker);
```

```js
const history=rows.filter(d=>d.airport===selectedAirport).sort((a,b)=>a.year-b.year);
const validHistory=history.filter(d=>Number.isFinite(d.delay));
const historyByYear=new Map(history.map(d=>[d.year,d]));
const baseline2019=historyByYear.get(2019)?.delay;
const historyInfo=document.createElement("p");
historyInfo.textContent=!f.delay
 ? `No recognized arrival-delay column. CSV columns: ${fields.join(", ")}`
 : !validHistory.length
 ? `Arrival-delay history unavailable for ${selectedAirport}.`
 : `${selectedAirport}: ${validHistory.length} of ${history.length} years have full-year delay data.`;
display(historyInfo);

if(validHistory.length){
  const w=920,h=380,mm={top:30,right:45,bottom:65,left:90};
  const hx=d3.scaleLinear().domain(d3.extent(years)).range([mm.left,w-mm.right]);
  const delayValues=validHistory.map(d=>d.delay);
  if(Number.isFinite(baseline2019))delayValues.push(baseline2019);
  const [lo,hi]=d3.extent([...delayValues,0]);
  const pad=Math.max(1,(hi-lo)*0.12);
  const hy=d3.scaleLinear().domain([lo-pad,hi+pad]).nice()
    .range([h-mm.bottom,mm.top]);
  const wrapHistory=document.createElement("div");
  Object.assign(wrapHistory.style,{position:"relative",maxWidth:"1000px"});
  const chart=d3.create("svg").attr("viewBox",`0 0 ${w} ${h}`)
    .style("max-width","100%").style("height","auto");
  // Before 2018 a different set of airlines reported on-time data (see On-time performance for the threshold change),
  // so those years are shaded and should not be compared directly with 2018 onward.
  if(years[0] < 2018){
    const x0=hx(years[0]), x1=(hx(2017)+hx(2018))/2;
    chart.append("rect").attr("x",x0).attr("y",mm.top).attr("width",x1-x0).attr("height",h-mm.bottom-mm.top)
      .attr("fill","currentColor").attr("fill-opacity",0.06);
    chart.append("text").attr("x",x0+6).attr("y",mm.top+14).attr("font-size",12)
      .attr("fill","currentColor").attr("fill-opacity",0.7).text("Before 2018: different reporting airlines");
  }
  chart.append("line").attr("x1",mm.left).attr("x2",w-mm.right)
    .attr("y1",hy(0)).attr("y2",hy(0))
    .attr("stroke",cssColor("--viz-axis")).attr("stroke-dasharray","4 4");
  if(Number.isFinite(baseline2019)){
    chart.append("line").attr("x1",mm.left).attr("x2",w-mm.right)
      .attr("y1",hy(baseline2019)).attr("y2",hy(baseline2019))
      .attr("stroke",cssColor("--viz-s3")).attr("stroke-width",2).attr("stroke-dasharray","7 4");
    chart.append("text").attr("x",w-mm.right).attr("y",hy(baseline2019)-7)
      .attr("text-anchor","end").attr("font-size",12)
      .attr("fill","currentColor").text(`2019 reference: ${dec(baseline2019)} min`);
  }
  chart.append("g").attr("transform",`translate(0,${h-mm.bottom})`)
    .call(d3.axisBottom(hx).tickValues(years).tickFormat(d3.format("d")));
  chart.append("g").attr("transform",`translate(${mm.left},0)`)
    .call(d3.axisLeft(hy).ticks(7));
  chart.append("text").attr("x",(mm.left+w-mm.right)/2).attr("y",h-15)
    .attr("text-anchor","middle").attr("fill","currentColor").text("Year");
  chart.append("text").attr("transform",`translate(20 ${(mm.top+h-mm.bottom)/2}) rotate(-90)`)
    .attr("text-anchor","middle").attr("fill","currentColor")
    .text("Average arrival delay (minutes)");
  const completeSeries=years.map(yr=>historyByYear.get(yr) ?? {year:yr,delay:NaN});
  const l=d3.line().defined(d=>Number.isFinite(d.delay))
    .x(d=>hx(d.year)).y(d=>hy(d.delay));
  chart.append("path").datum(completeSeries).attr("d",l)
    .attr("fill","none").attr("stroke",cssColor("--viz-s1")).attr("stroke-width",2.6);
  const tip=document.createElement("div");
  Object.assign(tip.style,{position:"absolute",display:"none",pointerEvents:"none",zIndex:"5",});
  tip.className = "site-tip";
  chart.append("g").selectAll("circle").data(validHistory).join("circle")
    .attr("cx",d=>hx(d.year)).attr("cy",d=>hy(d.delay)).attr("r",5)
    .attr("fill",cssColor("--viz-s1")).attr("stroke",cssColor("--viz-surface"))
    .on("pointerenter pointermove",(event,d)=>{
      tip.textContent=`${d.airport} · ${d.year}: ${dec(d.delay)} min average arrival delay (${fmt(d.validArrivals)} arrivals)`;
      tip.style.display="block";
      const rect=wrapHistory.getBoundingClientRect();
      tip.style.left=`${Math.max(0,Math.min(event.clientX-rect.left+12,rect.width-250))}px`;
      tip.style.top=`${Math.max(0,event.clientY-rect.top+12)}px`;
    })
    .on("pointerleave",()=>{tip.style.display="none";});
  wrapHistory.append(chart.node(),tip);
  display(wrapHistory);
}else{
  display(document.createTextNode("No valid annual delay values to plot. Missing data are not interpreted as zero."));
}
```



## Key findings

- **The big hubs fit the pattern.** In 2025, all 72 large and medium hubs sit close to the line: they have about as many seats as their number of destinations predicts.
- **Some airports have many seats relative to their number of active destinations.** Hilo had about 933,000 departing seats and two active destinations. Corpus Christi, Fayetteville (NC), and Jacksonville/Camp Lejeune (NC) also had few active destinations relative to their seat capacity.
- **Airports flagged for fewer seats than expected are mostly in Alaska** (47 of 54). Bethel, for example, reached 39 active destinations with about 362,000 departing seats.
- **Delays grew almost everywhere.** At 67 of the 72 hubs, flights arrived later on average in 2025 than in 2019 (median 8.0 minutes late vs. 4.2). In 2020, with few flights, they arrived early on average. This matches [On-time performance](./on-time-performance).

### Why it matters

Seat capacity tells us how many seats an airport offers, while active destinations tell us how widely those flights reach. Airports with 80% to 125% as many seats as Hilo had a median of 14 active destinations, compared with two at Hilo. The [poster’s route comparison](./poster) also shows that about 95% of Hilo’s departing passenger segments went to Honolulu in 2025. That concentration makes service on the Honolulu route worth examining closely.

An airport with few routes may be well served by a frequent connection to a larger hub. To assess where additional nonstop service could help, compare route frequencies, aircraft sizes, and demand for the individual destinations. The delay chart provides a separate check on how reliably service operated at the selected airport.

## How the data was prepared

- **Seats:** available departing seats on scheduled passenger flights (BTS T-100, Class F), from the processing notebook.
- **Destinations:** the nonstop-routes count (routes with at least 52 performed departures in the year), taken from the notebook's Q4 cell.
- **Delays:** the on-time data from the on-time performance page, grouped by the airport where flights arrived. A year needs data in all 12 months; years without it are gaps, not zero. The findings compare 2019 with 2025, both after the 2018 reporting change.
- **Years:** the capacity chart covers 2015-2025, because seats and routes come from T-100, which the 2018 change does not affect. The delay chart also shows 2015-2017 for context, shaded.
- **The line:** a straight-line fit of log(seats) on log(destinations) over every airport with seats and at least one active destination in the selected year. An airport is marked when it is more than 1.5 standard deviations above or below the line.
- The capacity and connectivity cell in the processing notebook produces `src/data/q7_airport_year_exploratory.csv`. The script `pipeline/refresh_notebook_tables.py` re-runs that cell. State names come from `src/data/q2_airport_year_F.csv`. All chart code is in this page's JavaScript blocks.

<p class="page-credit">Views built by Joe Perinchery, with the route definition aligned to Nonstop routes by Ronak Pradhan.</p>
