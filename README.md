# Reach Atlas

![Reach Atlas · Project House](assets/project-house-research-hero.webp)


Reach Atlas is an offline, research-weighted US multimodal isochrone map. It lets you choose a major US city and see how far you can plausibly travel by road, rail-enabled trips, airport-enabled trips, or the fastest available option.

![Reach Atlas preview](docs/reach-atlas-preview.png)

## What It Can Do

- Choose from the top 300 US population centers.
- Render isochrone-style contour bands for 1, 2, 4, 6, 8, and 12 hours.
- Switch between `Best`, `Drive`, `Rail`, and `Air` modes.
- Show how many top-300 cities are reachable inside 2, 4, 8, and 12 hours.
- List the closest reachable cities with estimated travel time.
- Show the nearest major airport and Amtrak station access distance for the selected origin.
- Keep working without live APIs because the travel dataset is generated into the app.

## How It Works

The app is a React + TypeScript + D3/Vite project. Runtime rendering is fully client-side:

1. `src/data/travel-data.ts` provides the offline city, airport, and rail-station snapshot.
2. `src/lib/travelModel.ts` estimates travel time between an origin and every destination.
3. `src/lib/isochrones.ts` samples a grid over the US map projection and generates contour polygons with D3.
4. `src/components/IsochroneMap.tsx` draws the map, contours, city points, origin marker, and legend as SVG.
5. `src/components/StatsPanel.tsx` summarizes reach counts and nearest transport nodes.

Mode semantics:

- `Best`: uses the fastest available estimate among direct driving, rail-enabled, and air-enabled travel.
- `Drive`: road-only reach.
- `Rail`: rail-enabled reach, including local ground access, with direct road fallback when rail would be slower or unavailable.
- `Air`: airport-enabled reach, including local ground access and terminal overhead, with direct road fallback for short trips where flying would be absurdly slower.

## Data

- Cities: Plotly public `us-cities-top-1k.csv`, sorted by population and filtered to the 50 states plus DC.
- Airports: USDOT BTS / FAA NTAD Aviation Facilities ArcGIS FeatureServer, queried for 73 major airport `ARPT_ID` values.
- Rail: USDOT BTS / Amtrak NTAD Amtrak Stations ArcGIS FeatureServer, filtered to `StnType = TRAIN`.

Regenerate the snapshot:

```bash
npm run data
```

## Model Details

Reach Atlas uses real coordinates and transport nodes, then applies a transparent offline approximation:

- Driving uses great-circle distance, a road-route factor, and average highway speed.
- Airport-enabled travel uses nearest major airport access, terminal time, flight route factor, cruise speed, and a regional connection penalty.
- Rail-enabled travel uses nearest Amtrak train-station access, a rail route factor, average intercity rail speed, and a long-distance usefulness cap.
- Unreachable or slower modal routes fall back to direct road reach where that better represents what a traveler would actually do.

This is not a live timetable, live traffic model, fare search, or turn-by-turn routing engine. It is designed to make multimodal reach patterns visible while keeping the assumptions auditable.

## Run

```bash
npm install
npm run dev
```

The generated snapshot is already checked into `src/data/travel-data.ts`, so the app does not need live data services at runtime.

## Verify

```bash
npm test
npm run lint
npm run build
```
