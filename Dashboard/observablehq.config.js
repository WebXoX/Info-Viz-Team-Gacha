// See https://observablehq.com/framework/config for documentation.

// The questions, in reading order, grouped into the story's three parts. Each part has a gacha rarity
// (R, SR, SSR) whose color marks it in the menu, on the home page and in each page's research-question box.
const groups = [
  {tier: "r", rarity: "R", name: "Traffic", pages: [
    {question: 1, name: "Airport and carrier rankings", path: "/airport-carrier-rankings"},
    {question: 2, name: "Passenger traffic recovery", path: "/passenger-recovery"},
    {question: 3, name: "Traffic vs. state population", path: "/traffic-vs-population"}
  ]},
  {tier: "sr", rarity: "SR", name: "Network", pages: [
    {question: 4, name: "Nonstop routes", path: "/nonstop-routes"},
    {question: 5, name: "Hubs vs. small airports", path: "/hubs-vs-small-airports"}
  ]},
  {tier: "ssr", rarity: "SSR", name: "Reliability", pages: [
    {question: 6, name: "Capacity vs. connectivity", path: "/capacity-vs-connectivity"},
    {question: 7, name: "On-time performance", path: "/on-time-performance"}
  ]}
];
const conclusion = {name: "Conclusion", path: "/conclusion"};
const poster = {name: "Poster", path: "/poster", pager: false};
const pages = [...groups.flatMap((g) => g.pages), conclusion, poster];

const drawerGroups = groups.map((g) => `
    <section class="drawer-group" data-tier="${g.tier}">
      <h2 class="drawer-group-name"><span class="rarity">${g.rarity}</span>${g.name}</h2>
      <ol>${g.pages.map((p) => `
        <li><a class="capsule" href=".${p.path}"><span class="capsule-ball" aria-hidden="true">${p.question}</span><span class="capsule-name">${p.name}</span></a></li>`).join("")}
      </ol>
    </section>`).join("");

// Top bar: hamburger on the left, Team Gacha mark linking home. The drawer is moved to <body> and driven by
// components/site-nav.js (focus trap, Escape, push on wide screens, overlay on phones).
const header = `
<div class="site-bar">
  <button class="site-menu-button" type="button" aria-expanded="false" aria-controls="site-menu">
    <span class="site-menu-icon" aria-hidden="true"><i></i><i></i><i></i></span><span class="site-menu-text">Menu</span>
  </button>
  <a class="site-brand" href="./"><img src="favicon.svg" alt="" width="30" height="30"><span>Team Gacha</span></a>
</div>
<nav id="site-menu" class="site-drawer" aria-label="Pages">
  <div class="drawer-head">
    <img src="favicon.svg" alt="" width="44" height="44">
    <div><strong>Team Gacha</strong><span>U.S. domestic aviation, 2015-2025</span></div>
    <button class="drawer-close" type="button" aria-label="Close menu"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
  </div>
  <a class="drawer-home" href="./">Home: abstract and research questions</a>
  <a class="drawer-home" href="./#team-and-ai">Team contributions and AI disclosure</a>
  ${drawerGroups}
  <a class="drawer-home" href=".${conclusion.path}">${conclusion.name}</a>
  <a class="drawer-home" href=".${poster.path}">${poster.name}</a>
</nav>`;

export default {
  title: "US Domestic Aviation, 2015-2025",
  pages,
  sidebar: false,
  toc: false,
  pager: true,
  search: false,
  header,
  footer: "Team 8 Gacha: Ronak Pradhan and Joe Perinchery, New York University. Data: Bureau of Transportation Statistics and U.S. Census Bureau.",
  head: `<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="theme-color" content="#6c3fd1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&display=swap">
<link rel="stylesheet" href="components/viz.css">
<link rel="stylesheet" href="components/site.css">
<script type="module" src="components/site-nav.js"></script>
<script type="module" src="components/cursors.js"></script>`,
  root: "src"
};
