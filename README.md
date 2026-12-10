# Bigger, wider, later: U.S. domestic aviation, 2015-2025

**Team 8: Gacha** | Information Visualization, New York University
**Members:** Ronak Pradhan (rp4803, rp4803@nyu.edu), Joe Perinchery (jp8276, jp8276@nyu.edu)

This repository holds our whole project: data processing, the interactive D3 dashboard and every milestone report. The `main` branch is the final version (Milestone 5).

| What | Where |
|---|---|
| **Live dashboard** | <https://webxox.github.io/Info-Viz-Team-Gacha/> |
| **Final poster (36 × 24 in.)** | [Team 8 Gacha poster](milestones/milestone-5/poster/Team8_Gacha_Poster.pdf) |
| **Final summary (Milestone 5)** | [`milestones/milestone-5/Team8_Gacha_Milestone5_Summary.pdf`](milestones/milestone-5/Team8_Gacha_Milestone5_Summary.pdf) |
| **Dashboard code** | [`Dashboard/`](Dashboard/) (Observable Framework and D3) |
| **Data processing** | [`Gacha_EDA_DATA_PREP.ipynb`](Gacha_EDA_DATA_PREP.ipynb) and [`pipeline/`](pipeline/) |
| **Previous milestones** | [Milestones](#milestones) below |

## The project

U.S. domestic air travel collapsed in 2020 and has since recovered, but national totals hide where the traffic went and what the recovery did to reliability. Our main audience is airline network and operations planners, with airport operators and government planners as secondary audiences. We combined eleven complete years (2015-2025) of BTS flight-segment data, BTS on-time records and Census state populations. The dashboard moves from the national picture to states, airports, routes, airport groups and delays.

**What we found:** domestic flying came back **bigger** (passengers at 103% of 2019, on 97% of the flights) and **wider** (23% more active nonstop routes than in 2015, with growth spread beyond the big hubs). It also came back **later**: the on-time arrival rate fell at 68 of 71 busy airports.

| # | Question | Dashboard page |
|---|---|---|
| 1 | Which airports and carriers move the most passengers, freight, mail and estimated total payload, and where do their rankings disagree? | [Airport and carrier rankings](https://webxox.github.io/Info-Viz-Team-Gacha/airport-carrier-rankings) |
| 2 | How has domestic passenger traffic and capacity changed nationally, by state and by airport since 2015, and how did each recover relative to 2019? | [Passenger traffic recovery](https://webxox.github.io/Info-Viz-Team-Gacha/passenger-recovery) |
| 3 | How does domestic passenger activity compare with state population, and does Georgia stand out? | [Traffic vs. state population](https://webxox.github.io/Info-Viz-Team-Gacha/traffic-vs-population) |
| 4 | How have nonstop routes changed since 2015, and which airports gained or lost the most destinations? | [Nonstop routes](https://webxox.github.io/Info-Viz-Team-Gacha/nonstop-routes) |
| 5 | Do small airports follow different trends than major hubs, and has traffic concentrated at the busiest airports? | [Hubs vs. small airports](https://webxox.github.io/Info-Viz-Team-Gacha/hubs-vs-small-airports) |
| 6 | Did on-time performance keep pace with traffic, and which airports and carriers are most delay-prone, when, and why? | [On-time performance](https://webxox.github.io/Info-Viz-Team-Gacha/on-time-performance) |
| 7 | Where do seat capacity and the number of nonstop destinations suggest a potential mismatch? | [Capacity vs. connectivity](https://webxox.github.io/Info-Viz-Team-Gacha/capacity-vs-connectivity) |

Each page states its question, shows the interactive charts, and gives a summary, definitions, key findings and how its data was prepared.

## View the final visualizations

**Online:** open <https://webxox.github.io/Info-Viz-Team-Gacha/>. Nothing to install. The site is rebuilt and deployed from `main` by GitHub Actions ([`.github/workflows/jekyll-gh-pages.yml`](.github/workflows/jekyll-gh-pages.yml)).

**Locally:** you need [Node.js](https://nodejs.org/) 18 or newer. All the data the pages read is already in `Dashboard/src/data/`, so no download is needed.

```
git clone https://github.com/WebXoX/Info-Viz-Team-Gacha.git
cd Info-Viz-Team-Gacha/Dashboard
npm ci
npm run dev        # opens a live preview at http://127.0.0.1:3000
npm run build      # or: build the static site into Dashboard/dist/
```

## Repository layout

| Path | Contents |
|---|---|
| `Dashboard/` | The Observable Framework site. Pages are `Dashboard/src/*.md`, chart code is in the pages and in `Dashboard/src/components/`, and the processed tables are in `Dashboard/src/data/` |
| `Gacha_EDA_DATA_PREP.ipynb` | Cleans, explores and aggregates the raw T-100 and Census data (and a first pass over On-Time) into the tables for all seven questions |
| `pipeline/` | Python scripts that download and aggregate the On-Time data and build the Q4-Q7 tables. See [`pipeline/README.md`](pipeline/README.md) |
| `Domestic Segment data/`, `On-Time Performance/`, `Census Data/` | Raw data: full Census files, and one sample file of each BTS dataset (stored with Git LFS) |
| `output/samples/` | 100-row extracts of the processed tables, linked from the Milestone 2 report |
| `milestones/` | Reports from Milestones 1, 2, 3 and 5 |
| `sketches/` | Milestone 2 hand sketches |

## Data sources

| Dataset | Used for | Source | In this repository? |
|---|---|---|---|
| BTS T-100 Domestic Segment (U.S. carriers), 2015-2025 | passengers, seats, departures, freight, mail and routes (all questions) | [BTS TranStats: T-100 Domestic Segment (U.S. Carriers)](https://www.transtats.bts.gov/DL_SelectFields.aspx?gnoyr_VQ=FIM&QO_fu146_anzr=Nv4%20Pn44vr45) | **Sample only.** One file (`Domestic Segment data/`). The full 2015-2025 files are too large for GitHub; download them from BTS |
| BTS Reporting Carrier On-Time Performance, 2015-2025 | on-time arrivals, delays and delay causes (Q6, Q7) | [BTS TranStats: Reporting Carrier On-Time Performance (1987-present)](https://www.transtats.bts.gov/DL_SelectFields.aspx?gnoyr_VQ=FGJ&QO_fu146_anzr=b0-gvzr) | **Sample only.** One month (January 2015, `On-Time Performance/`). The 132 monthly files are about 3.5 GB zipped; `pipeline/download_ontime.py` downloads them |
| U.S. Census state population estimates | population (Q3) | [NST-EST2025-ALLDATA.csv](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/state/totals/NST-EST2025-ALLDATA.csv) (2020-2025) and [nst-est2020int-pop.xlsx](https://www2.census.gov/programs-surveys/popest/tables/2010-2020/intercensal/national/nst-est2020int-pop.xlsx) (2010-2020) | **Yes, complete** (`Census Data/`) |

**Restricted access:** all three sources are public and free, with no account or API key. The two BTS datasets are too big for the repository, so only samples are included, and the full files must be downloaded from BTS. The processed tables that the dashboard reads (`Dashboard/src/data/`, about 33 MB) are complete, so the dashboard works without any download.

## Run the data processing pipeline

You only need this to rebuild the tables in `Dashboard/src/data/` from the raw data. Run everything from the repository root with Python 3.10 or newer (we used Python 3.13 and pandas 2.3):

```
pip install -r requirements.txt
```

**Step 1. Download the raw T-100 data.** On the [T-100 Domestic Segment (U.S. Carriers)](https://www.transtats.bts.gov/DL_SelectFields.aspx?gnoyr_VQ=FIM&QO_fu146_anzr=Nv4%20Pn44vr45) page, tick "Select all fields". Then download one CSV per year for 2015 to 2025 and unzip them into `Domestic Segment data/`. The notebook reads every CSV in that folder and keeps the years 2015-2025, so the 2026 sample already there is ignored. The Census files are already in `Census Data/`.

**Step 2. Run the notebook.** It writes every table to `output/processed/` and a 100-row sample of each to `output/samples/`.

```
jupyter nbconvert --to notebook --execute --inplace Gacha_EDA_DATA_PREP.ipynb
```

Opening it in Jupyter and choosing "Run All" does the same. The notebook's On-Time cells read the CSVs in `On-Time Performance/`. With only the one sample month there, those cells give partial results. That is fine, because the dashboard's on-time tables come from the pipeline in step 4.

**Step 3. Copy the notebook tables the dashboard reads.**

```
cp output/processed/q1_*.csv output/processed/q2_*.csv output/processed/q3_*.csv \
   output/processed/q4_routes.csv output/processed/shared_airport_year_F.csv Dashboard/src/data/
```

**Step 4. Build the Q4-Q7 tables.** The scripts and their checks are explained in [`pipeline/README.md`](pipeline/README.md).

```
python pipeline/prep_q4_q5.py                          # seconds; Q4 and Q5 tables
python pipeline/download_ontime.py ../raw_data/on_time  # once; 132 zips, about 3.5 GB, 1-2 hours
python pipeline/prep_ontime.py     ../raw_data/on_time  # about 10 minutes; On-Time aggregated by destination airport, airline and month
python pipeline/prep_q6.py                             # seconds; Q6 tables
python pipeline/refresh_notebook_tables.py             # seconds; Q7 table, and checks the notebook and pipeline agree
```

The On-Time zips are stored outside the repository (`../raw_data/on_time`) and read without unzipping. Step 4 also works on its own, without steps 1-3: it starts from `q4_routes.csv` and `shared_airport_year_F.csv`, which are already in `Dashboard/src/data/`.

**Step 5. View the result** with `npm run dev` in `Dashboard/` (see [View the final visualizations](#view-the-final-visualizations)).

## Milestones

Each milestone's code is kept on its own branch and marked with a tag.

| Milestone | Report | Code version |
|---|---|---|
| 1. Proposal | [`milestones/milestone-1.pdf`](milestones/milestone-1.pdf) (problem statement, domain questions and planned datasets; no code) | none (the repository starts at commit `ebceda1`) |
| 2. Data handling and sketches | [`milestones/milestone-2.md`](milestones/milestone-2.md) | branch [`data-processing`](https://github.com/WebXoX/Info-Viz-Team-Gacha/tree/data-processing), tag `milestone-2`, commit `b35ba0b` |
| 3. First D3 visualizations | [`milestones/milestone-3.md`](milestones/milestone-3.md) | branch [`milestone-3`](https://github.com/WebXoX/Info-Viz-Team-Gacha/tree/milestone-3), tag `milestone-3`, commit `48d4665` |
| 4. Final dashboard | No separate report: the deliverable was the dashboard itself | branch [`milestone-4`](https://github.com/WebXoX/Info-Viz-Team-Gacha/tree/milestone-4), tag `milestone-4`, commit `8a2decd` |
| 5. Final summary and repository | [`milestones/milestone-5/Team8_Gacha_Milestone5_Summary.pdf`](milestones/milestone-5/Team8_Gacha_Milestone5_Summary.pdf) (source: `index.html`, rebuilt with `render.sh`) and this README | branch `main` |

The main changes between milestones are described in each report. Milestone 3 fixed the processing definitions flagged in the Milestone 2 feedback ([details](pipeline/README.md#changes-since-milestone-2)). Milestone 4 gave every page one visual style and one layout, added a homepage with an abstract, and moved the pages to descriptive URLs (for example `/q4` became `/nonstop-routes`).

## Who built what

- **Joe Perinchery:**
  - data collection, and the processing and EDA notebook (`Gacha_EDA_DATA_PREP.ipynb`);
  - sketches and visualizations for Q1, Q2 and Q3, and the first version of Q7;
  - GitHub Pages deployment;
  - Milestone 4: compacted the Q1-Q3 pages to reduce scrolling and fixed their interactions.
- **Ronak Pradhan:**
  - sketches and visualizations for Q4, Q5 and Q6, and the data pipeline in `pipeline/`;
  - after the Milestone 2 feedback, aligned the notebook's Q4-Q7 definitions with the report, and moved Q7 to the shared active-route definition;
  - Milestone 4: the website redesign (navigation, homepage, page template, palette, URLs, favicon and cursors), and the summary write-up.
- **Both:** the proposal, problem space and domain questions; reviewing each other's pages; the milestone reports.

## AI disclosure

**Models and who used them**

- **Ronak Pradhan:** Claude (Anthropic) through Claude Code, including Claude Opus 5.5.
- **Joe Perinchery:** ChatGPT (OpenAI).

**What was human-made and what was AI-aided**

| Part of the project | Human-made or AI-aided |
|---|---|
| Problem space, domain questions, audience, choice of datasets, and the definitions (active route, hub groups, on-time rule) | **Human-made** by Joe and Ronak |
| Data processing (notebook and `pipeline/`) | **Approach and first code by us.** AI helped debug the code and check that the notebook matched our written definitions |
| D3 visualizations (Q1-Q7) | **Designed and first built by us.** AI helped write and debug D3 code and interactions (tooltips, filters, year controls), and set up Observable Framework |
| Milestone 4 website redesign (navigation, homepage, page template, palette, favicon, aircraft cursors) | **AI-aided.** We set the requirements and chose between options. Claude Code wrote most of the layout and styling code, and we reviewed it and asked for revisions |
| Written text (dashboard summaries, milestone reports, this README) | **Our content, AI-aided editing.** AI helped draft and edit wording from our findings, and checked our submissions against the milestone requirements and earlier feedback. We checked every number against our data |

**Poster disclosure:** OpenAI Codex drafted and edited the poster text, assembled and rendered the layout, and checked figures against the dashboard and data. The team developed the research questions, analysis, and dashboard visuals used in the poster.

**Purpose:** we used AI as a coding assistant, editor and reviewer to build and polish the work faster. The analytical decisions, interpretations and conclusions are our own, and we are responsible for all of the submitted work.

## License

[MIT](LICENSE).
