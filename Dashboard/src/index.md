---
title: US Domestic Aviation, 2015-2025
toc: false
---

```js
// Team contact details: the one place to edit names, emails and LinkedIn URLs.
const AUTHORS = [
  {name: "Ronak Pradhan", email: "rp4803@nyu.edu", linkedin: "https://www.linkedin.com/in/ronak-pradhan/"},
  {name: "Joe Perinchery", email: "jp8276@nyu.edu", linkedin: "https://www.linkedin.com/in/joe-perinchery/"}
];
```

<div class="hero">
<div class="hero-text">

<p class="hero-team">Team 8 Gacha, Information Visualization, New York University</p>

# Bigger, wider, later <span>U.S. domestic aviation, 2015-2025</span>

<p class="hero-sub">How air travel inside the U.S. came back from 2020, where the growth went, and what it did to on-time arrivals.</p>

${html`<div class="authors">${AUTHORS.map((a) => html`<div class="author"><strong>${a.name}</strong><a href="mailto:${a.email}">${a.email}</a><span class="sep">|</span><a href=${a.linkedin} target="_blank" rel="noopener">LinkedIn</a></div>`)}</div>`}

<div class="hero-actions">
  <a class="btn btn-primary" href="./airport-carrier-rankings">Start with question 1</a>
  <a class="btn btn-ghost" href="#abstract">Read the abstract</a>
</div>

</div>
<div class="machine" aria-label="Our three findings, dispensed by a capsule machine">
  <svg viewBox="0 0 200 214" aria-hidden="true">
    <ellipse cx="100" cy="208" rx="62" ry="5" fill="var(--line)"/>
    <rect x="58" y="122" width="84" height="16" rx="5" fill="color-mix(in srgb, var(--accent) 75%, #000)"/>
    <circle cx="100" cy="72" r="62" fill="color-mix(in srgb, var(--accent-wash) 70%, transparent)" stroke="var(--ink)" stroke-width="3"/>
    <g stroke="var(--ink)" stroke-width="2">
      <g><circle cx="72" cy="96" r="13" fill="#fff"/><path d="M59 96a13 13 0 0 1 26 0z" fill="var(--tier-r)"/></g>
      <g><circle cx="101" cy="104" r="13" fill="#fff"/><path d="M88 104a13 13 0 0 1 26 0z" fill="var(--viz-s2)"/></g>
      <g><circle cx="129" cy="95" r="13" fill="#fff"/><path d="M116 95a13 13 0 0 1 26 0z" fill="var(--tier-ssr)"/></g>
      <g><circle cx="85" cy="72" r="13" fill="#fff"/><path d="M72 72a13 13 0 0 1 26 0z" fill="var(--tier-sr)"/></g>
      <g><circle cx="115" cy="70" r="13" fill="#fff"/><path d="M102 70a13 13 0 0 1 26 0z" fill="var(--viz-s5)"/></g>
      <g><circle cx="99" cy="44" r="13" fill="#fff"/><path d="M86 44a13 13 0 0 1 26 0z" fill="var(--tier-r)"/></g>
      <g><circle cx="132" cy="48" r="11" fill="#fff"/><path d="M121 48a11 11 0 0 1 22 0z" fill="var(--tier-sr)"/></g>
      <g><circle cx="67" cy="48" r="11" fill="#fff"/><path d="M56 48a11 11 0 0 1 22 0z" fill="var(--tier-ssr)"/></g>
    </g>
    <path d="M62 34a50 50 0 0 1 30-22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <rect x="44" y="134" width="112" height="70" rx="16" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/>
    <rect x="58" y="168" width="34" height="24" rx="8" fill="color-mix(in srgb, var(--accent) 55%, #000)" stroke="var(--ink)" stroke-width="2.5"/>
    <g class="knob" style="transform-origin: 124px 162px">
      <circle cx="124" cy="162" r="15" fill="var(--gold)" stroke="var(--ink)" stroke-width="2.5"/>
      <rect x="111" y="158.5" width="26" height="7" rx="3.5" fill="#fff" stroke="var(--ink)" stroke-width="2"/>
    </g>
    <circle cx="68" cy="152" r="4" fill="var(--gold)"/>
    <rect x="76" y="149" width="20" height="6" rx="3" fill="color-mix(in srgb, var(--accent) 55%, #000)"/>
  </svg>
  <ol class="pulls">
    <li class="pull" data-tier="r"><span class="capsule-ball" aria-hidden="true">R</span><span><strong>Bigger</strong><span class="what">Passengers at 103% of 2019, on 97% of the flights</span></span></li>
    <li class="pull" data-tier="sr"><span class="capsule-ball" aria-hidden="true">SR</span><span><strong>Wider</strong><span class="what">23% more nonstop routes than in 2015</span></span></li>
    <li class="pull" data-tier="ssr"><span class="capsule-ball" aria-hidden="true">SSR</span><span><strong>Later</strong><span class="what">On-time arrivals fell at 68 of 71 busy airports</span></span></li>
  </ol>
</div>
</div>

<div class="abstract" id="abstract">

## Abstract

U.S. domestic air travel collapsed in 2020 and has since recovered, but national totals hide where the traffic went and what it did to the system. Airline network planners, airport operators and government planners need both answers. **What we did:** we combined eleven years (2015-2025) of BTS T-100 flight-segment data, BTS on-time records and Census state populations, and built interactive D3 views that move from the national picture to states, airports, routes, airport groups and delays. **What we found:** passenger traffic passed its 2019 level in 2023 on more seats but fewer flights. The network got wider, with 23% more active nonstop routes, and growth spread beyond the 2015 large hubs to airports such as Nashville and Austin. Reliability did not keep pace: the on-time arrival rate fell at 68 of 71 busy airports, and a late incoming aircraft is the most common delay cause. **In short,** domestic flying came back bigger and wider, but later.

</div>

## Research questions

The seven questions follow the story in three parts. Each page has the charts, a short summary and the key findings; the **Menu** button at the top left opens them from anywhere.

<div class="rq-groups">
  <section class="rq-group" data-tier="r">
    <h3><span class="rarity">R</span> Traffic <small>who flies, and how much</small></h3>
    <ol class="rq-list">
      <li><a href="./airport-carrier-rankings"><span class="capsule-ball" aria-hidden="true">1</span><span class="rq-topic">Airport and carrier rankings</span><span class="rq-text">Which airports and carriers move the most passengers, freight, mail and payload, and where do their rankings disagree?</span></a></li>
      <li><a href="./passenger-recovery"><span class="capsule-ball" aria-hidden="true">2</span><span class="rq-topic">Passenger traffic recovery</span><span class="rq-text">How did traffic and capacity change nationally, by state and by airport, and how did each recover relative to 2019?</span></a></li>
      <li><a href="./traffic-vs-population"><span class="capsule-ball" aria-hidden="true">3</span><span class="rq-topic">Traffic vs. state population</span><span class="rq-text">How does passenger activity compare with state population, and does Georgia stand out?</span></a></li>
    </ol>
  </section>
  <section class="rq-group" data-tier="sr">
    <h3><span class="rarity">SR</span> Network <small>where the growth went</small></h3>
    <ol class="rq-list">
      <li><a href="./nonstop-routes"><span class="capsule-ball" aria-hidden="true">4</span><span class="rq-topic">Nonstop routes</span><span class="rq-text">How have nonstop routes changed since 2015, and which airports gained or lost the most destinations?</span></a></li>
      <li><a href="./hubs-vs-small-airports"><span class="capsule-ball" aria-hidden="true">5</span><span class="rq-topic">Hubs vs. small airports</span><span class="rq-text">Do small airports follow different trends than major hubs, and has traffic concentrated at the busiest airports?</span></a></li>
    </ol>
  </section>
  <section class="rq-group" data-tier="ssr">
    <h3><span class="rarity">SSR</span> Reliability <small>what it cost</small></h3>
    <ol class="rq-list">
      <li><a href="./on-time-performance"><span class="capsule-ball" aria-hidden="true">6</span><span class="rq-topic">On-time performance</span><span class="rq-text">Did on-time performance keep pace with traffic, and which airports and carriers are most delay-prone, when, and why?</span></a></li>
      <li><a href="./capacity-vs-connectivity"><span class="capsule-ball" aria-hidden="true">7</span><span class="rq-topic">Capacity vs. connectivity</span><span class="rq-text">Where do seat capacity and the number of nonstop destinations suggest a potential mismatch?</span></a></li>
    </ol>
  </section>
</div>

## Data

<ul class="data-list">
  <li><a href="https://www.transtats.bts.gov/DL_SelectFields.aspx?gnoyr_VQ=FIM&QO_fu146_anzr=Nv4%20Pn44vr45" target="_blank" rel="noopener"><strong>BTS T-100 Domestic Segment (U.S. carriers), 2015-2025</strong></a>: passengers, seats, departures, freight, mail and routes. Used on every page.</li>
  <li><a href="https://www.transtats.bts.gov/DL_SelectFields.aspx?gnoyr_VQ=FGJ&QO_fu146_anzr=b0-gvzr" target="_blank" rel="noopener"><strong>BTS Reporting Carrier On-Time Performance, 2015-2025</strong></a>: on-time arrivals, delays and delay causes. Used for on-time performance and capacity vs. connectivity.</li>
  <li><strong>U.S. Census state population estimates</strong>: <a href="https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/state/totals/NST-EST2025-ALLDATA.csv" target="_blank" rel="noopener">2020-2025 (NST-EST2025-ALLDATA.csv)</a> and <a href="https://www2.census.gov/programs-surveys/popest/tables/2010-2020/intercensal/national/nst-est2020int-pop.xlsx" target="_blank" rel="noopener">2010-2020 intercensal (nst-est2020int-pop.xlsx)</a>. Used for traffic vs. state population.</li>
</ul>

**Tools:** Python (pandas) for data preparation, D3.js and Observable Framework for the visualizations. Source code: [github.com/WebXoX/Info-Viz-Team-Gacha](https://github.com/WebXoX/Info-Viz-Team-Gacha).
