import { Clock, Gauge, Plane, TrainFront } from "lucide-react";
import type { CityNode } from "../data/travel-data";
import { formatDuration } from "../lib/format";
import type { AirportNode, RouteEstimate, StationNode, TravelMode } from "../lib/travelModel";

type RankedCity = {
  city: CityNode;
  route: RouteEstimate;
};

type Nearest<T> =
  | {
      node: T;
      miles: number;
      hours: number;
    }
  | undefined;

type StatsPanelProps = {
  selectedCity: CityNode;
  rankedCities: RankedCity[];
  nearestAirport: Nearest<AirportNode>;
  nearestStation: Nearest<StationNode>;
  mode: TravelMode;
};

const windows = [2, 4, 8, 12];

export function StatsPanel({
  selectedCity,
  rankedCities,
  nearestAirport,
  nearestStation,
  mode,
}: StatsPanelProps) {
  const counts = windows.map((hours) => ({
    hours,
    count: rankedCities.filter(({ route }) => route.hours <= hours).length,
  }));
  const closest = rankedCities.slice(0, 5);

  return (
    <section className="stats-panel" aria-labelledby="stats-title">
      <div className="panel-heading">
        <Gauge size={17} />
        <h2 id="stats-title">
          Reach From {selectedCity.name}
          <span>{modeLabel(mode)}</span>
        </h2>
      </div>

      <div className="reach-grid">
        {counts.map((item) => (
          <div className="reach-cell" key={item.hours}>
            <span>{item.hours}h</span>
            <strong>{item.count}</strong>
          </div>
        ))}
      </div>

      <div className="nearest-grid">
        <Metric
          icon={Plane}
          label={nearestAirport?.node.id ?? "N/A"}
          value={
            nearestAirport
              ? `${Math.round(nearestAirport.miles)} mi access`
              : "No airport"
          }
        />
        <Metric
          icon={TrainFront}
          label={nearestStation?.node.id ?? "N/A"}
          value={
            nearestStation
              ? `${Math.round(nearestStation.miles)} mi access`
              : "No station"
          }
        />
      </div>

      <ol className="closest-list">
        {closest.map(({ city, route }) => (
          <li key={city.id}>
            <span>
              {city.name}, {city.state}
            </span>
            <strong>{formatDuration(route.hours)}</strong>
          </li>
        ))}
      </ol>

      <p className="fine-print">
        {mode === "best"
          ? "Counts use the fastest available mode for each destination."
          : mode === "drive"
            ? "Counts use direct road reach only."
            : `Counts use ${mode}-enabled reach, including ground access and direct road fallback.`}
      </p>
    </section>
  );
}

function modeLabel(mode: TravelMode): string {
  if (mode === "best") return "fastest";
  if (mode === "drive") return "road only";
  return `${mode} enabled`;
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock;
  label: string;
  value: string;
}) {
  return (
    <div className="metric">
      <Icon size={16} aria-hidden="true" />
      <div>
        <strong>{label}</strong>
        <span>{value}</span>
      </div>
    </div>
  );
}
