"""Poster inputs: Nashville's nonstop destinations with coordinates (the map), Hilo's 2025 routes, and delay
minutes by cause at the busy on-time airports.

Run from the repository root:   python pipeline/prep_poster.py

Inputs:
  Dashboard/src/data/q4_routes.csv              year x origin airport x destination airport: performed departures
  Dashboard/src/data/shared_airport_year_F.csv  airport codes, cities and states
  Dashboard/src/data/q6_ontime_dest_carrier_month.csv  prep_ontime.py: arrivals and delay minutes by cause
  Dashboard/src/data/q6_airport_change.csv      prep_q6.py: which airports are in the busy 2018 vs. 2025 comparison
  OurAirports airports.csv (public domain)      latitude and longitude by IATA code, downloaded at run time from
                                                https://davidmegginson.github.io/ourairports-data/airports.csv

Outputs (Dashboard/src/data/, read by poster.md; small, so the poster does not load the 4.6 MB route table):
  poster_bna_routes.csv  one row for Nashville (status "origin") and one per destination that had an active route
                         from Nashville in 2015 or 2025, with status "kept", "new" or "dropped" and coordinates
  poster_ito_routes.csv  every 2025 route from Hilo, with its passengers (how much of Hilo rides on one route)
  poster_delay_causes.csv  one row per busy airport and year (2018, 2025): valid arrivals and reported delay
                         minutes by cause (why on-time rates fell)

The route rule is the Q4 rule: an origin -> destination pair is active with at least 52 performed departures in the
calendar year (prep_q4_q5.py).
"""
import io
from pathlib import Path

import pandas as pd
import requests

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "Dashboard" / "src" / "data"
OURAIRPORTS = "https://davidmegginson.github.io/ourairports-data/airports.csv"

ORIGIN = "BNA"
FIRST, LAST = 2015, 2025
MIN_ROUTE_DEPARTURES = 52

routes = pd.read_csv(DATA / "q4_routes.csv")
airports = pd.read_csv(DATA / "shared_airport_year_F.csv")
labels = (airports.sort_values("year").drop_duplicates("airport_id", keep="last")
          .set_index("airport_id")[["airport", "city", "state"]])
origin_id = labels.index[labels.airport == ORIGIN].item()

# T-100 also records flights that return to their origin (BNA -> BNA, 62 departures in 2025). The Q4 counts include
# them; a map cannot draw them, so they are left out here.
active = routes[(routes.airport_id == origin_id) & (routes.dest_airport_id != origin_id)
                & (routes.departures_performed >= MIN_ROUTE_DEPARTURES)]
first = set(active[active.year == FIRST].dest_airport_id)
last = set(active[active.year == LAST].dest_airport_id)
departures_last = active[active.year == LAST].set_index("dest_airport_id").departures_performed

rows = [{"airport_id": origin_id, "status": "origin", "departures_performed_2025": None}]
for dest in sorted(first | last):
    status = "kept" if dest in first and dest in last else "new" if dest in last else "dropped"
    rows.append({"airport_id": dest, "status": status, "departures_performed_2025": departures_last.get(dest)})
out = pd.DataFrame(rows).join(labels, on="airport_id")

response = requests.get(OURAIRPORTS, timeout=60)
response.raise_for_status()
world = pd.read_csv(io.StringIO(response.text),
                    usecols=["iso_country", "iata_code", "keywords", "latitude_deg", "longitude_deg", "type"])
world = world[world.iso_country.isin(["US", "PR", "VI", "GU", "AS", "MP"])]  # states and territories
# A few IATA codes repeat (closed fields keep their old codes); prefer the busiest airport type.
order = {"large_airport": 0, "medium_airport": 1, "small_airport": 2}
world = world.assign(order=world.type.map(order).fillna(9)).sort_values("order")
coords = world.dropna(subset=["iata_code"]).drop_duplicates("iata_code").set_index("iata_code")


def locate(code):
    """Coordinates for a BTS airport code. OurAirports keeps a renamed airport's former code in its keywords
    (for example PBI, which it lists under DJT), so fall back to that."""
    if code in coords.index:
        row = coords.loc[code]
    else:
        renamed = world[world.keywords.fillna("").str.split(r",\s*").apply(lambda words: code in words)]
        if renamed.empty:
            return pd.Series({"lat": None, "lon": None})
        row = renamed.iloc[0]
    return pd.Series({"lat": row.latitude_deg, "lon": row.longitude_deg})


out = out.join(out.airport.apply(locate))

missing = out[out.lat.isna()]
assert missing.empty, f"No coordinates for: {', '.join(missing.airport)}"
assert len(first) and len(last)

out = out[["airport_id", "airport", "city", "state", "status", "departures_performed_2025", "lat", "lon"]]
out.to_csv(DATA / "poster_bna_routes.csv", index=False, lineterminator="\n")
counts = out.status.value_counts()
print(f"poster_bna_routes: {len(first)} destinations in {FIRST}, {len(last)} in {LAST} "
      f"({counts.get('new', 0)} new, {counts.get('dropped', 0)} dropped, {counts.get('kept', 0)} kept)")

hilo_id = labels.index[labels.airport == "ITO"].item()
hilo = (routes[(routes.year == LAST) & (routes.airport_id == hilo_id)]
        .join(labels, on="dest_airport_id")[["airport", "city", "state", "departures_performed", "passengers"]]
        .sort_values("passengers", ascending=False))
hilo.to_csv(DATA / "poster_ito_routes.csv", index=False, lineterminator="\n")
print(f"poster_ito_routes: {len(hilo)} routes; top: {hilo.airport.iloc[0]} "
      f"({hilo.passengers.iloc[0] / hilo.passengers.sum():.0%} of passengers)")

# Delay minutes by cause at the busy airports of the on-time comparison (q6_airport_change.included), 2018 and 2025.
CAUSES = ["carrier_delay_min", "late_aircraft_delay_min", "nas_delay_min", "weather_delay_min", "security_delay_min"]
busy = pd.read_csv(DATA / "q6_airport_change.csv")
busy = busy[busy.included == True].airport  # noqa: E712 (pandas column comparison)
ontime = pd.read_csv(DATA / "q6_ontime_dest_carrier_month.csv",
                     usecols=["year", "airport", "valid_arrivals", *CAUSES])
delays = (ontime[ontime.year.isin([2018, LAST]) & ontime.airport.isin(busy)]
          .groupby(["airport", "year"], as_index=False)[["valid_arrivals", *CAUSES]].sum())
assert delays.airport.nunique() == len(busy) and len(delays) == 2 * len(busy)
delays.to_csv(DATA / "poster_delay_causes.csv", index=False, lineterminator="\n")
per_flight = delays.groupby("year")[CAUSES].sum().div(delays.groupby("year").valid_arrivals.sum(), axis=0)
print(f"poster_delay_causes: {len(busy)} airports; delay minutes per arrival "
      f"{per_flight.sum(axis=1).loc[2018]:.1f} in 2018, {per_flight.sum(axis=1).loc[LAST]:.1f} in {LAST}")
