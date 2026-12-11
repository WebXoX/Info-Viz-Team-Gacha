// Charts for the printed poster (poster.md). Each chart draws into the box it is given, in sheet pixels
// (the sheet is 36 x 24 in at 96 px per inch), so the type prints at a known size: 20 px is 15 pt.
import * as d3 from "npm:d3";
import {TIERS} from "./q5-charts.js";

export const C = {
  ink: "#172b40", muted: "#526174", faint: "#8796a8", axis: "#94a6b9", grid: "#dce4ec", land: "#e4e9f0",
  // Act colors, checked with the dataviz palette validator (all pairs pass protan, deutan and tritan separation).
  // Text in teal uses the darker --teal in poster.md, since this mark teal is below 4.5:1 for small text.
  blue: "#24589e", teal: "#008a7a", red: "#c8452c", wash: "#f9e7e3", surface: "#ffffff"
};
const TICK = 20;
const LABEL = 22;
const int = d3.format(",d");

function frame(width, height, label) {
  return d3.create("svg")
    .attr("viewBox", `0 0 ${width} ${height}`).attr("width", width).attr("height", height)
    .attr("role", "img").attr("aria-label", label)
    .attr("font-family", "system-ui, sans-serif").attr("fill", C.ink);
}

function styleAxis(g, {domain = true} = {}) {
  g.attr("font-family", null); // d3.axis sets "sans-serif" (Arial in print); inherit the poster's font instead
  g.selectAll("text").attr("font-size", TICK).attr("fill", C.muted);
  g.selectAll("line").attr("stroke", C.axis);
  g.select(".domain").attr("stroke", C.axis).attr("display", domain ? null : "none");
}

function grid(svg, y, ticks, x0, x1) {
  svg.append("g").selectAll("line").data(ticks).join("line")
    .attr("x1", x0).attr("x2", x1).attr("y1", y).attr("y2", y).attr("stroke", C.grid);
}

/** Spread labels vertically so none overlap; keeps each as close to its target as it can. */
function dodge(items, gap, min = -Infinity, max = Infinity) {
  const sorted = [...items].sort((a, b) => a.y - b.y);
  for (let i = 1; i < sorted.length; i++) sorted[i].y = Math.max(sorted[i].y, sorted[i - 1].y + gap);
  const overflow = sorted.at(-1).y - max;
  if (overflow > 0) for (const s of sorted) s.y -= overflow;
  for (let i = sorted.length - 2; i >= 0; i--) sorted[i].y = Math.min(sorted[i].y, sorted[i + 1].y - gap);
  if (sorted[0].y < min) for (const s of sorted) s.y += min - sorted[0].y;
  return items;
}

// ---------------------------------------------------------------------------------------------- Busier

export const recoverySeries = [
  {label: "Passengers", field: "passengers_index_2019", color: C.blue, width: 4.5},
  {label: "Seats", field: "seats_index_2019", color: C.teal, dash: "10 6", width: 3.5},
  {label: "Flights", field: "departures_performed_index_2019", color: C.muted, dash: "2 6", width: 3.5}
];

export function recoveryChart(rows, {width, height}) {
  const svg = frame(width, height, "Passenger segments, seats and performed departures indexed to 2019, 2015 to 2025");
  const m = {top: 16, right: 150, bottom: 36, left: 56};
  const x = d3.scaleLinear(d3.extent(rows, d => d.year), [m.left, width - m.right]);
  const y = d3.scaleLinear([30, 115], [height - m.bottom, m.top]);
  const ticks = [40, 60, 80, 100];
  grid(svg, y, ticks, m.left, width - m.right);
  svg.append("g").attr("transform", `translate(0,${height - m.bottom})`)
    .call(d3.axisBottom(x).tickValues([2015, 2019, 2025]).tickFormat(d3.format("d")).tickSizeOuter(0))
    .call(styleAxis);
  svg.append("g").attr("transform", `translate(${m.left},0)`)
    .call(d3.axisLeft(y).tickValues(ticks).tickSize(0).tickPadding(10)).call(g => styleAxis(g, {domain: false}));
  svg.append("line").attr("x1", m.left).attr("x2", width - m.right).attr("y1", y(100)).attr("y2", y(100))
    .attr("stroke", C.ink).attr("stroke-width", 1.5);
  svg.append("text").attr("x", m.left + 8).attr("y", y(100) - 10).attr("font-size", TICK).attr("font-weight", 650)
    .attr("fill", C.muted).text("2019 = 100");
  for (const s of recoverySeries) {
    svg.append("path").datum(rows).attr("fill", "none").attr("stroke", s.color).attr("stroke-width", s.width)
      .attr("stroke-dasharray", s.dash ?? null).attr("stroke-linejoin", "round")
      .attr("d", d3.line().x(d => x(d.year)).y(d => y(d[s.field])));
  }
  const last = rows.at(-1);
  const labels = dodge(recoverySeries.map(s => ({s, y: y(last[s.field])})), 26, m.top + 10, height - m.bottom);
  for (const {s, y: ly} of labels) {
    svg.append("circle").attr("cx", x(last.year)).attr("cy", y(last[s.field])).attr("r", 5).attr("fill", s.color);
    svg.append("text").attr("x", x(last.year) + 12).attr("y", ly).attr("dy", ".35em").attr("font-size", LABEL)
      .attr("font-weight", 650).text(`${s.label} ${d3.format(".0f")(last[s.field])}`);
  }
  const low = rows.find(d => d.year === 2020);
  svg.append("text").attr("x", x(2020) + 12).attr("y", y(low.passengers_index_2019) + 4).attr("font-size", TICK)
    .attr("fill", C.muted).text(`2020 low: ${d3.format(".0f")(low.passengers_index_2019)}`);
  return svg.node();
}

/** Compare state ranks by volume and per resident for one year. */
export function statesBeforeAfter(states, {
  width, height, year = d3.max(states, d => d.year), top = 7, falls = 3, rises = 3,
  palette = C, headings = ["Before: total passengers", "After: per resident"]
}) {
  const rows = states.filter(d => d.year === year && Number.isFinite(d.departing_segments_per_resident));
  const rankBy = (key) => new Map(d3.sort(rows, d => -d[key]).map((d, i) => [d.state, i + 1]));
  const volumeRank = rankBy("passengers");
  const residentRank = rankBy("departing_segments_per_resident");

  const shown = rows.filter(d => volumeRank.get(d.state) <= top || residentRank.get(d.state) <= top);
  const change = d => volumeRank.get(d.state) - residentRank.get(d.state);
  const fallers = new Set(d3.sort(shown, change).slice(0, falls).map(d => d.state));
  const risers = new Set(d3.sort(shown, d => -change(d)).slice(0, rises).map(d => d.state));
  const color = d => fallers.has(d.state) ? palette.red : risers.has(d.state) ? palette.teal : palette.faint;

  // Each column lists its leaders, followed by the other column’s leaders that rank outside the cutoff.
  const order = (rank) => d3.sort(shown, d => rank.get(d.state));
  const left = order(volumeRank);
  const right = order(residentRank);
  const headerH = 64;
  const rowH = (height - headerH - 30) / (shown.length + 0.8);
  const rowY = (i) => headerH + (i + 0.5 + (i >= top ? 0.8 : 0)) * rowH;
  const colW = Math.min(400, width * 0.39);
  const barMax = colW - 290;
  const xL = 0;
  const xR = width - colW;
  const svg = frame(width, height,
    `Top states by total departing passengers and by departing passengers per resident in ${year}, with lines connecting each state's two ranks`)
    .attr("fill", palette.ink);

  const header = (x, title, sub) => {
    const t = svg.append("text").attr("x", x).attr("y", 24);
    t.append("tspan").attr("font-size", LABEL + 2).attr("font-weight", 800).text(title);
    t.append("tspan").attr("x", x).attr("dy", 26).attr("font-size", TICK).attr("fill", palette.muted).text(sub);
  };
  header(xL, headings[0], `Departing segments, ${year}`);
  header(xR, headings[1], "Departing segments ÷ population");
  // The gap between a column's top rows and the states from outside them.
  const gapY = rowY(top - 1) + rowH * 0.5;
  for (const x0 of [xL, xR]) {
    svg.append("line").attr("x1", x0).attr("x2", x0 + colW).attr("y1", gapY).attr("y2", gapY)
      .attr("stroke", palette.axis).attr("stroke-dasharray", "4 4");
    svg.append("text").attr("x", x0 + 42).attr("y", gapY + rowH * 0.4).attr("dy", ".35em")
      .attr("font-size", 16).attr("font-style", "italic").attr("fill", palette.muted).text(`Outside the top ${top}`);
  }

  const column = (list, x0, key, rank, format, showShift) => {
    const scale = d3.scaleLinear([0, d3.max(list, d => d[key])], [0, barMax]);
    list.forEach((d, i) => {
      const y = rowY(i);
      const highlighted = color(d) !== palette.faint;
      const g = svg.append("g").attr("font-size", TICK);
      g.append("text").attr("x", x0 + 34).attr("y", y).attr("dy", ".35em").attr("text-anchor", "end")
        .attr("fill", palette.muted).attr("font-variant-numeric", "tabular-nums").text(`#${rank.get(d.state)}`);
      g.append("text").attr("x", x0 + 42).attr("y", y).attr("dy", ".35em")
        .attr("font-weight", highlighted ? 800 : 450).attr("fill", highlighted ? palette.ink : palette.muted).text(d.state_name);
      const bx = x0 + 186;
      g.append("rect").attr("x", bx).attr("y", y - rowH * 0.3).attr("height", rowH * 0.6).attr("rx", 2)
        .attr("width", Math.max(2, scale(d[key]))).attr("fill", highlighted ? color(d) : palette.grid);
      const value = g.append("text").attr("x", bx + scale(d[key]) + 6).attr("y", y).attr("dy", ".35em")
        .attr("font-variant-numeric", "tabular-nums").attr("fill", palette.ink).text(format(d[key]));
      if (showShift && highlighted) {
        const shift = change(d);
        value.append("tspan").attr("dx", 10).attr("font-weight", 800).attr("fill", color(d))
          .text(`${shift > 0 ? "▲" : "▼"}${Math.abs(shift)}`);
      }
    });
  };
  column(left, xL, "passengers", volumeRank, v => `${d3.format(".1f")(v / 1e6)}M`);
  column(right, xR, "departing_segments_per_resident", residentRank, d3.format(".2f"), true);

  // Connectors: from the end of the left column to the start of the right one.
  const startX = xL + colW + 12;
  const endX = xR - 12;
  const links = svg.append("g").attr("fill", "none");
  for (const d of d3.sort(shown, d => color(d) === palette.faint ? 0 : 1)) {
    const y1 = rowY(left.indexOf(d));
    const y2 = rowY(right.indexOf(d));
    const highlighted = color(d) !== palette.faint;
    links.append("path").attr("stroke", color(d)).attr("stroke-width", highlighted ? 4 : 1.8)
      .attr("opacity", highlighted ? 1 : 0.7)
      .attr("d", `M${startX},${y1}C${(startX + endX) / 2},${y1} ${(startX + endX) / 2},${y2} ${endX},${y2}`);
  }
  return svg.node();
}

// ----------------------------------------------------------------------------------------------- Wider

/** Active nonstop routes, drawn narrow so the climb reads; the axis still starts at zero. */
export function routesChart(rows, {width, height}) {
  const svg = frame(width, height, "Active nonstop routes in the United States, 2015 to 2025");
  const m = {top: 54, right: 20, bottom: 36, left: 56};
  const x = d3.scaleLinear(d3.extent(rows, d => d.year), [m.left, width - m.right]);
  const y = d3.scaleLinear([0, 8000], [height - m.bottom, m.top]);
  const ticks = [0, 2000, 4000, 6000, 8000];
  grid(svg, y, ticks, m.left, width - m.right);
  svg.append("g").attr("transform", `translate(0,${height - m.bottom})`)
    .call(d3.axisBottom(x).tickValues([2015, 2020, 2025]).tickFormat(d3.format("d")).tickSizeOuter(0)).call(styleAxis);
  svg.append("g").attr("transform", `translate(${m.left},0)`)
    .call(d3.axisLeft(y).tickValues(ticks).tickFormat(d3.format("~s")).tickSize(0).tickPadding(10))
    .call(g => styleAxis(g, {domain: false}));
  svg.append("path").datum(rows).attr("fill", C.teal).attr("opacity", 0.12)
    .attr("d", d3.area().x(d => x(d.year)).y0(y(0)).y1(d => y(d.active_nonstop_routes)));
  svg.append("path").datum(rows).attr("fill", "none").attr("stroke", C.teal).attr("stroke-width", 4.5)
    .attr("d", d3.line().x(d => x(d.year)).y(d => y(d.active_nonstop_routes)));
  const first = rows[0];
  const last = rows.at(-1);
  for (const [d, anchor, dx, dy] of [[first, "start", 2, 34], [last, "end", 4, -16]]) {
    svg.append("circle").attr("cx", x(d.year)).attr("cy", y(d.active_nonstop_routes)).attr("r", 6.5).attr("fill", C.teal);
    svg.append("text").attr("x", x(d.year) + dx).attr("y", y(d.active_nonstop_routes) + dy).attr("text-anchor", anchor)
      .attr("font-size", LABEL + 2).attr("font-weight", 800).text(int(d.active_nonstop_routes));
  }
  return svg.node();
}

const HUB_SERIES = [
  {name: TIERS[0], label: "Large hubs", color: C.red, width: 4.5}, // lost share: red, as falls are in the population chart
  {name: TIERS[1], label: "Medium hubs", color: C.faint, width: 3.5, dash: "9 6"},
  {name: TIERS[2], label: "Small airports", color: C.teal, width: 4.5}
];

export function hubShareChart(rows, {width, height}) {
  const svg = frame(width, height, "Change in share of all U.S. passengers since 2015, in percentage points, for airport groups fixed at their 2015 membership");
  const m = {top: 14, right: 250, bottom: 36, left: 56};
  const data = rows.filter(d => TIERS.includes(d.series));
  const x = d3.scaleLinear(d3.extent(data, d => d.year), [m.left, width - m.right]);
  const y = d3.scaleLinear([-4, 3], [height - m.bottom, m.top]);
  const ticks = [-4, -3, -2, -1, 0, 1, 2, 3];
  // Shade the "lost share" half, as the on-time chart shades its "fell" half.
  svg.append("rect").attr("x", m.left).attr("y", y(0)).attr("width", width - m.left - m.right)
    .attr("height", y(-4) - y(0)).attr("fill", C.wash);
  grid(svg, y, ticks, m.left, width - m.right);
  svg.append("text").attr("x", m.left + 8).attr("y", y(-4) - 8).attr("font-size", TICK).attr("font-weight", 700)
    .attr("fill", C.red).text("↓ Lost share");
  svg.append("g").attr("transform", `translate(0,${height - m.bottom})`)
    .call(d3.axisBottom(x).tickValues([2015, 2020, 2025]).tickFormat(d3.format("d")).tickSizeOuter(0)).call(styleAxis);
  svg.append("g").attr("transform", `translate(${m.left},0)`)
    .call(d3.axisLeft(y).tickValues(ticks).tickFormat(v => (v === 0 ? "0" : d3.format("+d")(v))).tickSize(0).tickPadding(10))
    .call(g => styleAxis(g, {domain: false}));
  svg.append("line").attr("x1", m.left).attr("x2", width - m.right).attr("y1", y(0)).attr("y2", y(0))
    .attr("stroke", C.ink).attr("stroke-width", 1.5);
  const last = d3.max(data, d => d.year);
  const ends = [];
  for (const s of HUB_SERIES) {
    const line = data.filter(d => d.series === s.name);
    svg.append("path").datum(line).attr("fill", "none").attr("stroke", s.color).attr("stroke-width", s.width)
      .attr("stroke-dasharray", s.dash ?? null)
      .attr("d", d3.line().x(d => x(d.year)).y(d => y(d.share_change_from_2015_pp)));
    const end = line.find(d => d.year === last);
    svg.append("circle").attr("cx", x(last)).attr("cy", y(end.share_change_from_2015_pp)).attr("r", 5).attr("fill", s.color);
    ends.push({s, end, y: y(end.share_change_from_2015_pp)});
  }
  for (const {s, end, y: ly} of dodge(ends, 28, m.top + 10, height - m.bottom - 10)) {
    const t = svg.append("text").attr("x", x(last) + 12).attr("y", ly).attr("dy", ".35em").attr("font-size", LABEL);
    t.append("tspan").attr("font-weight", 750).text(s.label);
    t.append("tspan").attr("dx", 8).attr("font-weight", 800).attr("fill", s.dash ? C.muted : s.color) // light gray is too faint for text
      .text(d3.format("+.1f")(end.share_change_from_2015_pp));
  }
  return svg.node();
}

/** Nashville's active nonstop destinations: kept since 2015, new since 2015, and dropped. */
export function nashvilleMap(routes, states, {width, height, palette = {}, routeStatus = "all", showLegend = true, bindDestinations}) {
  const {
    ink = C.ink, surface = C.surface, land = C.land, boundary = surface,
    kept = "#bcc6d2", gained = C.teal, lost = C.red
  } = palette;
  const svg = frame(width, height, "Map of Nashville's active nonstop destinations in 2015 and 2025")
    .attr("fill", ink);
  const legendH = 40;
  // Lower 48 only: Nashville's one route outside it (San Juan) is named under the map instead.
  const projection = d3.geoAlbers().fitExtent([[6, showLegend ? legendH + 6 : 22], [width - 6, height - 6]], states);
  const offMap = new Set(["AK", "HI", "PR", "VI", "GU", "AS", "MP"]);
  const path = d3.geoPath(projection);
  svg.append("g").selectAll("path").data(states.features).join("path")
    .attr("d", path).attr("fill", land).attr("stroke", boundary).attr("stroke-width", 1.5);

  const origin = routes.find(d => d.status === "origin");
  const [ox, oy] = projection([origin.lon, origin.lat]);
  const placed = routes.filter(d => d.status !== "origin").map(d => ({...d, p: offMap.has(d.state) ? null : projection([d.lon, d.lat])}));
  const style = {
    kept: {color: kept, width: 1.6, opacity: 1, label: "Kept"},
    new: {color: gained, width: 3.2, opacity: 0.95, label: "New"},
    dropped: {color: lost, width: 2.5, opacity: 0.9, dash: "6 5", label: "Dropped"}
  };
  const arc = ([x, y]) => {
    const mx = (ox + x) / 2;
    const my = (oy + y) / 2;
    const bend = 0.18;
    return `M${ox},${oy}Q${mx - (y - oy) * bend},${my + (x - ox) * bend} ${x},${y}`;
  };
  const visible = placed.filter(d => routeStatus === "all" || d.status === routeStatus);
  const drawable = visible.filter(d => d.p);
  for (const status of ["kept", "dropped", "new"]) {
    const s = style[status];
    const group = svg.append("g").attr("fill", "none");
    for (const d of drawable.filter(d => d.status === status)) {
      group.append("path").attr("d", arc(d.p)).attr("stroke", s.color).attr("stroke-width", s.width)
        .attr("opacity", s.opacity).attr("stroke-dasharray", s.dash ?? null);
      group.append("circle").attr("cx", d.p[0]).attr("cy", d.p[1]).attr("r", 4.5).attr("fill", s.color);
    }
  }
  // Name the farthest new destinations, so the reach is concrete.
  const far = d3.sort(drawable.filter(d => d.status === "new"), d => -Math.hypot(d.p[0] - ox, d.p[1] - oy));
  const named = [];
  for (const d of far) {
    if (named.length === 5) break;
    if (Math.hypot(d.p[0] - ox, d.p[1] - oy) < 0.3 * width) continue; // keep clear of the Nashville label
    if (named.every(n => Math.hypot(n.p[0] - d.p[0], n.p[1] - d.p[1]) > 90)) named.push(d);
  }
  for (const d of named) {
    // Above the dot, kept inside the map; the arcs fan out below and beside each destination.
    const text = `${d.city.split(",")[0].split("/")[0]}, ${d.state}`;
    const half = text.length * TICK * 0.28;
    svg.append("text").attr("x", Math.max(half + 4, Math.min(width - half - 4, d.p[0]))).attr("y", d.p[1] - 14)
      .attr("text-anchor", "middle").attr("font-size", TICK).attr("font-weight", 650)
      .attr("stroke", surface).attr("stroke-width", 5).attr("paint-order", "stroke")
      .text(text);
  }
  // Destinations outside the lower 48 (San Juan): a route that runs off the map's bottom-right edge, with an arrow.
  const offMapRoutes = visible.filter(d => !d.p)
    .map((d, i) => ({...d, p: [width - 24, height - 46 - i * 34]}));
  for (const d of offMapRoutes) {
    const s = style[d.status];
    const [ex, ey] = d.p;
    svg.append("path").attr("d", arc(d.p)).attr("fill", "none").attr("stroke", s.color).attr("stroke-width", s.width)
      .attr("opacity", s.opacity).attr("stroke-dasharray", s.dash ?? null);
    const angle = Math.atan2(ey - oy, ex - ox) * 180 / Math.PI;
    svg.append("path").attr("d", "M0,-8L14,0L0,8Z").attr("fill", s.color)
      .attr("transform", `translate(${ex},${ey}) rotate(${angle})`);
    svg.append("text").attr("x", ex + 8).attr("y", ey - 16).attr("text-anchor", "end").attr("font-size", TICK).attr("font-weight", 650)
      .attr("stroke", surface).attr("stroke-width", 5).attr("paint-order", "stroke")
      .text(`${d.city.split(",")[0].split("/")[0]}, ${d.state}`);
  }
  svg.append("circle").attr("cx", ox).attr("cy", oy).attr("r", 13).attr("fill", ink)
    .attr("stroke", surface).attr("stroke-width", 3.5);
  svg.append("text").attr("x", ox + 4).attr("y", oy + 42).attr("text-anchor", "middle")
    .attr("font-size", LABEL + 4).attr("font-weight", 800)
    .attr("stroke", surface).attr("stroke-width", 6).attr("paint-order", "stroke").text("Nashville");

  if (showLegend) {
    const counts = d3.rollup(placed, v => v.length, d => d.status);
    let lx = 4;
    for (const status of ["new", "kept", "dropped"]) {
      const s = style[status];
      const g = svg.append("g").attr("transform", `translate(${lx},${legendH / 2})`);
      g.append("line").attr("x1", 0).attr("x2", 34).attr("stroke", s.color).attr("stroke-width", s.width + 1)
        .attr("stroke-dasharray", s.dash ?? null);
      const text = `${s.label} (${counts.get(status) ?? 0})`;
      g.append("text").attr("x", 42).attr("dy", ".35em").attr("font-size", TICK).text(text);
      lx += 42 + text.length * TICK * 0.55 + 34; // the chart is drawn before it is attached
    }
  }
  if (bindDestinations) {
    svg.attr("role", "group");
    const targets = svg.append("g").selectAll("circle")
      .data([...drawable, ...offMapRoutes]).join("circle")
      .attr("class", "hit")
      .attr("cx", d => d.p[0]).attr("cy", d => d.p[1])
      .attr("r", 10).attr("fill", "transparent");
    bindDestinations(targets);
  }
  return svg.node();
}

/** Airports with about as many seats as the focus airport (80-125% of its seats), one dot each, stacked by their
 *  number of active nonstop destinations. */
export function seatPeers(rows, {width, height, focus = "ITO", low = 0.8, high = 1.25, named = {EYW: "Key West"}}) {
  const year = d3.max(rows, d => d.year);
  const all = rows.filter(d => d.year === year);
  const target = all.find(d => d.airport === focus);
  const peers = all.filter(d => d.seats >= target.seats * low && d.seats <= target.seats * high);
  const median = d3.median(peers.filter(d => d !== target), d => d.nonstop_destinations);
  const svg = frame(width, height, `Active nonstop destinations at the ${peers.length} airports with ${low * 100}-${high * 100}% of Hilo's seats in ${year}`);
  const m = {top: 20, right: 20, bottom: 66, left: 20};
  const x = d3.scaleLinear([0, Math.max(35, d3.max(peers, d => d.nonstop_destinations))], [m.left, width - m.right]);
  const r = Math.min(14, (width - m.left - m.right) / 42);
  const base = height - m.bottom - r - 4;
  svg.append("g").attr("transform", `translate(0,${height - m.bottom})`)
    .call(d3.axisBottom(x).ticks(7).tickSizeOuter(0)).call(styleAxis);
  svg.append("text").attr("x", (m.left + width - m.right) / 2).attr("y", height - 12).attr("text-anchor", "middle")
    .attr("font-size", TICK).attr("fill", C.muted).text("Places each airport flies to nonstop, 2025 →");
  // Stack airports that share a value, so every one stays visible.
  const stacks = d3.group(d3.sort(peers, d => d === target ? 0 : 1), d => d.nonstop_destinations);
  for (const [value, list] of stacks) {
    list.forEach((d, i) => {
      svg.append("circle").attr("cx", x(value)).attr("cy", base - i * (2 * r + 3)).attr("r", d === target ? r + 3 : r)
        .attr("fill", d === target ? C.teal : "#bcc6d2").attr("stroke", d === target ? C.ink : C.surface)
        .attr("stroke-width", d === target ? 3 : 2);
    });
  }
  const top = m.top + 34;
  svg.append("line").attr("x1", x(median)).attr("x2", x(median)).attr("y1", top).attr("y2", height - m.bottom)
    .attr("stroke", C.ink).attr("stroke-width", 2).attr("stroke-dasharray", "6 5");
  svg.append("text").attr("x", x(median) + 10).attr("y", top + 6).attr("font-size", LABEL).attr("font-weight", 750)
    .text(`Similar airports: median ${median}`);
  // Name a few comparison airports, so each dot reads as a real place.
  for (const d of peers.filter(p => p.airport in named)) {
    const level = stacks.get(d.nonstop_destinations).indexOf(d);
    const cy = base - level * (2 * r + 3);
    const nearEnd = x(d.nonstop_destinations) > width - m.right - 140;
    svg.append("text").attr("x", x(d.nonstop_destinations) + (nearEnd ? r : -r)).attr("y", cy - r - 10)
      .attr("text-anchor", nearEnd ? "end" : "start")
      .attr("font-size", TICK).attr("font-weight", 650).text(`${named[d.airport]}: ${d.nonstop_destinations}`);
  }
  const tx = x(target.nonstop_destinations);
  const ty = base - 2 * r - 52;
  svg.append("line").attr("x1", tx).attr("x2", tx).attr("y1", ty + 8).attr("y2", base - r - 6).attr("stroke", C.teal).attr("stroke-width", 2);
  svg.append("text").attr("x", tx - r).attr("y", ty).attr("font-size", LABEL + 2).attr("font-weight", 800).attr("fill", C.teal)
    .text(`Hilo: ${target.nonstop_destinations}`);
  return svg.node();
}

// ----------------------------------------------------------------------------------------------- Later

export function onTimeScatter(rows, {width, height, labelled = ["DCA", "EWR", "SFO"], focus = "BNA"}) {
  const svg = frame(width, height, "Change in performed departures and in on-time arrival rate, 2018 to 2025, at busy airports");
  const m = {top: 40, right: 24, bottom: 84, left: 64};
  const cap = 50;
  const x = d3.scaleLinear([-40, cap], [m.left, width - m.right]);
  const y = d3.scaleLinear([-10, 4], [height - m.bottom, m.top]);
  const yTicks = [-10, -8, -6, -4, -2, 0, 2, 4];
  svg.append("rect").attr("x", m.left).attr("y", y(0)).attr("width", width - m.left - m.right)
    .attr("height", y(-10) - y(0)).attr("fill", C.wash);
  grid(svg, y, yTicks, m.left, width - m.right);
  svg.append("g").attr("transform", `translate(0,${height - m.bottom})`)
    .call(d3.axisBottom(x).tickValues([-40, -20, 0, 20, 40]).tickFormat(v => `${d3.format("+d")(v).replace("+0", "0")}%`).tickSizeOuter(0))
    .call(styleAxis);
  svg.append("g").attr("transform", `translate(${m.left},0)`)
    .call(d3.axisLeft(y).tickValues(yTicks).tickFormat(v => (v === 0 ? "0" : d3.format("+d")(v))).tickSize(0).tickPadding(10))
    .call(g => styleAxis(g, {domain: false}));
  svg.append("line").attr("x1", m.left).attr("x2", width - m.right).attr("y1", y(0)).attr("y2", y(0))
    .attr("stroke", C.ink).attr("stroke-width", 2);
  svg.append("line").attr("x1", x(0)).attr("x2", x(0)).attr("y1", m.top).attr("y2", height - m.bottom).attr("stroke", C.axis);
  svg.append("text").attr("x", m.left - 56).attr("y", 20).attr("font-size", TICK).attr("fill", C.muted)
    .text("Change in on-time arrival rate (points)");
  svg.append("text").attr("x", (m.left + width - m.right) / 2).attr("y", height - 34).attr("text-anchor", "middle")
    .attr("font-size", TICK).attr("fill", C.muted).text("Change in flights, 2018 to 2025");
  svg.append("text").attr("x", x(0) - 10).attr("y", height - 8).attr("text-anchor", "end").attr("font-size", TICK)
    .attr("fill", C.muted).text("← Fewer flights");
  svg.append("text").attr("x", x(0) + 10).attr("y", height - 8).attr("font-size", TICK)
    .attr("fill", C.muted).text("More flights →");
  svg.append("text").attr("x", width - m.right - 8).attr("y", y(-10) - 12).attr("text-anchor", "end")
    .attr("font-size", LABEL).attr("font-weight", 750).attr("fill", C.red).text("↓ On-time rate fell");
  svg.append("text").attr("x", width - m.right - 8).attr("y", m.top + 22).attr("text-anchor", "end")
    .attr("font-size", TICK).attr("fill", C.muted).text("↑ On-time rate rose");

  const cx = d => x(Math.min(d.traffic_change_pct, cap));
  const cy = d => y(d.on_time_change_pp);
  svg.append("g").selectAll("circle").data(rows.filter(d => d.airport !== focus)).join("circle")
    .attr("cx", cx).attr("cy", cy).attr("r", 7).attr("fill", C.red).attr("opacity", 0.75)
    .attr("stroke", C.surface).attr("stroke-width", 1.5);
  const label = (d, text, {bold = false, color = C.ink} = {}) => {
    const flip = cx(d) > width - m.right - 160;
    svg.append("text").attr("x", cx(d) + (flip ? -13 : 13)).attr("y", cy(d)).attr("dy", ".35em")
      .attr("text-anchor", flip ? "end" : "start").attr("font-size", bold ? LABEL : TICK).attr("font-weight", bold ? 800 : 650)
      .attr("fill", color).attr("stroke", C.surface).attr("stroke-width", 5).attr("paint-order", "stroke").text(text);
  };
  for (const d of rows.filter(d => labelled.includes(d.airport))) label(d, d.airport);
  for (const d of rows.filter(d => d.traffic_change_pct > cap)) label(d, `${d.airport} ${d3.format("+.0f")(d.traffic_change_pct)}% →`);
  const f = rows.find(d => d.airport === focus);
  if (f) {
    svg.append("circle").attr("cx", cx(f)).attr("cy", cy(f)).attr("r", 11).attr("fill", C.ink)
      .attr("stroke", C.surface).attr("stroke-width", 3);
    label(f, "Nashville", {bold: true});
  }
  return svg.node();
}

/** On-time arrival rate in 2018 and 2025 at the busiest airports, plus Nashville. */
// Why later: reported delay minutes per arriving flight by cause, stacked as on the dashboard's on-time page.
// Names are the dashboard's (q6-charts.js CAUSES). Colors are muted versions of its --viz-s1..s4 hues, separated by
// lightness as well as hue (validated for color-vision deficiency); the dashboard is to adopt the same four later.
export const DELAY_CAUSES = [
  {key: "carrier_delay_min", label: "Airline (carrier)", airline: true, color: "#2f5a96", text: "#ffffff"},
  {key: "late_aircraft_delay_min", label: "Late incoming aircraft", airline: true, color: "#c45a7b", text: "#ffffff"},
  {key: "nas_delay_min", label: "Air traffic system (NAS)", airline: false, color: "#d4a03c", text: C.ink},
  {key: "weather_delay_min", label: "Weather", airline: false, color: "#9d88d8", text: C.ink}
];

const perFlight = (rows, year) => {
  const list = rows.filter(d => d.year === year);
  const arrivals = d3.sum(list, d => d.valid_arrivals);
  return Object.fromEntries(DELAY_CAUSES.map(c => [c.key, d3.sum(list, d => d[c.key]) / arrivals]));
};

export function delayCauseRows(rows) {
  const before = perFlight(rows, 2018), after = perFlight(rows, 2025);
  return DELAY_CAUSES.map(c => ({...c, before: before[c.key], after: after[c.key]}));
}

export function delayCauses(rows, {width, height, focus = "EWR", focusName = "Newark", focusNote = []}) {
  const bars = [
    {label: "Busy airports", sub: "2018", v: perFlight(rows, 2018)},
    {label: "Busy airports", sub: "2025", v: perFlight(rows, 2025)},
    {label: focusName, sub: "2025", v: perFlight(rows.filter(d => d.airport === focus), 2025), focus: true}
  ];
  const svg = frame(width, height, `Delay minutes per arriving flight by cause: busy airports in 2018 and 2025, and ${focusName} in 2025`);
  const m = {top: 84, right: 92, bottom: 30 + focusNote.length * 26, left: 190};
  const total = b => d3.sum(DELAY_CAUSES, c => b.v[c.key]);
  const x = d3.scaleLinear([0, Math.ceil(d3.max(bars, total) / 5) * 5], [m.left, width - m.right]);
  const gapBefore = 0.55; // a little air between the busy-airport pair and the example
  const slot = (height - m.top - m.bottom) / (bars.length + gapBefore);
  const barH = Math.min(52, slot * 0.66);
  const yOf = i => m.top + (i + (i === bars.length - 1 ? gapBefore : 0)) * slot + (slot - barH) / 2;

  // Legend in two rows: airline-side causes, then the others, swatches in stack order.
  const legend = svg.append("g").attr("font-size", TICK);
  [true, false].forEach((side, row) => {
    const y = 10 + row * 30;
    legend.append("text").attr("x", m.left - 14).attr("y", y + 9).attr("dy", ".35em").attr("text-anchor", "end")
      .attr("fill", C.muted).text(side ? "Airline side" : "Other");
    let lx = m.left;
    for (const c of DELAY_CAUSES.filter(c => c.airline === side)) {
      legend.append("rect").attr("x", lx).attr("y", y).attr("width", 18).attr("height", 18).attr("rx", 3).attr("fill", c.color);
      legend.append("text").attr("x", lx + 24).attr("y", y + 9).attr("dy", ".35em").attr("fill", C.ink).text(c.label);
      lx += 24 + c.label.length * TICK * 0.5 + 26;
    }
  });

  const ticks = x.ticks(5);
  svg.append("g").selectAll("line").data(ticks).join("line").attr("x1", x).attr("x2", x)
    .attr("y1", m.top - 4).attr("y2", height - m.bottom + 4).attr("stroke", C.grid);
  svg.append("g").attr("transform", `translate(0,${height - m.bottom + 4})`)
    .call(d3.axisBottom(x).tickValues(ticks).tickFormat(v => (v ? `${v} min` : "0")).tickSize(0).tickPadding(6))
    .call(g => styleAxis(g, {domain: false}));

  bars.forEach((b, i) => {
    const y = yOf(i);
    const g = svg.append("g");
    g.append("text").attr("x", m.left - 14).attr("y", y + barH / 2 - 11).attr("text-anchor", "end").attr("dy", ".35em")
      .attr("font-size", LABEL).attr("font-weight", b.focus ? 800 : 650).attr("fill", C.ink).text(b.label);
    g.append("text").attr("x", m.left - 14).attr("y", y + barH / 2 + 13).attr("text-anchor", "end").attr("dy", ".35em")
      .attr("font-size", TICK).attr("fill", C.muted).text(b.sub);
    let acc = 0;
    DELAY_CAUSES.forEach((c, k) => {
      const v = b.v[c.key];
      const x0 = x(acc) + (k ? 1 : 0), x1 = x(acc + v) - 1;
      acc += v;
      if (x1 - x0 < 1) return;
      g.append("rect").attr("x", x0).attr("y", y).attr("width", x1 - x0).attr("height", barH)
        .attr("rx", k === DELAY_CAUSES.length - 1 ? 4 : 0).attr("fill", c.color);
      if (x1 - x0 > 42) {
        g.append("text").attr("x", (x0 + x1) / 2).attr("y", y + barH / 2).attr("dy", ".35em").attr("text-anchor", "middle")
          .attr("font-size", LABEL + 2).attr("font-weight", 800).attr("fill", c.text).attr("font-variant-numeric", "tabular-nums")
          .text(d3.format(".1f")(v));
      }
    });
    g.append("text").attr("x", x(acc) + 10).attr("y", y + barH / 2).attr("dy", ".35em").attr("font-size", LABEL)
      .attr("font-weight", 800).attr("fill", C.ink).attr("font-variant-numeric", "tabular-nums").text(`${d3.format(".1f")(acc)}`);
  });
  // Divider before the example, and its note under the axis.
  const dy = m.top + (bars.length - 1) * slot + gapBefore * slot * 0.5;
  svg.append("line").attr("x1", 0).attr("x2", width).attr("y1", dy).attr("y2", dy).attr("stroke", C.axis).attr("stroke-dasharray", "4 4");
  focusNote.forEach((line, k) => {
    svg.append("text").attr("x", m.left).attr("y", height - focusNote.length * 26 + 14 + k * 26).attr("font-size", TICK)
      .attr("fill", C.ink).attr("font-weight", k ? 450 : 650).text(line);
  });
  return svg.node();
}
