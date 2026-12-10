import * as d3 from "npm:d3";
import {routesTrend} from "./q4-charts.js";
import {TIERS, shareChangeChart} from "./q5-charts.js";
import {paceScatter} from "./q6-charts.js";

const width = 560;
const height = 275;
const margin = {top: 28, right: 22, bottom: 39, left: 60};
const recoveryBlue = "#245b98";
const networkTeal = "#08766e";
const reliabilityRed = "#b33e2e";

function plot(label) {
  return d3.create("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("role", "img")
    .attr("aria-label", label)
    .attr("font-family", "system-ui, sans-serif");
}

function axes(svg, xAxis, yAxis) {
  svg.append("g").attr("class", "axis")
    .attr("transform", `translate(0,${height - margin.bottom})`).call(xAxis);
  svg.append("g").attr("class", "axis")
    .attr("transform", `translate(${margin.left},0)`).call(yAxis);
  svg.selectAll(".axis text").style("font-size", "16px");
}

export const recoverySeries = [
  {label: "Passengers", field: "passengers_index_2019", color: recoveryBlue},
  {label: "Seats", field: "seats_index_2019", color: networkTeal, dash: "8 4"},
  {label: "Departures", field: "departures_performed_index_2019", color: "#526174", dash: "2 5"}
];

export function recoveryChart(rows) {
  const svg = plot("National passenger segments, seats, and departures relative to 2019, 2015 to 2025");
  const x = d3.scaleLinear(d3.extent(rows, d => d.year), [margin.left, width - margin.right]);
  const y = d3.scaleLinear([35, 115], [height - margin.bottom, margin.top]);
  axes(svg, d3.axisBottom(x).tickValues([2015, 2017, 2019, 2021, 2023, 2025]).tickFormat(d3.format("d")),
    d3.axisLeft(y).tickValues([40, 60, 80, 100]));
  svg.append("line").attr("x1", margin.left).attr("x2", width - margin.right)
    .attr("y1", y(100)).attr("y2", y(100)).attr("stroke", "#526174")
    .attr("stroke-width", 1.7).attr("stroke-dasharray", "5 4");
  svg.append("text").attr("x", margin.left + 8).attr("y", y(100) - 9)
    .attr("fill", "#526174").attr("font-size", 16).attr("font-weight", 650)
    .text("2019 = 100");
  for (const series of recoverySeries) {
    const line = d3.line().x(d => x(d.year)).y(d => y(d[series.field]));
    svg.append("path").datum(rows).attr("d", line).attr("fill", "none")
      .attr("stroke", series.color).attr("stroke-width", 3).attr("stroke-dasharray", series.dash ?? null);
  }
  return svg.node();
}

export function stateRankChart(rows) {
  const top = rows.filter(r => r.year === 2025 && Number.isFinite(r.departing_segments_per_resident))
    .sort((a, b) => d3.descending(a.departing_segments_per_resident, b.departing_segments_per_resident)).slice(0, 6);
  const svg = plot("Top six jurisdictions by departing passenger segments per resident in 2025");
  const x = d3.scaleLinear([0, 13.5], [90, width - 28]);
  const y = d3.scaleBand(top.map(d => d.state_name), [26, height - 20]).padding(.24);
  svg.append("g").attr("class", "axis").attr("transform", "translate(90,0)")
    .call(d3.axisLeft(y).tickSize(0).tickPadding(8)).call(g => g.select(".domain").remove());
  svg.selectAll(".axis text").style("font-size", "16px");
  svg.append("g").selectAll("rect").data(top).join("rect")
    .attr("x", x(0)).attr("y", d => y(d.state_name)).attr("height", y.bandwidth())
    .attr("width", d => x(d.departing_segments_per_resident) - x(0)).attr("fill", recoveryBlue);
  svg.append("g").selectAll("text").data(top).join("text")
    .attr("x", d => x(d.departing_segments_per_resident) + 6)
    .attr("y", d => y(d.state_name) + y.bandwidth() / 2).attr("dy", ".35em")
    .attr("fill", "currentColor").attr("font-size", 17).attr("font-weight", 650)
    .text(d => d3.format(".2f")(d.departing_segments_per_resident));
  return svg.node();
}

export function posterRoutesTrend(rows) {
  const chart = routesTrend(rows, {year: 2025, width: 560, height: 300});
  chart.style.setProperty("--viz-s1", networkTeal);
  const svg = d3.select(chart).select("svg");
  svg.selectAll(".axis text").style("font-size", "16px");
  svg.selectChildren("text.label").style("font-size", "18px").attr("font-weight", 700);
  return chart;
}

export function posterHubShare(fixedRows) {
  const chart = shareChangeChart(fixedRows, {width: 650, visible: TIERS});
  chart.style.setProperty("--viz-s2", "#526174");
  const svg = d3.select(chart).select("svg");
  svg.selectAll(".axis text").style("font-size", "16px");
  svg.selectChildren(".axis-title").text("Passenger share change since 2015 (percentage points)").style("font-size", "17px");
  svg.selectAll("tspan.label, tspan.label-2").style("font-size", "16px");
  svg.selectChildren("path").filter(d => Array.isArray(d) && d[0]?.series === "Large hub")
    .attr("stroke-width", 3.5);
  return chart;
}

export function posterPaceScatter(rows) {
  const chart = paceScatter(rows, {width: 590, labelled: ["EWR", "DCA", "SFO"]});
  chart.style.setProperty("--viz-s1", reliabilityRed);
  chart.style.setProperty("--viz-wash", "#f6e7e4");
  const svg = d3.select(chart).select("svg");
  svg.selectAll(".axis text").style("font-size", "15px");
  svg.selectAll(".axis-title, .label, .label-2").style("font-size", "16px");
  // Spell out the true departure change for points drawn at the plotting cap.
  const airportByCode = new Map(rows.map(row => [row.airport, row]));
  svg.selectChildren("text.label").text(function () {
    const airport = airportByCode.get(this.textContent.replace(" →", ""));
    return airport ? `${airport.airport} ${d3.format("+.0f")(airport.traffic_change_pct)}% →` : this.textContent;
  });
  // The shared scatterplot draws its two zero references as direct SVG lines.
  svg.selectChildren("line")
    .style("stroke", "#526174")
    .attr("stroke-width", function () { return this.getAttribute("y1") === this.getAttribute("y2") ? 2 : 1.5; });
  return chart;
}

export function seatChart(rows) {
  const points = rows.filter(d => d.year === 2025 && d.seats > 0 && d.nonstop_destinations > 0);
  const hilo = points.find(d => d.airport === "ITO");
  const hiloSeats = hilo ? d3.format(",")(hilo.seats) : "";
  const hiloNote = hilo ? `. Hilo had ${hiloSeats} departing seats and ${hilo.nonstop_destinations} active nonstop destinations.` : "";
  const svg = plot(`Departing seats and active nonstop destinations by airport in 2025${hiloNote}`);
  const x = d3.scaleLog([1, 220], [margin.left, width - margin.right]);
  const y = d3.scaleLog([100, 1e8], [height - margin.bottom, margin.top]);
  axes(svg, d3.axisBottom(x).tickValues([1, 2, 5, 10, 20, 50, 100, 200]).tickFormat(d3.format("d")),
    d3.axisLeft(y).tickValues([100, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8]).tickFormat(d3.format("~s")));
  svg.append("g").selectAll("circle").data(points).join("circle")
    .attr("cx", d => x(d.nonstop_destinations)).attr("cy", d => y(d.seats))
    .attr("r", d => d === hilo ? 6 : 2.7).attr("fill", d => d === hilo ? networkTeal : "#526174")
    .attr("opacity", d => d === hilo ? 1 : .6);
  if (hilo) {
    const cx = x(hilo.nonstop_destinations);
    const cy = y(hilo.seats);
    const labelX = cx + 16;
    svg.append("line").attr("x1", cx + 5).attr("y1", cy - 4)
      .attr("x2", labelX - 3).attr("y2", cy - 13).attr("stroke", networkTeal);
    const label = svg.append("text").attr("x", labelX).attr("y", cy - 47).attr("fill", networkTeal);
    label.append("tspan").attr("font-size", 19).attr("font-weight", 700).text("Hilo");
    label.append("tspan").attr("x", labelX).attr("dy", 17).attr("font-size", 15).text(`${hiloSeats} departing seats`);
    label.append("tspan").attr("x", labelX).attr("dy", 17).attr("font-size", 15)
      .text(`${hilo.nonstop_destinations} active destinations`);
  }
  svg.append("text").attr("x", margin.left).attr("y", 17).attr("font-size", 16)
    .attr("fill", "currentColor").text("Departing seats");
  svg.append("text").attr("x", width / 2).attr("y", height - 3).attr("text-anchor", "middle")
    .attr("font-size", 16).attr("fill", "currentColor").text("Active nonstop destinations");
  return svg.node();
}
