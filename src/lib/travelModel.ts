export type Coordinate = {
  lat: number;
  lon: number;
};

export type AirportTier = "mega" | "large" | "medium" | "regional";

export type AirportNode = Coordinate & {
  id: string;
  name: string;
  city: string;
  state: string;
  tier: AirportTier;
  accessMinutes?: number;
};

export type StationNode = Coordinate & {
  id: string;
  name: string;
  city: string;
  state: string;
};

export type TravelData = {
  airports: AirportNode[];
  stations: StationNode[];
};

export type TravelMode = "best" | "drive" | "rail" | "air";

export type ModeEstimate = {
  mode: Exclude<TravelMode, "best">;
  hours: number;
  miles: number;
  label: string;
};

export type RouteEstimate = {
  mode: Exclude<TravelMode, "best">;
  hours: number;
  drive: ModeEstimate;
  rail: ModeEstimate;
  air: ModeEstimate;
};

const EARTH_RADIUS_MILES = 3958.7613;
const DRIVE_SPEED_MPH = 56;
const ACCESS_SPEED_MPH = 32;
const DRIVE_ROUTE_FACTOR = 1.18;
const AIR_CRUISE_MPH = 510;
const AIR_ROUTE_FACTOR = 1.06;
const RAIL_SPEED_MPH = 58;
const RAIL_ROUTE_FACTOR = 1.12;

export function haversineMiles(a: Coordinate, b: Coordinate): number {
  const dLat = toRadians(b.lat - a.lat);
  const dLon = toRadians(b.lon - a.lon);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;

  return 2 * EARTH_RADIUS_MILES * Math.asin(Math.sqrt(h));
}

export function findNearestNode<T extends Coordinate>(
  point: Coordinate,
  nodes: T[],
):
  | {
      node: T;
      miles: number;
      hours: number;
    }
  | undefined {
  let nearest: { node: T; miles: number; hours: number } | undefined;

  for (const node of nodes) {
    const miles = haversineMiles(point, node);
    if (!nearest || miles < nearest.miles) {
      nearest = {
        node,
        miles,
        hours: accessHoursForMiles(miles),
      };
    }
  }

  return nearest;
}

export function estimateRoute(
  origin: Coordinate,
  destination: Coordinate,
  data: TravelData,
  requestedMode: TravelMode = "best",
): RouteEstimate {
  const drive = estimateDrive(origin, destination);
  const rail = estimateRail(origin, destination, data.stations);
  const air = estimateAir(origin, destination, data.airports);
  const enabledModes =
    requestedMode === "drive"
      ? [drive]
      : requestedMode === "rail"
        ? [drive, rail]
        : requestedMode === "air"
          ? [drive, air]
          : [drive, rail, air];

  const best = enabledModes.reduce((winner, contender) =>
    contender.hours < winner.hours ? contender : winner,
  );

  return {
    mode: best.mode,
    hours: best.hours,
    drive,
    rail,
    air,
  };
}

function estimateDrive(
  origin: Coordinate,
  destination: Coordinate,
): ModeEstimate {
  const miles = haversineMiles(origin, destination) * DRIVE_ROUTE_FACTOR;
  return {
    mode: "drive",
    hours: drivingHoursForMiles(miles),
    miles,
    label: "Direct road model",
  };
}

function estimateRail(
  origin: Coordinate,
  destination: Coordinate,
  stations: StationNode[],
): ModeEstimate {
  const originStation = findNearestNode(origin, stations);
  const destinationStation = findNearestNode(destination, stations);

  if (!originStation || !destinationStation) {
    return unavailable("rail");
  }

  const stationMiles =
    haversineMiles(originStation.node, destinationStation.node) *
    RAIL_ROUTE_FACTOR;
  const viableAccess =
    originStation.miles <= 45 && destinationStation.miles <= 45;
  const tooFarForUsefulRail = stationMiles > 1150;

  if (!viableAccess || tooFarForUsefulRail) {
    return unavailable("rail");
  }

  const hours =
    originStation.hours +
    destinationStation.hours +
    0.45 +
    stationMiles / RAIL_SPEED_MPH;

  return {
    mode: "rail",
    hours,
    miles: stationMiles,
    label: "Nearest Amtrak station model",
  };
}

function estimateAir(
  origin: Coordinate,
  destination: Coordinate,
  airports: AirportNode[],
): ModeEstimate {
  const originAirport = findNearestNode(origin, airports);
  const destinationAirport = findNearestNode(destination, airports);

  if (!originAirport || !destinationAirport) {
    return unavailable("air");
  }

  const airMiles =
    haversineMiles(originAirport.node, destinationAirport.node) *
    AIR_ROUTE_FACTOR;
  const accessHours =
    airportAccessHours(originAirport) + airportAccessHours(destinationAirport);
  const hubPenalty =
    originAirport.node.tier === "regional" || destinationAirport.node.tier === "regional"
      ? 1.05
      : 0;

  return {
    mode: "air",
    hours: accessHours + 1.65 + airMiles / AIR_CRUISE_MPH + hubPenalty,
    miles: airMiles,
    label: "Nearest major airport model",
  };
}

function airportAccessHours(nearest: {
  node: AirportNode;
  hours: number;
}): number {
  const terminalAccess = (nearest.node.accessMinutes ?? 45) / 60;
  return nearest.hours + terminalAccess;
}

function drivingHoursForMiles(miles: number): number {
  return miles / DRIVE_SPEED_MPH + 0.08;
}

function accessHoursForMiles(miles: number): number {
  return (miles * DRIVE_ROUTE_FACTOR) / ACCESS_SPEED_MPH + 0.08;
}

function unavailable(mode: Exclude<TravelMode, "best">): ModeEstimate {
  return {
    mode,
    hours: Number.POSITIVE_INFINITY,
    miles: Number.POSITIVE_INFINITY,
    label: "No viable data",
  };
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}
