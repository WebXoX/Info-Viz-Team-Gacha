---
title: Poster
toc: false
header: null
footer: null
---

<style>
  .poster-sheet {
    --poster-navy: #17365d;
    --poster-ink: #172b40;
    --poster-muted: #526174;
    --poster-blue: #245b98;
    --poster-teal: #08766e;
    --poster-red: #b33e2e;
    --poster-purple: #57068c;
    --poster-rule: #cdd5df;
    --poster-paper: #f5f7fa;
    --poster-panel: #e8edf4;
    --viz-ink: var(--poster-ink);
    --viz-ink-2: var(--poster-muted);
    --viz-muted: var(--poster-muted);
    --viz-axis: #94a6b9;
    --viz-grid: #dce4ec;
    --viz-surface: white;
    --viz-s1: var(--poster-blue);
    --viz-s2: var(--poster-red);
    --viz-s3: var(--poster-teal);
    --viz-s4: #70478e;
    --viz-wash: #f8e6e2;
    --viz-tip-bg: white;
    color: var(--poster-ink);
    color-scheme: light;
    background: var(--poster-paper);
    font: 15px/1.34 system-ui, sans-serif;
  }

  .poster {
    display: grid; gap: 1em; min-height: 100svh;
    padding: 1.15em; box-sizing: border-box;
  }
  #observablehq-main .poster :is(h1, h2, h3, p) {
    color: inherit; max-width: none; margin: 0; padding: 0; border: 0;
  }
  #observablehq-main .poster p { line-height: 1.29; }
  #observablehq-main .poster h1 {
    color: var(--poster-navy);
    font: 700 clamp(2.65rem, 5.5vw, 6.2rem)/.93 Georgia, serif;
    letter-spacing: -.044em;
  }
  #observablehq-main .poster h2 {
    color: var(--poster-navy); font: 800 .88em/1.15 system-ui, sans-serif;
    letter-spacing: .09em; text-transform: uppercase;
  }
  #observablehq-main .poster h3 {
    color: var(--poster-navy); font: 700 1.43em/1.03 Georgia, serif;
  }
  #observablehq-main .poster a { color: var(--poster-navy); }
  #observablehq-main .poster h3 a { color: inherit; }
  #observablehq-main .poster a:focus-visible { outline-color: var(--poster-purple); }

  .poster-header {
    display: flex; justify-content: space-between; align-items: end; gap: 1.4em;
    padding-bottom: .7em; border-bottom: 2px solid var(--poster-navy);
  }
  .poster-masthead, .poster-byline { display: grid; gap: .31em; }
  #observablehq-main .poster .poster-subtitle { font: 700 1.65em/1.08 Georgia, serif; }
  #observablehq-main .poster .poster-deck { font-size: .98em; color: var(--poster-muted); }
  .poster-byline { justify-items: end; gap: .75em; }
  .poster-authors {
    display: grid; gap: .22em; border-left: 1px solid var(--poster-rule);
    padding-inline-start: .8em; font-size: .91em;
  }
  .poster-authors span { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 .4em; }
  .poster-authors a { font-size: .9em; }
  .poster-label {
    display: block; color: var(--panel-accent, var(--poster-navy));
    font-size: .79em; font-weight: 800; letter-spacing: .07em; text-transform: uppercase;
  }
  .poster-masthead .poster-label { color: var(--poster-purple); }

  .poster-story {
    display: grid; grid-template-columns: minmax(145px, 15fr) minmax(0, 70fr) minmax(145px, 15fr); gap: .68em;
  }
  .poster-findings, .poster-rail, .poster-grid { display: grid; gap: .65em; min-width: 0; }
  .poster-rail { align-content: start; align-self: start; font-size: .91em; }
  .poster-findings { grid-template-rows: auto auto auto; }
  #observablehq-main #poster-findings-title {
    display: flex; align-items: center; gap: .7em;
    font-size: .98em; color: var(--poster-navy);
  }
  #poster-findings-title::after { content: ""; flex: 1; border-top: 1px solid var(--poster-rule); }
  .poster-grid-primary { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .poster-grid-support {
    grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0;
    border-block: 1px solid var(--poster-rule); background: white;
  }

  .poster-panel, .poster-context {
    display: flex; flex-direction: column; min-width: 0; gap: .44em;
    padding: .71em; border-radius: .48em; border: 1px solid var(--poster-rule);
  }
  .poster-panel { background: white; }
  .poster-grid-support > .poster-panel { border: 0; border-radius: 0; }
  .poster-grid-support > .poster-panel + .poster-panel { border-inline-start: 1px solid var(--poster-rule); }
  .poster-primary { border-top: .28em solid var(--panel-accent); }
  #observablehq-main .poster-primary h3 { font-size: 2.05em; }
  .poster-big { --panel-accent: var(--poster-blue); }
  .poster-wide { --panel-accent: var(--poster-teal); --viz-s1: var(--poster-teal); }
  .poster-late { --panel-accent: var(--poster-red); --viz-s1: var(--poster-red); }
  .poster-stat {
    display: flex; flex-wrap: wrap; align-items: center; gap: .12em .4em;
    color: var(--panel-accent);
  }
  .poster-stat strong {
    font: 700 3.65em/.91 Georgia, serif; letter-spacing: -.052em; white-space: nowrap;
  }
  .poster-stat span {
    color: var(--poster-ink); font-weight: 650; line-height: 1.14;
  }
  .poster-stat span small { display: block; font-size: .86em; font-weight: 450; color: var(--poster-muted); }
  #observablehq-main .poster .poster-insight { font-size: .85em; }
  .poster-primary .poster-insight { padding-top: .34em !important; border-top: 1px solid var(--poster-rule) !important; }
  .poster-table { margin: 0; width: 100%; max-width: none; font: inherit; font-size: .86em; font-variant-numeric: tabular-nums; }
  .poster-table :is(th, td) {
    color: var(--poster-ink); padding: .25em .12em; border-bottom: 1px solid var(--poster-rule); text-align: left;
  }
  .poster-table :is(th, td):last-child { text-align: right; white-space: nowrap; }

  .poster-figure { display: flex; flex: 1 1 auto; flex-direction: column; min-width: 0; margin: 0; max-width: none; }
  .poster-figure > svg, .poster-figure .viz-chart > svg { display: block; width: 100%; height: auto; max-width: none; }
  .poster-figure svg { font: 14px system-ui, sans-serif; }
  .poster figcaption {
    color: var(--poster-muted); font: .79em/1.22 system-ui, sans-serif; margin-top: .18em;
  }
  .poster-legend { display: flex; flex-wrap: wrap; gap: .17em .6em; }
  .poster-legend span { display: inline-flex; align-items: center; gap: .22em; }
  .poster-legend svg { width: 1.5em; height: .6em; }

  .poster-context { background: var(--poster-panel); }
  #observablehq-main .poster-context :is(ol, ul) { margin: 0; padding-inline-start: 1.2em; }
  #observablehq-main .poster-context li { margin-block: .25em; line-height: 1.23; }
  #observablehq-main .poster-planners li + li { margin-top: .58em; }
  .poster-context li::marker { color: var(--poster-navy); font-weight: 700; }
  .poster-detail-list { display: grid; gap: .45em; margin: 0; }
  .poster-detail-list dt { font-weight: 750; }
  .poster-detail-list dd { margin: .1em 0 0; font-size: .92em; line-height: 1.25; }
  #observablehq-main .poster .poster-takeaway { color: var(--poster-navy); font: 700 1.53em/1.04 Georgia, serif; }
  .poster-qr { display: flex; align-items: center; gap: .55em; font-size: .88em; }
  .poster-qr span { display: grid; gap: .22em; color: var(--poster-ink); }
  .poster-qr strong { font: 700 1.35em/1.06 Georgia, serif; }
  .poster-qr img { width: min(42%, 6em); height: auto; flex-shrink: 0; }
  .poster-footer {
    display: grid; grid-template-columns: .9fr 1.28fr 1fr; gap: .95em;
    padding-top: .55em; border-top: 1px solid var(--poster-rule); font-size: .83em;
  }
  .poster-footer strong { color: var(--poster-navy); }
  .poster-actions button {
    border: 1px solid var(--poster-rule); border-radius: .35em;
    background: white; color: var(--poster-purple); padding: .4em .65em; font: 700 .8em system-ui, sans-serif; cursor: pointer;
  }
  .poster-actions button:disabled { opacity: .65; cursor: wait; }
  .poster-print-status { font-size: .8em; color: var(--poster-red); }

  @media screen {
    html:has(.poster) { --observablehq-max-width: 100%; }
    body:has(.poster) :is(#observablehq-center, #observablehq-main, .observablehq--block) { margin: 0; }
  }
  @media print {
    .poster { grid-template-rows: auto minmax(0, 1fr) auto; }
    .poster-story, .poster-findings, .poster-grid, .poster-panel, .poster-figure { min-height: 0; }
    .poster-findings { grid-template-rows: auto minmax(0, 1.2fr) minmax(0, 1fr); }
    .poster-figure > svg, .poster-figure .viz-chart { flex: 1 1 0; min-height: 0; }
    .poster-figure > svg, .poster-figure .viz-chart > svg { height: 100%; }
  }
  @media screen and (min-width: 1101px) {
    .poster-sheet { font-size: clamp(12px, .95vw, 17px); }
    .poster-primary .poster-figure > svg, .poster-primary .poster-figure .viz-chart > svg {
      height: clamp(170px, 15vw, 280px);
    }
    .poster-grid-support .poster-table td:last-child { white-space: normal; }
  }
  @media screen and (max-width: 1100px) {
    .poster-story { grid-template-columns: minmax(0, 1fr); }
    .poster-rail { grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: start; }
    .poster-grid-support { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .poster-grid-support > .poster-panel:nth-child(odd) { border-inline-start: 0; }
    .poster-grid-support > .poster-panel:nth-child(n+3) { border-top: 1px solid var(--poster-rule); }
  }
  @media screen and (max-width: 720px) {
    .poster-header { display: grid; gap: .7em; }
    .poster-byline { justify-items: start; }
    .poster-authors { border: 0; padding: 0; }
    .poster-rail, .poster-grid, .poster-footer { grid-template-columns: minmax(0, 1fr); }
    .poster-grid-support > .poster-panel + .poster-panel { border: 0; border-top: 1px solid var(--poster-rule); }
    .poster-qr img { width: 5em; }
  }
  @page { size: 36in 24in; margin: 0; }
  @media print {
    .poster-actions, .poster .viz-tip { display: none !important; }
    html, body, #observablehq-center, #observablehq-main, #observablehq-main .observablehq--block {
      margin: 0 !important; padding: 0 !important; max-width: none !important;
    }
    .poster-sheet { font-size: 20pt; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
    .poster { width: 36in; height: 23.95in; padding: .46in; gap: .24in; }
    #observablehq-main .poster h1 { font-size: 88pt; }
    .poster-story, .poster-findings, .poster-rail { gap: .19in; }
    .poster-grid-primary { gap: .19in; }
    .poster-rail { font-size: 18pt; }
    .poster-panel, .poster-context { padding: .17in; gap: .11in; }
    .poster-footer { font-size: 15.5pt; gap: .21in; }
    .poster-qr img { width: 1.62in; }
  }
</style>

```js
import * as d3 from "npm:d3";
import {recoveryChart, recoverySeries, posterRoutesTrend, posterPaceScatter, stateRankChart, posterHubShare, seatChart} from "./components/poster-charts.js";
import {TIERS, groupYears} from "./components/q5-charts.js";

const [recovery, routes, onTime, rankings, states, tiers, seats] = await Promise.all([
  FileAttachment("./data/q2_national_year_F.csv").csv({typed: true}),
  FileAttachment("./data/q4_national_year.csv").csv({typed: true}),
  FileAttachment("./data/q6_airport_change.csv").csv({typed: true}),
  FileAttachment("./data/q1_airports_year_all_classes.csv").csv({typed: true}),
  FileAttachment("./data/q3_state_year.csv").csv({typed: true}),
  FileAttachment("./data/q5_airport_year_tier.csv").csv({typed: true}),
  FileAttachment("./data/q7_airport_year_exploratory.csv").csv({typed: true})
]);
const qrUrl = await FileAttachment("./poster-qr.png").url();
const busy = onTime.filter(d => d.included === true || d.included === "True");
const fixedHubs = groupYears(tiers, "fixed");
const baseline = recovery.find(d => d.year === 2019);
const latestTraffic = recovery.find(d => d.year === 2025);
const firstRoutes = routes.find(d => d.year === 2015);
const latestRoutes = routes.find(d => d.year === 2025);
const hilo = seats.find(d => d.year === 2025 && d.airport === "ITO");
const largeHubs = fixedHubs.find(d => d.year === 2025 && d.series === TIERS[0]);
const georgia = states.find(d => d.year === 2025 && d.state === "GA");
const int = d3.format(",d");
const decimal = d3.format(".1f");
const signedPercent = d3.format("+.1%");
const medianChange = d3.median(busy, d => d.on_time_change_pp);
const declineCount = busy.filter(d => d.on_time_change_pp < 0).length;
const seatsPerDeparture = d => decimal(d.seats / d.departures_performed);

const leaderRows = [
  ["Passengers", "passengers", "segments"],
  ["Freight", "freight_lb", "lb"],
  ["Mail", "mail_lb", "lb"],
  ["Estimated payload", "estimated_payload_carried_lb", "lb"]
].map(([label, metric, unit]) => {
  const row = rankings.find(d => d.year === 2025 && d[`${metric}_rank`] === 1);
  return html`<tr><th scope="row">${label}</th><td>${row.airport}</td><td>${d3.format(".3~s")(row[metric]).replace("G", "B")} ${unit}</td></tr>`;
});
const recoveryLegend = recoverySeries.map(({label, color, dash}) => html`<span>
  ${svg`<svg viewBox="0 0 26 8" aria-hidden="true"><path d="M0 4H26" stroke=${color} stroke-width="2" stroke-dasharray=${dash ?? null}></path></svg>`}
  ${label}
</span>`);

const printButton = html`<button type="button">Print poster</button>`;
const printStatus = html`<span class="poster-print-status" role="status" hidden></span>`;
const page = html`<div class="poster-sheet">
  <article class="poster" aria-labelledby="poster-title">
    <header class="poster-header">
      <div class="poster-masthead">
        <span class="poster-label">Team 8 Gacha · Information Visualization · New York University</span>
        <h1 id="poster-title">Bigger, wider, later</h1>
        <p class="poster-subtitle">U.S. domestic aviation, 2015–2025</p>
        <p class="poster-deck">Passenger traffic recovered on fewer flights, the domestic network expanded, and punctuality declined across most busy airports.</p>
      </div>
      <div class="poster-byline">
        <div class="poster-actions">${printStatus} ${printButton}</div>
        <div class="poster-authors" aria-label="Authors and contact information">
          <span><strong>Ronak Pradhan</strong> <a href="mailto:rp4803@nyu.edu">rp4803@nyu.edu</a></span>
          <span><strong>Joe Perinchery</strong> <a href="mailto:jp8276@nyu.edu">jp8276@nyu.edu</a></span>
        </div>
      </div>
    </header>

    <div class="poster-story">
      <aside class="poster-rail" aria-label="Research context">
        <section class="poster-context">
          <h2>Research problem</h2>
          <p>The 2020 collapse disrupted domestic aviation. Planners need to know how much service recovered, how widely it reached, and how reliably it ran.</p>
        </section>
        <section class="poster-context">
          <h2>Research questions</h2>
          <ol>
            <li>Which airports and carriers lead in passengers, freight, mail, and estimated payload, and how do ranks differ?</li>
            <li>How did scheduled traffic and capacity change in 2015–2025, and how did states and airports recover relative to 2019?</li>
            <li>How does departing passenger traffic compare with state population, and does Georgia stand out?</li>
            <li>How did nonstop routes change since 2015, and which airports gained or lost the most destinations?</li>
            <li>Did small airports and major hubs follow different trends, and did traffic concentrate at the busiest airports?</li>
            <li>Did punctuality keep pace with traffic, and which airports and carriers are most delay-prone, when, and why?</li>
            <li>Where do seats and nonstop destinations suggest a capacity–connectivity mismatch?</li>
          </ol>
        </section>
        <section class="poster-context">
          <h2>Data and methods</h2>
          <dl class="poster-detail-list">
            <div><dt>Traffic and routes</dt><dd>BTS T-100 scheduled Class F service, 2015–2025. Q1 includes all reported classes. Recovery is indexed to 2019.</dd></div>
            <div><dt>Traffic per resident</dt><dd>Departing passenger segments divided by each state’s same-year Census population.</dd></div>
            <div><dt>On-time performance</dt><dd>Compare 2018 with 2025 at busy airports where valid reporting-carrier arrivals reached 50% of T-100 departures in both years. On time means less than 15 minutes late.</dd></div>
          </dl>
        </section>
      </aside>

      <section class="poster-findings" aria-labelledby="poster-findings-title">
        <h2 id="poster-findings-title">Findings</h2>
        <div class="poster-grid poster-grid-primary">
          <section class="poster-panel poster-primary poster-big">
            <span class="poster-label">Q2 · Passenger recovery</span>
            <h3><a href="./passenger-recovery">Bigger</a></h3>
            <div class="poster-stat">
              <strong>${signedPercent(latestTraffic.passengers / baseline.passengers - 1)}</strong>
              <span>passenger segments<small>2025 vs. 2019</small></span>
            </div>
            <p>Performed departures fell <strong>${d3.format(".1%")(1 - latestTraffic.departures_performed / baseline.departures_performed)}</strong>.</p>
            <figure class="poster-figure">${recoveryChart(recovery)}
              <figcaption class="poster-legend">${recoveryLegend}</figcaption>
            </figure>
            <p class="poster-insight"><strong>More seats per flight.</strong> Seats per departure rose from ${seatsPerDeparture(baseline)} to ${seatsPerDeparture(latestTraffic)}, helping explain how traffic recovered on fewer flights.</p>
          </section>
          <section class="poster-panel poster-primary poster-wide">
            <span class="poster-label">Q4 · Nonstop routes</span>
            <h3><a href="./nonstop-routes">Wider</a></h3>
            <div class="poster-stat">
              <strong>${d3.format("+.0%")(latestRoutes.active_nonstop_routes / firstRoutes.active_nonstop_routes - 1)}</strong>
              <span>active nonstop routes<small>2025 vs. 2015</small></span>
            </div>
            <p>From <strong>${int(firstRoutes.active_nonstop_routes)}</strong> in 2015 to <strong>${int(latestRoutes.active_nonstop_routes)}</strong> in 2025.</p>
            <figure class="poster-figure">${posterRoutesTrend(routes)}
              <figcaption>Active one-way routes had at least 52 performed departures that year.</figcaption>
            </figure>
            <p class="poster-insight"><strong>More places reached nonstop.</strong> The network grew beyond its 2015 reach. Nashville added 52 destinations.</p>
          </section>
          <section class="poster-panel poster-primary poster-late">
            <span class="poster-label">Q6 · On-time performance</span>
            <h3><a href="./on-time-performance">Later</a></h3>
            <div class="poster-stat">
              <strong>${declineCount} of ${busy.length}</strong>
              <span>busy airports<small>2025 vs. 2018</small></span>
            </div>
            <p>On-time arrival rates fell at most airports studied.</p>
            <figure class="poster-figure">${posterPaceScatter(busy)}
              <figcaption>Median change · <strong>${decimal(medianChange)} percentage points</strong>. Shading marks a decline.</figcaption>
            </figure>
            <p class="poster-insight"><strong>Track reliability separately.</strong> Rates fell at airports that added departures and at airports that cut them. In the separate 2025 delay analysis, late incoming aircraft was the leading reported category at 59 of 72 busy airports.</p>
          </section>
        </div>

        <div class="poster-grid poster-grid-support">
          <section class="poster-panel">
            <span class="poster-label">Q1 · Rankings</span>
            <h3><a href="./airport-carrier-rankings">Leaders specialize</a></h3>
            <table class="poster-table" aria-label="2025 airport traffic leaders and totals">
              <thead><tr><th scope="col">Traffic</th><th scope="col">Leader</th><th scope="col">Total</th></tr></thead>
              <tbody>${leaderRows}</tbody>
            </table>
            <p class="poster-insight">Southwest led carriers in passengers and payload, FedEx in freight, and UPS in mail. Estimated payload adds 200 lb per passenger segment to freight and mail.</p>
          </section>
          <section class="poster-panel">
            <span class="poster-label">Q3 · Traffic and population</span>
            <h3><a href="./traffic-vs-population">Population changes rank</a></h3>
            <p>California led by volume, Hawaii led per resident, and Georgia ranked fifth at <strong>${d3.format(".2f")(georgia.departing_segments_per_resident)}</strong>.</p>
            <figure class="poster-figure">${stateRankChart(states)}
              <figcaption>Departing passenger segments per resident, 2025.</figcaption>
            </figure>
            <p class="poster-insight">Visitors and connections contribute to airport activity. Resident flight frequency would require itinerary data.</p>
          </section>
          <section class="poster-panel">
            <span class="poster-label">Q5 · Hubs and small airports</span>
            <h3><a href="./hubs-vs-small-airports">Growth spread past old hubs</a></h3>
            <p>Original large hubs lost <strong>${decimal(Math.abs(largeHubs.share_change_from_2015_pp))} percentage points</strong> of passenger share.</p>
            <figure class="poster-figure">${posterHubShare(fixedHubs)}
              <figcaption>Airport groups stay fixed at their 2015 membership.</figcaption>
            </figure>
            <p class="poster-insight">Following the same airports reveals a shift that annual regrouping can hide.</p>
          </section>
          <section class="poster-panel">
            <span class="poster-label">Q7 · Capacity and connectivity</span>
            <h3><a href="./capacity-vs-connectivity">Many seats, few destinations</a></h3>
            <p>Hilo had <strong>${int(hilo.seats)} departing seats</strong> and <strong>${hilo.nonstop_destinations} active destinations</strong> in 2025.</p>
            <figure class="poster-figure">${seatChart(seats)}
              <figcaption>Airport totals, 2025. Both scales are logarithmic.</figcaption>
            </figure>
            <p class="poster-insight">Available seats measure capacity. Destination counts measure nonstop reach.</p>
          </section>
        </div>
      </section>

      <aside class="poster-rail" aria-label="Conclusion and planning implications">
        <section class="poster-context">
          <h2>Conclusion</h2>
          <p class="poster-takeaway">More capacity. Wider reach. Lower punctuality.</p>
          <p>Domestic aviation recovered and expanded while punctuality fell at most qualifying busy airports. Evaluate service capacity, connectivity, and reliability together.</p>
        </section>
        <section class="poster-context poster-planners">
          <h2>For planners</h2>
          <ul>
            <li><strong>Watch expanding airports.</strong> Review gate and terminal capacity where nonstop service grew.</li>
            <li><strong>Review turnaround time.</strong> Where punctuality fell, check how much time schedules allow between flights.</li>
            <li><strong>Check demand before adding routes.</strong> Where many seats serve few destinations, examine demand and frequency.</li>
          </ul>
        </section>
        <section class="poster-context">
          <a class="poster-qr" href="./">
            <img src=${qrUrl} alt="QR code for the dashboard homepage">
            <span><strong>Explore it yourself</strong>Scan for the interactive dashboard with all charts, airport details, and regional views.</span>
          </a>
        </section>
      </aside>
    </div>

    <footer class="poster-footer">
      <p><strong>Sources</strong> · BTS T-100 Domestic Segment, BTS Reporting Carrier On-Time Performance, and U.S. Census state population estimates.</p>
      <p><strong>AI disclosure</strong> · OpenAI Codex helped edit the copy, assemble the layout, and check figures against the dashboard data. The team developed the questions, analysis, and dashboard views.</p>
      <p><strong>Workload</strong> · Joe collected data, built the EDA notebook, developed Q1–Q3 and initial Q7, and deployed the site. Ronak built the pipeline, developed Q4–Q6, aligned Q7’s route definition, and led the redesign and summary. Both developed the questions, reviewed the pages, and contributed to reports.</p>
    </footer>
  </article>
</div>`;

printButton.onclick = async () => {
  printButton.disabled = true;
  printStatus.hidden = true;
  try {
    await Promise.all([document.fonts.ready, page.querySelector(".poster-qr img").decode()]);
    window.print();
  } catch {
    printStatus.textContent = "The dashboard QR code did not load. Reload the poster before printing.";
    printStatus.hidden = false;
  } finally {
    printButton.disabled = false;
  }
};
display(page);
```
