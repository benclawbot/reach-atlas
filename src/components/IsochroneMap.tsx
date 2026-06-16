import { useMemo, useState, type CSSProperties } from "react";
import { geoAlbersUsa, geoPath, type GeoProjection } from "d3";
import { feature } from "topojson-client";
import us from "us-atlas/states-10m.json";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { GeometryObject, Topology } from "topojson-specification";
import type { CityNode } from "../data/travel-data";
import { formatDuration } from "../lib/format";
import { buildReachContours, contourThresholds } from "../lib/isochrones";
import { estimateRoute, type AirportNode, type RouteEstimate, type StationNode, type TravelMode } from "../lib/travelModel";

type RankedCity = {
  city: CityNode;
  route: RouteEstimate;
};

type IsochroneMapProps = {
  origin: CityNode;
  mode: TravelMode;
  cities: CityNode[];
  rankedCities: RankedCity[];
  airports: AirportNode[];
  stations: StationNode[];
};

const width = 1000;
const height = 640;

type UsAtlasTopology = Topology<{
  nation: GeometryObject;
  states: GeometryObject;
}>;

const topology = us as unknown as UsAtlasTopology;

const nation = feature(
  topology,
  topology.objects.nation,
) as unknown as Feature<Geometry>;
const states = feature(
  topology,
  topology.objects.states,
) as unknown as FeatureCollection<Geometry>;

const contourColors = new Map([
  [1, "#00d1b2"],
  [2, "#6ee34f"],
  [4, "#ffd23f"],
  [6, "#ff9f1c"],
  [8, "#ff5a5f"],
  [12, "#9b5de5"],
]);

export function IsochroneMap({
  origin,
  mode,
  cities,
  rankedCities,
  airports,
  stations,
}: IsochroneMapProps) {
  const [hoveredCityId, setHoveredCityId] = useState<string | null>(null);

  const projection = useMemo(
    () =>
      geoAlbersUsa()
        .translate([width / 2, height / 2 - 78])
        .scale(1400) as GeoProjection,
    [],
  );
  const path = useMemo(() => geoPath(projection), [projection]);
  const nationPath = path(nation) ?? "";
  const statePaths = states.features
    .map((state, index) => ({
      id: index,
      path: path(state) ?? "",
    }))
    .filter((state) => state.path);

  const contours = useMemo(
    () =>
      buildReachContours({
        width,
        height,
        origin,
        mode,
        projection,
        data: { airports, stations },
      }),
    [airports, mode, origin, projection, stations],
  );

  const projectedCities = useMemo(
    () =>
      cities
        .map((city) => {
          const point = projection([city.lon, city.lat]);
          if (!point) return null;
          const route = estimateRoute(
            origin,
            city,
            { airports, stations },
            mode,
          );
          return {
            city,
            x: point[0],
            y: point[1],
            route,
          };
        })
        .filter(Boolean),
    [airports, cities, mode, origin, projection, stations],
  );

  const originPoint = projection([origin.lon, origin.lat]);
  const hovered = projectedCities.find(
    (item) => item?.city.id === hoveredCityId,
  );

  return (
    <div className="map-wrap">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Isochrone map from ${origin.name}, ${origin.state}`}
      >
        <defs>
          <clipPath id="nation-clip">
            <path d={nationPath} />
          </clipPath>
          <radialGradient id="origin-glow">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#f9f871" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f9f871" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width={width} height={height} className="ocean" />
        <path d={nationPath} className="nation" />
        <g className="state-lines">
          {statePaths.map((state) => (
            <path key={state.id} d={state.path} />
          ))}
        </g>

        <g clipPath="url(#nation-clip)">
          {contours
            .slice()
            .reverse()
            .map((contour) => (
              <path
                key={contour.hours}
                d={contour.path}
                fill={contourColors.get(contour.hours)}
                opacity={0.18 + contourThresholds.indexOf(contour.hours) * 0.025}
                stroke={contourColors.get(contour.hours)}
                strokeWidth={contour.hours <= 2 ? 3.2 : 2.2}
                strokeOpacity={0.88}
              />
            ))}
        </g>

        <g className="city-dots">
          {projectedCities.map((item) => {
            if (!item) return null;
            const isRanked = rankedCities.some(
              ({ city }) => city.id === item.city.id,
            );
            const radius =
              item.city.id === origin.id
                ? 0
                : isRanked
                  ? Math.max(2.1, 5.2 - item.route.hours * 0.22)
                  : 1.25;
            if (!radius || !Number.isFinite(item.route.hours)) return null;

            return (
              <circle
                key={item.city.id}
                cx={item.x}
                cy={item.y}
                r={radius}
                className={isRanked ? "city-dot is-ranked" : "city-dot"}
                onMouseEnter={() => setHoveredCityId(item.city.id)}
                onMouseLeave={() => setHoveredCityId(null)}
              />
            );
          })}
        </g>

        {originPoint ? (
          <g className="origin-marker" transform={`translate(${originPoint[0]} ${originPoint[1]})`}>
            <circle r="31" fill="url(#origin-glow)" />
            <circle r="8.5" />
            <path d="M0 -17 L4 -4 L17 0 L4 4 L0 17 L-4 4 L-17 0 L-4 -4 Z" />
          </g>
        ) : null}
      </svg>

      <div className="legend-strip" aria-label="Time contour legend">
        {contourThresholds.map((hours) => (
          <span
            key={hours}
            style={{ "--swatch": contourColors.get(hours) } as CSSProperties}
          >
            {hours}h
          </span>
        ))}
      </div>

      {hovered ? (
        <div className="hover-card">
          <strong>
            {hovered.city.name}, {hovered.city.state}
          </strong>
          <span>
            {formatDuration(hovered.route.hours)} by {hovered.route.mode}
          </span>
        </div>
      ) : null}
    </div>
  );
}
