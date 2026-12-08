# Dashboard

The Observable Framework site for our project, "Bigger, wider, later: U.S. domestic aviation, 2015-2025". The live version is at <https://webxox.github.io/Info-Viz-Team-Gacha/>.

```
npm ci
npm run dev     # live preview at http://127.0.0.1:3000
npm run build   # static site in dist/
```

- `src/*.md`: one page per research question, plus the homepage (`index.md`).
- `src/components/`: shared chart code (`q4-charts.js`, `q5-charts.js`, `q6-charts.js`, `viz.js`), the palette, the site styles and navigation, and the aircraft cursors.
- `src/data/`: the processed tables the pages read.

See the [main README](../README.md) for the data sources, the processing pipeline and the milestones.
