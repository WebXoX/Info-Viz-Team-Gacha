---
title: Poster
toc: false
header: null
footer: null
---

<style>
  /* The poster is one fixed sheet, 36 x 24 in (3456 x 2304 CSS px at 96 px per inch). Print uses it as is; on
     screen it is scaled down to the window's width, so the screen is an exact preview of the print.
     Every class starts with "ps-" so neither Framework's styles (.card, .hero) nor the site's can reach in. */
  .ps-stage { width: 100%; overflow: hidden; background: #dfe5ec; }
  #observablehq-main .ps-sheet {
    --navy: #17365d; --ink: #172b40; --muted: #526174; --rule: #cdd5df; --paper: #f5f7fa; --tint: #f1ecfd; --tint-rule: #ddd2f6;
    --blue: #24589e; --teal: #00756a; --red: #c8452c; --purple: #57068c; /* validated act colors; teal darkened for text */
    width: 3456px; height: 2304px; box-sizing: border-box; padding: 40px 48px 30px;
    display: grid; grid-template-rows: auto minmax(0, 1fr) auto; gap: 24px;
    transform-origin: 0 0; background: var(--paper); color: var(--ink); color-scheme: light;
    font: 23px/1.3 system-ui, "Segoe UI", sans-serif; letter-spacing: 0;
    print-color-adjust: exact; -webkit-print-color-adjust: exact;
  }
  #observablehq-main .ps-sheet :is(h1, h2, h3, p, ul, dl, dd, figure, table) {
    color: inherit; max-width: none; margin: 0; padding: 0; border: 0; font-family: inherit; letter-spacing: inherit;
  }
  #observablehq-main .ps-sheet a { color: inherit; text-decoration: none; }

  /* Header */
  .ps-header { display: flex; align-items: end; gap: 40px; padding-bottom: 16px; border-bottom: 3px solid var(--navy); }
  .ps-masthead { display: grid; gap: 4px; }
  /* The capsule machine from the website's homepage, filled with the poster's three act colors. */
  .ps-machine { width: 150px; height: auto; flex: none; margin-bottom: -6px; }
  .ps-kicker { color: var(--purple); font-size: 21px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
  #observablehq-main .ps-sheet h1 { color: var(--navy); font: 700 124px/.9 Georgia, serif; letter-spacing: -.04em; }
  .ps-titling { display: grid; gap: 8px; padding-bottom: 8px; flex: 1; }
  #observablehq-main .ps-sheet .ps-subtitle { color: var(--navy); font: 700 44px/1.05 Georgia, serif; }
  #observablehq-main .ps-sheet .ps-deck { color: var(--muted); font-size: 27px; max-width: 1500px; }
  .ps-byline { display: grid; justify-items: end; gap: 12px; padding-bottom: 8px; }
  .ps-authors { display: grid; gap: 6px; padding-left: 22px; border-left: 2px solid var(--rule); font-size: 25px; }
  .ps-authors span { color: var(--muted); margin-left: 12px; font-size: 22px; }
  .ps-print button {
    border: 1px solid var(--rule); border-radius: 8px; background: white; color: var(--purple);
    padding: 8px 16px; font: 700 20px system-ui, sans-serif; cursor: pointer;
  }
  .ps-print button:disabled { opacity: .6; cursor: wait; }
  .ps-print-status { font-size: 20px; color: var(--red); margin-right: 12px; }

  /* Body: research context | story | conclusion */
  .ps-body { display: grid; grid-template-columns: 420px minmax(0, 1fr) 430px; gap: 28px; min-height: 0; }
  .ps-rail { display: flex; flex-direction: column; gap: 18px; min-height: 0; font-size: 23px; line-height: 1.28; }
  .ps-box { display: grid; align-content: start; gap: 10px; padding: 18px 22px; border: 1px solid var(--tint-rule); border-radius: 12px; background: var(--tint); }
  .ps-grow { flex: 1; }
  #observablehq-main .ps-sheet h2 { color: var(--navy); font: 800 20px/1.15 system-ui, sans-serif; letter-spacing: .09em; text-transform: uppercase; }
  .ps-rail ul { list-style: none; display: grid; gap: 8px; }
  .ps-qgroup { display: grid; gap: 6px; }
  .ps-qgroup + .ps-qgroup { margin-top: 4px; }
  .ps-qgroup > strong { font: 700 27px/1.1 Georgia, serif; color: var(--c); }
  .ps-qgroup li { position: relative; padding-left: 18px; font-size: 22px; }
  .ps-qgroup li::before { content: ""; position: absolute; left: 0; top: .5em; width: 8px; height: 8px; border-radius: 50%; background: var(--c); }
  .ps-methods { display: grid; gap: 10px; }
  .ps-methods dt { font-weight: 750; }
  .ps-methods dd { font-size: 21.5px; }
  #observablehq-main .ps-sheet .ps-takeaway { color: var(--navy); font: 700 44px/1.05 Georgia, serif; margin-bottom: 4px; }
  .ps-who { display: grid; gap: 10px; margin-top: 4px; }
  .ps-who div { padding: 10px 14px; border-radius: 10px; background: white; border-left: 6px solid var(--c); }
  .ps-who b { display: block; color: var(--c); font-size: 18px; letter-spacing: .08em; text-transform: uppercase; }
  .ps-actions { gap: 18px !important; font-size: 24px; }
  .ps-actions strong { display: block; color: var(--navy); }
  .ps-qr { display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 20px; align-items: center; }
  .ps-qr img { width: 200px; height: 200px; image-rendering: pixelated; }
  .ps-qr strong { display: block; color: var(--navy); font: 700 29px/1.1 Georgia, serif; margin-bottom: 6px; }
  .ps-qr span { color: var(--muted); font-size: 20px; }

  /* Story: three acts, read left to right and top to bottom */
  .ps-story { display: grid; grid-template-rows: minmax(0, 1.06fr) auto minmax(0, 1.2fr) auto minmax(0, .9fr); gap: 12px; min-height: 0; }
  .ps-act { display: grid; gap: 22px; min-height: 0; }
  .ps-busier { grid-template-columns: 2.05fr 1.05fr 2.9fr; --accent: var(--blue); }
  .ps-wider { grid-template-columns: 1.2fr 1.3fr 2.15fr 1.55fr; --accent: var(--teal); }
  .ps-later { grid-template-columns: 2.3fr 2.2fr; --accent: var(--red); }
  .ps-turn { display: flex; align-items: center; gap: 18px; color: var(--navy); font: italic 600 27px/1.2 Georgia, serif; }
  .ps-turn::before, .ps-turn::after { content: ""; flex: 1; border-top: 2px solid var(--rule); }
  .ps-turn b { font: 800 20px/1 system-ui, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }

  .ps-panel {
    position: relative; display: flex; flex-direction: column; gap: 10px; min-width: 0; min-height: 0;
    padding: 18px 24px; background: white; border: 1px solid var(--rule); border-radius: 12px;
  }
  .ps-panel.ps-lead { border-top: 8px solid var(--accent); padding-top: 14px; }
  /* The arrow that carries the eye from one panel to the next. */
  .ps-panel + .ps-panel::before {
    content: "→"; position: absolute; left: -23px; top: 50%; transform: translateY(-50%); z-index: 1;
    width: 24px; text-align: center; color: var(--accent); background: var(--paper); font: 900 30px/1.4 system-ui, sans-serif;
  }
  .ps-head { display: grid; gap: 4px; }
  .ps-bridge { color: var(--accent); font: italic 600 22px/1.2 Georgia, serif; margin-bottom: 4px; }
  .ps-label { color: var(--accent); font-size: 18px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
  #observablehq-main .ps-sheet h3 { color: var(--navy); font: 700 36px/1.05 Georgia, serif; }
  #observablehq-main .ps-sheet .ps-lead h3 { font-size: 56px; line-height: .95; }
  .ps-stat { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 18px; color: var(--accent); }
  .ps-stat strong { font: 700 100px/.9 Georgia, serif; letter-spacing: -.045em; white-space: nowrap; }
  .ps-stat span { color: var(--ink); font-weight: 700; font-size: 26px; line-height: 1.12; }
  .ps-stat small { display: block; color: var(--muted); font-weight: 450; font-size: 22px; margin-top: 4px; }
  .ps-text { display: flex; flex-direction: column; gap: 10px; min-height: 0; min-width: 0; }
  .ps-note { padding: 8px 12px !important; border-left: 5px solid #e8a100; background: var(--paper); border-radius: 4px; font-size: 21px; line-height: 1.3; }
  .ps-figcol { display: flex; flex-direction: column; gap: 8px; min-height: 0; min-width: 0; }
  .ps-push { margin-top: auto !important; }
  .ps-caption { color: var(--muted); font-size: 18px; line-height: 1.25; }
  .ps-matters { font-size: 21px; line-height: 1.28; padding-top: 10px !important; border-top: 2px solid var(--rule) !important; }
  .ps-matters b { color: var(--accent); }
  .ps-fig { position: relative; flex: 1 1 0; min-height: 0; min-width: 0; }
  .ps-fig > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .ps-split { display: grid; gap: 26px; flex: 1 1 0; min-height: 0; }
  .ps-split > .ps-fig { flex: none; }

  .ps-leaders { width: 100%; border-collapse: collapse; font-size: 21px; font-variant-numeric: tabular-nums; }
  .ps-leaders :is(th, td) { padding: 7px 2px; border-bottom: 1px solid var(--rule); text-align: left; color: var(--ink); vertical-align: baseline; background: none; }
  .ps-leaders thead th { color: var(--muted); font-size: 17px; font-weight: 650; }
  .ps-leaders :is(td, th):last-child { text-align: right; white-space: nowrap; }
  .ps-leaders small { color: var(--muted); font-size: 17px; margin-left: 6px; }

  .ps-example { --accent: var(--teal); }
  .ps-chips { display: grid; gap: 12px; align-content: center; }
  .ps-chip { padding: 10px 14px; border-radius: 10px; background: var(--paper); border-left: 6px solid var(--c); }
  .ps-chip b { display: block; color: var(--c); font-size: 17px; letter-spacing: .08em; text-transform: uppercase; }
  .ps-chip strong { display: block; font: 700 32px/1.1 Georgia, serif; white-space: nowrap; }
  .ps-chip span { color: var(--muted); font-size: 18px; }

  .ps-footer { display: grid; grid-template-columns: 1fr 1.2fr 1.6fr; gap: 36px; padding-top: 12px; border-top: 1px solid var(--rule); color: var(--muted); font-size: 18px; line-height: 1.3; }
  .ps-footer strong { color: var(--navy); }

  @page { size: 36in 24in; margin: 0; }
  @media screen {
    html:has(.ps-sheet) { --observablehq-max-width: 100%; }
    body:has(.ps-sheet) :is(#observablehq-center, #observablehq-main, .observablehq--block) { margin: 0; padding: 0; }
  }
  @media print {
    html, body, #observablehq-center, #observablehq-main, #observablehq-main .observablehq--block {
      margin: 0 !important; padding: 0 !important; max-width: none !important; min-height: 0 !important;
    }
    .ps-stage { height: auto !important; overflow: visible; background: none; }
    /* A hair under 24 in, so rounding never pushes the sheet onto a second page. */
    #observablehq-main .ps-sheet { transform: none !important; height: 2300px; break-inside: avoid; }
    .ps-print { display: none !important; }
  }
</style>

```js
import * as d3 from "npm:d3";
import {feature} from "npm:topojson-client@3";
import {recoveryChart, routesChart, statesBeforeAfter, hubShareChart, nashvilleMap, seatPeers, onTimeScatter, delayCauses, delayCauseRows} from "./components/poster-charts.js";
import {TIERS, groupYears} from "./components/q5-charts.js";

const [recovery, routes, onTime, rankings, carriers, states, tiers, seats, bnaRoutes, hiloRoutes, delayMinutes, delayRanks, atlas] = await Promise.all([
  FileAttachment("./data/q2_national_year_F.csv").csv({typed: true}),
  FileAttachment("./data/q4_national_year.csv").csv({typed: true}),
  FileAttachment("./data/q6_airport_change.csv").csv({typed: true}),
  FileAttachment("./data/q1_airports_year_all_classes.csv").csv({typed: true}),
  FileAttachment("./data/q1_carriers_year.csv").csv({typed: true}),
  FileAttachment("./data/q3_state_year.csv").csv({typed: true}),
  FileAttachment("./data/q5_airport_year_tier.csv").csv({typed: true}),
  FileAttachment("./data/q7_airport_year_exploratory.csv").csv({typed: true}),
  FileAttachment("./data/poster_bna_routes.csv").csv({typed: true}),
  FileAttachment("./data/poster_ito_routes.csv").csv({typed: true}),
  FileAttachment("./data/poster_delay_causes.csv").csv({typed: true}),
  FileAttachment("./data/q6_airport_delays.csv").csv({typed: true}),
  d3.json("https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json")
]);
const qrUrl = await FileAttachment("./poster-qr.png").url();

const int = d3.format(",d");
const one = d3.format(".1f");
const millions = v => `${one(v / 1e6)}M`;
const round = (v, step) => int(Math.round(v / step) * step);
const cityOf = d => d.city.split(",")[0].split("/")[0];

// Busier
const y2019 = recovery.find(d => d.year === 2019);
const y2025 = recovery.find(d => d.year === 2025);
const seatsPerFlight = d => one(d.seats / d.departures_performed);
const leaders = [
  ["Passengers", "passengers", millions],
  ["Freight", "freight_lb", v => `${d3.format(".3~s")(v).replace("G", "B")} lb`],
  ["Mail", "mail_lb", v => `${d3.format(".3~s")(v).replace("G", "B")} lb`],
  ["Payload", "estimated_payload_carried_lb", v => `${d3.format(".3~s")(v).replace("G", "B")} lb`]
].map(([label, metric, format]) => {
  const row = rankings.find(d => d.year === 2025 && d[`${metric}_rank`] === 1);
  return html`<tr><th scope="row">${label}</th><td>${cityOf(row)}<small>${row.airport}</small></td><td>${format(row[metric])}</td></tr>`;
});
const carrierNames = {WN: "Southwest", DL: "Delta", AA: "American", UA: "United", FX: "FedEx", "5X": "UPS", AS: "Alaska"};
const carrierLead = metric => {
  const row = carriers.find(d => d.year === 2025 && d[`${metric}_rank`] === 1);
  return carrierNames[row.carrier_code] ?? row.carrier_code;
};
const stateRows = states.filter(d => d.year === 2025 && Number.isFinite(d.departing_segments_per_resident));
const rankOf = key => new Map(d3.sort(stateRows, d => -d[key]).map((d, i) => [d.state, i + 1]));
const volumeRank = rankOf("passengers");
const residentRank = rankOf("departing_segments_per_resident");
const stateFall = code => residentRank.get(code) - volumeRank.get(code);
const georgia = stateRows.find(d => d.state === "GA");

// Wider
const r2015 = routes.find(d => d.year === 2015);
const r2025 = routes.find(d => d.year === 2025);
const fixedHubs = groupYears(tiers, "fixed");
const largeHubs = fixedHubs.find(d => d.year === 2025 && d.series === TIERS[0]);
const largeHubsAnnual = groupYears(tiers, "annual").find(d => d.year === 2025 && d.series === TIERS[0]);
const bna = year => tiers.find(d => d.airport === "BNA" && d.year === year);
const bnaTier = year => bna(year).tier.replace(" hub", "").toLowerCase();
const bnaCount = statuses => bnaRoutes.filter(d => statuses.includes(d.status)).length;
const bnaOnTime = onTime.find(d => d.airport === "BNA");
const hilo = seats.find(d => d.year === 2025 && d.airport === "ITO");
const hiloPeers = seats.filter(d => d.year === 2025 && d !== hilo && d.seats >= hilo.seats * 0.8 && d.seats <= hilo.seats * 1.25);
const hiloTop = d3.greatest(hiloRoutes, d => d.passengers);
const hiloTopName = cityOf(hiloTop);
const hiloTopShare = hiloTop.passengers / d3.sum(hiloRoutes, d => d.passengers);

// Later
const busy = onTime.filter(d => d.included === true || d.included === "True");
const declines = busy.filter(d => d.on_time_change_pp < 0).length;
const medianChange = d3.median(busy, d => d.on_time_change_pp);
const typical2018 = d3.median(busy, d => d.on_time_rate_pct_2018);
const extraLate = d3.sum(busy, d => d.valid_arrivals_2025 * -d.on_time_change_pp / 100);
const passengersPerFlight = y2025.passengers / y2025.departures_performed;
const causeRows = delayCauseRows(delayMinutes);
const addedTotal = d3.sum(causeRows, d => d.after - d.before);
const addedAirline = d3.sum(causeRows.filter(d => d.airline), d => d.after - d.before);
const delayPerFlight = year => d3.sum(causeRows, d => (year === 2018 ? d.before : d.after));
// Airports where airline-side delay (airline + late incoming plane) grew more than air traffic system + weather.
const airlineLedAirports = d3.rollups(delayMinutes, list => {
  const at = (year, keys) => {
    const row = list.find(d => d.year === year);
    return d3.sum(keys, k => row[k]) / row.valid_arrivals;
  };
  const growth = keys => at(2025, keys) - at(2018, keys);
  return growth(["carrier_delay_min", "late_aircraft_delay_min"]) > growth(["nas_delay_min", "weather_delay_min"]);
}, d => d.airport).filter(([, led]) => led).length;
// Newark, the exception: most delay-prone busy airport of 2025, led by the air traffic system.
const ewr = delayRanks.find(d => d.airport === "EWR");
const ewrMonth = {Jan: "January", Feb: "February", Mar: "March", Apr: "April", May: "May", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December"}[ewr.worst_month] ?? ewr.worst_month;
const lower48 = {type: "FeatureCollection", features: feature(atlas, atlas.objects.states).features
  .filter(f => +f.id <= 56 && !["02", "15"].includes(f.id))};

// A figure that draws its chart to fill the space the layout leaves it, and redraws if that space changes.
function fig(draw) {
  const node = html`<figure class="ps-fig"></figure>`;
  new ResizeObserver(() => {
    const {clientWidth: width, clientHeight: height} = node;
    if (width > 0 && height > 0) {
      node.replaceChildren(draw({width, height}));
      node.dataset.drawn = "true";
    }
  }).observe(node);
  return node;
}

// Resolves once every chart has drawn, so printing never catches an empty figure.
async function chartsDrawn(timeout = 5000) {
  const start = performance.now();
  while ([...sheet.querySelectorAll(".ps-fig")].some(f => !f.dataset.drawn)) {
    if (performance.now() - start > timeout) throw new Error("charts did not draw");
    await new Promise(requestAnimationFrame);
  }
}

const printButton = html`<button type="button">Print poster</button>`;
const printStatus = html`<span class="ps-print-status" role="status" hidden></span>`;
const sheet = html`<article class="ps-sheet" aria-labelledby="ps-title">
  <header class="ps-header">
    <svg class="ps-machine" viewBox="0 0 200 214" aria-hidden="true">
      <ellipse cx="100" cy="208" rx="62" ry="5" fill="var(--rule)"/>
      <rect x="58" y="122" width="84" height="16" rx="5" fill="#4f2aa3"/>
      <circle cx="100" cy="72" r="62" fill="#f1ecfd" stroke="var(--ink)" stroke-width="3"/>
      <g stroke="var(--ink)" stroke-width="2">
        <g><circle cx="72" cy="96" r="13" fill="#fff"/><path d="M59 96a13 13 0 0 1 26 0z" fill="var(--blue)"/></g>
        <g><circle cx="101" cy="104" r="13" fill="#fff"/><path d="M88 104a13 13 0 0 1 26 0z" fill="var(--teal)"/></g>
        <g><circle cx="129" cy="95" r="13" fill="#fff"/><path d="M116 95a13 13 0 0 1 26 0z" fill="var(--red)"/></g>
        <g><circle cx="85" cy="72" r="13" fill="#fff"/><path d="M72 72a13 13 0 0 1 26 0z" fill="var(--red)"/></g>
        <g><circle cx="115" cy="70" r="13" fill="#fff"/><path d="M102 70a13 13 0 0 1 26 0z" fill="var(--blue)"/></g>
        <g><circle cx="99" cy="44" r="13" fill="#fff"/><path d="M86 44a13 13 0 0 1 26 0z" fill="var(--teal)"/></g>
        <g><circle cx="132" cy="48" r="11" fill="#fff"/><path d="M121 48a11 11 0 0 1 22 0z" fill="var(--blue)"/></g>
        <g><circle cx="67" cy="48" r="11" fill="#fff"/><path d="M56 48a11 11 0 0 1 22 0z" fill="var(--teal)"/></g>
      </g>
      <path d="M62 34a50 50 0 0 1 30-22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <rect x="44" y="134" width="112" height="70" rx="16" fill="#6c3fd1" stroke="var(--ink)" stroke-width="3"/>
      <rect x="58" y="168" width="34" height="24" rx="8" fill="#3d2080" stroke="var(--ink)" stroke-width="2.5"/>
      <circle cx="124" cy="162" r="15" fill="#e8a100" stroke="var(--ink)" stroke-width="2.5"/>
      <rect x="111" y="158.5" width="26" height="7" rx="3.5" fill="#fff" stroke="var(--ink)" stroke-width="2"/>
      <circle cx="68" cy="152" r="4" fill="#e8a100"/>
      <rect x="76" y="149" width="20" height="6" rx="3" fill="#3d2080"/>
    </svg>
    <div class="ps-masthead">
      <span class="ps-kicker">Team 8 Gacha · Information Visualization · New York University</span>
      <h1 id="ps-title">Busier, wider, later</h1>
    </div>
    <div class="ps-titling">
      <p class="ps-subtitle">U.S. domestic aviation, 2015–2025</p>
      <p class="ps-deck">After 2020, air travel came back with more passengers and more nonstop routes, but flights at most busy airports now arrive late more often.</p>
    </div>
    <div class="ps-byline">
      <div class="ps-print">${printStatus}${printButton}</div>
      <div class="ps-authors" aria-label="Authors and contact information">
        <div><strong>Ronak Pradhan</strong><span>rp4803@nyu.edu</span></div>
        <div><strong>Joe Perinchery</strong><span>jp8276@nyu.edu</span></div>
      </div>
    </div>
  </header>

  <div class="ps-body">
    <aside class="ps-rail" aria-label="Research context">
      <section class="ps-box">
        <h2>Research problem</h2>
        <p>The 2020 collapse disrupted U.S. domestic aviation. Planners need to know how much service came back, how widely it reached, and how reliably it ran.</p>
      </section>
      <section class="ps-box">
        <h2>Research questions</h2>
        <div class="ps-qgroup" style="--c: var(--blue)"><strong>Busier</strong>
          <ul>
            <li>How did traffic and capacity change from 2015 to 2025, and how did they recover against 2019?</li>
            <li>Which airports and carriers lead in passengers, freight, mail and payload?</li>
            <li>How does traffic compare with state population, and does Georgia stand out?</li>
          </ul>
        </div>
        <div class="ps-qgroup" style="--c: var(--teal)"><strong>Wider</strong>
          <ul>
            <li>How did nonstop routes change, and which airports gained or lost destinations?</li>
            <li>Did small airports and major hubs follow different trends?</li>
            <li>Where do seats and destinations suggest a capacity–connectivity mismatch?</li>
          </ul>
        </div>
        <div class="ps-qgroup" style="--c: var(--red)"><strong>Later</strong>
          <ul>
            <li>Did punctuality keep pace with traffic, and which airports are most delay-prone?</li>
          </ul>
        </div>
      </section>
      <section class="ps-box ps-grow">
        <h2>Data and methods</h2>
        <dl class="ps-methods">
          <div><dt>Traffic and routes</dt><dd>BTS T-100 Domestic Segment, scheduled passenger service, 2015–2025. Airport leaders include all service classes. Recovery is indexed to 2019.</dd></div>
          <div><dt>Nonstop route</dt><dd>An origin–destination pair with at least 52 flights in the year.</dd></div>
          <div><dt>Traffic per resident</dt><dd>Departing passenger segments (one flight leg each) divided by the state’s Census population for the same year.</dd></div>
          <div><dt>On-time performance</dt><dd>BTS Reporting Carrier On-Time data, 2018 vs. 2025, at busy airports whose on-time reports cover at least half of their T-100 flights in both years. On time means less than 15 minutes late.</dd></div>
        </dl>
      </section>
    </aside>

    <main class="ps-story" aria-label="Findings">
      <div class="ps-act ps-busier">
        <section class="ps-panel ps-lead">
          <div class="ps-head"><span class="ps-label">Passenger recovery</span><h3><a href="./passenger-recovery">Busier</a></h3></div>
          <div class="ps-stat"><strong>+${d3.format(".1%")(y2025.passengers / y2019.passengers - 1)}</strong>
            <span>more passengers than 2019<small>on ${d3.format(".1%")(1 - y2025.departures_performed / y2019.departures_performed)} fewer flights in 2025</small></span></div>
          <div class="ps-split" style="grid-template-columns: minmax(0, 1fr) 236px">
            ${fig(size => recoveryChart(recovery, size))}
            <div class="ps-text">
              <p class="ps-matters ps-push"><b>Why it matters.</b> Average seats per departure rose from ${seatsPerFlight(y2019)} to ${seatsPerFlight(y2025)}. That helped airlines carry ${round((y2025.passengers - y2019.passengers) / 1e6, 1)} million more passenger segments on about ${round(y2019.departures_performed - y2025.departures_performed, 10000)} fewer departures than in 2019.</p>
            </div>
          </div>
        </section>
        <section class="ps-panel">
          <div class="ps-head"><p class="ps-bridge">Who carries that traffic depends on what you count.</p>
            <span class="ps-label">Airport leaders, 2025</span><h3><a href="./airport-carrier-rankings">Leaders specialize</a></h3></div>
          <table class="ps-leaders" aria-label="Leading airports in 2025 by passengers, freight, mail and payload">
            <thead><tr><th scope="col">Measure</th><th scope="col">Leader</th><th scope="col">Total</th></tr></thead>
            <tbody>${leaders}</tbody>
          </table>
          <p>Carriers: ${carrierLead("passengers")} (passengers, payload), ${carrierLead("freight_lb")} (freight), ${carrierLead("mail_lb")} (mail).</p>
          <p class="ps-matters ps-push"><b>Why it matters.</b> Anchorage and Louisville are cargo hubs. One total hides what an airport is for.</p>
        </section>
        <section class="ps-panel">
          <div class="ps-head"><p class="ps-bridge">Divide by population, and the leaders change again.</p>
            <span class="ps-label">Traffic and population, 2025</span><h3><a href="./traffic-vs-population">Totals mislead until population enters</a></h3></div>
          <div class="ps-split" style="grid-template-columns: 320px minmax(0, 1fr)">
            <div class="ps-text">
              <p>Big states lead on totals. Per resident, California falls <strong>${stateFall("CA")}</strong> places, New York <strong>${stateFall("NY")}</strong> and Texas <strong>${stateFall("TX")}</strong>.</p>
              <p>Georgia holds: #${volumeRank.get("GA")}, then #${residentRank.get("GA")}.</p>
              <p class="ps-matters ps-push"><b>Why it matters.</b> The measure counts visitors and connecting passengers too, so airports in Hawaii, Alaska and Georgia handle far more than population suggests.</p>
            </div>
            ${fig(size => statesBeforeAfter(states, size))}
          </div>
        </section>
      </div>

      <p class="ps-turn"><b>Busier → Wider</b> More people are flying. How many places can they reach?</p>

      <div class="ps-act ps-wider">
        <section class="ps-panel ps-lead">
          <div class="ps-head"><span class="ps-label">Nonstop routes</span><h3><a href="./nonstop-routes">Wider</a></h3></div>
          <div class="ps-stat"><strong>+${d3.format(".0%")(r2025.active_nonstop_routes / r2015.active_nonstop_routes - 1)}</strong>
            <span>more nonstop routes<small>2025 vs. 2015</small></span></div>
          <div class="ps-split" style="grid-template-columns: 200px minmax(0, 1fr)">
            ${fig(size => routesChart(routes, size))}
            <div class="ps-text">
              <p><strong>${int(r2025.active_nonstop_routes - r2015.active_nonstop_routes)}</strong> routes added.</p>
              <p class="ps-caption">A route counts once it has at least 52 flights in the year.</p>
              <p class="ps-matters ps-push"><b>Why it matters.</b> Each new nonstop saves travelers a connection and its risk of a missed flight.</p>
            </div>
          </div>
        </section>
        <section class="ps-panel">
          <div class="ps-head"><p class="ps-bridge">The new routes did not all start at the old giants.</p>
            <span class="ps-label">Hubs and smaller airports</span><h3><a href="./hubs-vs-small-airports">Growth spread past the old hubs</a></h3></div>
          <p>Places like Nashville grew, so the 2015 large hubs lost <strong>${one(-largeHubs.share_change_from_2015_pp)} points</strong> of share.</p>
          ${fig(size => hubShareChart(fixedHubs, size))}
          <p class="ps-caption">Groups keep their 2015 airports. Regrouped each year, the large-hub share held steady (${d3.format("+.1f")(largeHubsAnnual.share_change_from_2015_pp)}).</p>
          <p class="ps-matters"><b>Why it matters.</b> Mid-size airports now carry growth they were not built for.</p>
        </section>
        <section class="ps-panel ps-example">
          <div class="ps-head"><p class="ps-bridge">Nashville shows what that growth looks like.</p>
            <span class="ps-label">Example: Nashville, 2015 → 2025</span><h3><a href="./nonstop-routes">From ${bnaCount(["kept", "dropped"])} to ${bnaCount(["kept", "new"])} nonstop destinations</a></h3></div>
          <div class="ps-split" style="grid-template-columns: 250px minmax(0, 1fr)">
            <div class="ps-chips">
              <div class="ps-chip" style="--c: var(--blue)"><b>Busier</b><strong>${millions(bna(2015).passengers)} → ${millions(bna(2025).passengers)}</strong><span>passengers; ${bnaTier(2015)} hub → ${bnaTier(2025)} hub</span></div>
              <div class="ps-chip" style="--c: var(--teal)"><b>Wider</b><strong>+${bnaCount(["new"])} new</strong><span>destinations, ${bnaCount(["dropped"])} dropped</span></div>
              <div class="ps-chip" style="--c: var(--red)"><b>Later</b><strong>${one(bnaOnTime.on_time_rate_pct_2018)}% → ${one(bnaOnTime.on_time_rate_pct_2025)}%</strong><span>arrived on time, 2018 → 2025</span></div>
            </div>
            ${fig(size => nashvilleMap(bnaRoutes, lower48, size))}
          </div>
        </section>
        <section class="ps-panel">
          <div class="ps-head"><p class="ps-bridge">But seats alone do not make a network.</p>
            <span class="ps-label">Capacity and connectivity</span><h3><a href="./capacity-vs-connectivity">Same seats, far fewer places</a></h3></div>
          <p>Hilo, Hawaii offered <strong>${int(hilo.seats)}</strong> departing seats in 2025 but flew nonstop to only <strong>${hilo.nonstop_destinations}</strong> places. Airports with about as many seats flew to a median of <strong>${d3.median(hiloPeers, d => d.nonstop_destinations)}</strong>.</p>
          ${fig(size => seatPeers(seats, size))}
          <p class="ps-caption">Each dot is one of the ${hiloPeers.length} U.S. airports with about as many seats as Hilo (${d3.format(".2")(hilo.seats * 0.8 / 1e6)}–${d3.format(".2")(hilo.seats * 1.25 / 1e6)} million) in 2025.</p>
          <p class="ps-matters"><b>Why it matters.</b> Seat counts overstate how connected an airport is: ${d3.format(".0%")(hiloTopShare)} of Hilo’s passengers flew to ${hiloTopName}, so one route is its link to everywhere else.</p>
        </section>
      </div>

      <p class="ps-turn"><b>Wider → Later</b> The network added nonstop routes. Did flights arrive on time more often?</p>

      <div class="ps-act ps-later">
        <section class="ps-panel ps-lead">
          <div class="ps-split" style="grid-template-columns: 420px minmax(0, 1fr)">
            <div class="ps-text">
              <div class="ps-head"><span class="ps-label">On-time performance</span><h3><a href="./on-time-performance">Later</a></h3></div>
              <div class="ps-stat"><strong>${d3.format(".0%")(declines / busy.length)}</strong>
                <span>of ${busy.length} busy airports arrive on time less often than in 2018</span></div>
              <p>Typical drop: <strong>${d3.format(".1f")(-medianChange)} points</strong> (${Math.round(typical2018)}% → ${Math.round(typical2018) - Math.round(-medianChange)}% on time), even where flights were cut.</p>
              <p class="ps-matters ps-push"><b>Why it matters.</b> That is ${round(extraLate, 5000)} more late flights a year, about ${Math.round(extraLate * passengersPerFlight / 1e6)} million late passengers (est.).</p>
            </div>
            ${fig(size => onTimeScatter(busy, size))}
          </div>
        </section>
        <section class="ps-panel">
          <div class="ps-head"><p class="ps-bridge">So what made flights later?</p>
            <span class="ps-label">Delay causes, 2018 → 2025</span><h3><a href="./on-time-performance">Airline-side delays grew most</a></h3></div>
          <div class="ps-split" style="grid-template-columns: 430px minmax(0, 1fr)">
            <div class="ps-text">
              <p>Delay per arriving flight rose from ${one(delayPerFlight(2018))} to <strong>${one(delayPerFlight(2025))} minutes</strong>; airlines and late incoming aircraft added <strong>${d3.format(".0%")(addedAirline / addedTotal)}</strong> of the rise, as at <strong>${airlineLedAirports} of ${busy.length}</strong> busy airports.</p>
              <p class="ps-note"><b>Newark is the exception:</b> air traffic caused ${one(ewr.nas_min_per_flight)} of its ${one(ewr.delay_min_per_flight)} minutes, worst in ${ewrMonth} (runway closure, radar outages).</p>
              <p class="ps-matters ps-push"><b>Why it matters.</b> Airlines can act on most of it: crews, spares, turnaround time.</p>
            </div>
            <div class="ps-figcol">
              ${fig(size => delayCauses(delayMinutes, size))}
              <p class="ps-caption">Average delay minutes per arriving flight, by cause as airlines report it to BTS; security delay is near zero. Newark events: FAA, 2025.</p>
            </div>
          </div>
        </section>
      </div>
    </main>

    <aside class="ps-rail" aria-label="Conclusion">
      <section class="ps-box">
        <h2>Conclusion</h2>
        <p class="ps-takeaway">More capacity. Wider reach. Lower punctuality.</p>
        <p>Air travel came back busier and reaches more places nonstop, but it runs late more often. <strong>Passenger totals alone hide both shifts</strong>, so capacity, reach and reliability have to be judged together.</p>
        <div class="ps-who">
          <div style="--c: var(--blue)"><b>Travelers</b>More nonstop choices, but a higher chance of arriving late, and each late flight carries more people.</div>
          <div style="--c: var(--teal)"><b>Growing airports</b>Places like Nashville now carry hub-sized traffic on facilities that were not built as hubs.</div>
          <div style="--c: var(--red)"><b>Airlines</b>Most of the added delay was their own or carried over from a late plane, so crews, spares and turnaround time matter most.</div>
        </div>
      </section>
      <section class="ps-box ps-grow">
        <h2>For planners</h2>
        <ul class="ps-actions">
          <li><strong>Plan beyond the big hubs.</strong> Review gate and terminal capacity at fast-growing airports.</li>
          <li><strong>Protect turnaround time.</strong> Leave enough time between flights that one late plane does not delay the next.</li>
          <li><strong>Measure reach, not just seats.</strong> Count the places an airport’s seats connect to.</li>
          <li><strong>Report punctuality with growth.</strong> A route is only as useful as it is reliable.</li>
        </ul>
      </section>
      <section class="ps-box">
        <a class="ps-qr" href="./">
          <img src=${qrUrl} alt="QR code for the interactive dashboard">
          <span><strong>Explore it yourself</strong>Scan for the interactive dashboard with every chart, airport details and regional views.</span>
        </a>
      </section>
    </aside>
  </div>

  <footer class="ps-footer">
    <p><strong>Sources</strong> · BTS T-100 Domestic Segment, BTS Reporting Carrier On-Time Performance, U.S. Census state population estimates, OurAirports (map coordinates), and FAA statements on Newark (2025).</p>
    <p><strong>AI disclosure</strong> · OpenAI Codex and Claude Code helped edit the copy, build the layout and charts, and check figures against the dashboard data. The team developed the questions, analysis and dashboard views.</p>
    <p><strong>Workload</strong> · Joe collected the data, built the EDA notebook, developed the rankings, recovery and population analyses and the first capacity view, and deployed the site. Ronak built the pipeline, developed the routes, hubs and on-time analyses, aligned the capacity view’s route rule, and led the redesign and summary. Both developed the questions, reviewed the pages and wrote the reports.</p>
  </footer>
</article>`;

// On screen, scale the sheet to the window's width.
const stage = html`<div class="ps-stage">${sheet}</div>`;
new ResizeObserver(() => {
  const scale = stage.clientWidth / 3456;
  sheet.style.transform = `scale(${scale})`;
  stage.style.height = `${2304 * scale}px`;
}).observe(stage);

printButton.onclick = async () => {
  printButton.disabled = true;
  printStatus.hidden = true;
  try {
    await Promise.all([document.fonts.ready, sheet.querySelector(".ps-qr img").decode(), chartsDrawn()]);
    window.print();
  } catch {
    printStatus.textContent = "The QR code or a chart did not load. Reload the poster before printing.";
    printStatus.hidden = false;
  } finally {
    printButton.disabled = false;
  }
};
display(stage);
```
