// Chart colors for code that needs real color values (SVG attributes, d3 scales) instead of CSS var() strings.
// The values live in components/viz.css (--viz-s1 ... --viz-s5 and friends), so light and dark mode stay in one place.
const root = () => getComputedStyle(document.documentElement);

/** A CSS custom property resolved to a color string, e.g. cssColor("--viz-s1"). */
export function cssColor(name) {
  return root().getPropertyValue(name).trim();
}

/** The five categorical series colors, in their fixed order. */
export function seriesColors() {
  return [1, 2, 3, 4, 5].map((i) => cssColor(`--viz-s${i}`));
}
