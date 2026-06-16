import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const CITY_SOURCE =
  "https://raw.githubusercontent.com/plotly/datasets/master/us-cities-top-1k.csv";
const AIRPORT_SOURCE =
  "https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services/NTAD_Aviation_Facilities/FeatureServer/0/query";
const AMTRAK_SOURCE =
  "https://services.arcgis.com/xOi1kZaI0eWDREZv/arcgis/rest/services/NTAD_Amtrak_Stations/FeatureServer/0/query";

const stateNames = new Set([
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "District of Columbia",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
]);

const stateAbbreviations = new Map([
  ["Alabama", "AL"],
  ["Alaska", "AK"],
  ["Arizona", "AZ"],
  ["Arkansas", "AR"],
  ["California", "CA"],
  ["Colorado", "CO"],
  ["Connecticut", "CT"],
  ["Delaware", "DE"],
  ["District of Columbia", "DC"],
  ["Florida", "FL"],
  ["Georgia", "GA"],
  ["Hawaii", "HI"],
  ["Idaho", "ID"],
  ["Illinois", "IL"],
  ["Indiana", "IN"],
  ["Iowa", "IA"],
  ["Kansas", "KS"],
  ["Kentucky", "KY"],
  ["Louisiana", "LA"],
  ["Maine", "ME"],
  ["Maryland", "MD"],
  ["Massachusetts", "MA"],
  ["Michigan", "MI"],
  ["Minnesota", "MN"],
  ["Mississippi", "MS"],
  ["Missouri", "MO"],
  ["Montana", "MT"],
  ["Nebraska", "NE"],
  ["Nevada", "NV"],
  ["New Hampshire", "NH"],
  ["New Jersey", "NJ"],
  ["New Mexico", "NM"],
  ["New York", "NY"],
  ["North Carolina", "NC"],
  ["North Dakota", "ND"],
  ["Ohio", "OH"],
  ["Oklahoma", "OK"],
  ["Oregon", "OR"],
  ["Pennsylvania", "PA"],
  ["Rhode Island", "RI"],
  ["South Carolina", "SC"],
  ["South Dakota", "SD"],
  ["Tennessee", "TN"],
  ["Texas", "TX"],
  ["Utah", "UT"],
  ["Vermont", "VT"],
  ["Virginia", "VA"],
  ["Washington", "WA"],
  ["West Virginia", "WV"],
  ["Wisconsin", "WI"],
  ["Wyoming", "WY"],
]);

const airportTiers = {
  mega: [
    "ATL",
    "LAX",
    "ORD",
    "DFW",
    "DEN",
    "JFK",
    "SFO",
    "SEA",
    "LAS",
    "MCO",
    "EWR",
    "CLT",
    "PHX",
    "IAH",
    "MIA",
  ],
  large: [
    "BOS",
    "MSP",
    "FLL",
    "DTW",
    "PHL",
    "LGA",
    "BWI",
    "SLC",
    "DCA",
    "SAN",
    "IAD",
    "TPA",
    "HNL",
    "PDX",
    "AUS",
    "BNA",
  ],
  medium: [
    "DAL",
    "HOU",
    "MDW",
    "OAK",
    "SJC",
    "SMF",
    "SAT",
    "SNA",
    "RDU",
    "PIT",
    "STL",
    "CLE",
    "CVG",
    "IND",
    "MCI",
    "CMH",
    "JAX",
    "MSY",
    "SJU",
    "ANC",
    "ABQ",
    "OMA",
    "BUF",
    "BOI",
    "TUS",
    "ELP",
  ],
  regional: [
    "GEG",
    "CHS",
    "SAV",
    "ORF",
    "RIC",
    "OKC",
    "TUL",
    "LIT",
    "MEM",
    "GSO",
    "BDL",
    "PVD",
    "ALB",
    "SYR",
    "ROC",
    "PWM",
  ],
};

const airportTierById = new Map(
  Object.entries(airportTiers).flatMap(([tier, ids]) =>
    ids.map((id) => [id, tier]),
  ),
);

async function main() {
  const [cities, airports, stations] = await Promise.all([
    fetchCities(),
    fetchAirports(),
    fetchStations(),
  ]);

  const output = `import type { AirportNode, Coordinate, StationNode } from "../lib/travelModel";

export type CityNode = Coordinate & {
  id: string;
  name: string;
  state: string;
  stateName: string;
  population: number;
};

export const cities: CityNode[] = ${asJson(cities)};

export const airports: AirportNode[] = ${asJson(airports)};

export const stations: StationNode[] = ${asJson(stations)};

export const sourceNotes = {
  generatedAt: ${JSON.stringify(new Date().toISOString())},
  citySource: ${JSON.stringify(CITY_SOURCE)},
  airportSource: "USDOT BTS / FAA NTAD Aviation Facilities FeatureServer, queried for selected major airport ARPT_ID values",
  stationSource: "USDOT BTS / Amtrak NTAD Amtrak Stations FeatureServer, StnType = TRAIN",
  model: "Offline research-weighted isochrone model: great-circle coordinates, road/air/rail route factors, airport terminal/access overhead, Amtrak station access, and fastest-mode selection. It is not a live timetable or turn-by-turn routing engine.",
} as const;
`;

  const outDir = path.join(root, "src", "data");
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, "travel-data.ts"), output);
  console.log(
    `wrote src/data/travel-data.ts with ${cities.length} cities, ${airports.length} airports, ${stations.length} train stations`,
  );
}

async function fetchCities() {
  const csv = await fetchText(CITY_SOURCE);
  const [headerLine, ...lines] = csv.trim().split(/\r?\n/);
  const headers = parseCsvLine(headerLine);
  const rows = lines.map((line) => objectFromCsv(headers, parseCsvLine(line)));

  return rows
    .filter((row) => stateNames.has(row.State))
    .map((row) => ({
      id: slug(`${row.City}-${stateAbbreviations.get(row.State)}`),
      name: row.City,
      state: stateAbbreviations.get(row.State),
      stateName: row.State,
      population: Number(row.Population),
      lat: Number(row.lat),
      lon: Number(row.lon),
    }))
    .filter(
      (city) =>
        city.state &&
        Number.isFinite(city.population) &&
        Number.isFinite(city.lat) &&
        Number.isFinite(city.lon),
    )
    .sort((a, b) => b.population - a.population)
    .slice(0, 300);
}

async function fetchAirports() {
  const ids = [...airportTierById.keys()];
  const where = `ARPT_ID IN (${ids.map((id) => `'${id}'`).join(",")})`;
  const json = await fetchJson(
    withQuery(AIRPORT_SOURCE, {
      f: "json",
      where,
      outFields:
        "ARPT_ID,ARPT_NAME,CITY,STATE_CODE,LAT_DECIMAL,LONG_DECIMAL,DIST_CITY_TO_AIRPORT",
      returnGeometry: "false",
      resultRecordCount: "200",
    }),
  );

  const features = json.features ?? [];
  const missing = ids.filter(
    (id) =>
      !features.some((feature) => feature.attributes?.ARPT_ID === id),
  );

  if (missing.length) {
    throw new Error(`Missing airport IDs from BTS response: ${missing.join(", ")}`);
  }

  return features
    .map((feature) => {
      const airport = feature.attributes;
      const tier = airportTierById.get(airport.ARPT_ID);
      return {
        id: airport.ARPT_ID,
        name: titleCase(airport.ARPT_NAME),
        city: titleCase(airport.CITY),
        state: airport.STATE_CODE,
        lat: Number(airport.LAT_DECIMAL),
        lon: Number(airport.LONG_DECIMAL),
        tier,
        accessMinutes: terminalMinutes(tier),
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}

async function fetchStations() {
  const json = await fetchJson(
    withQuery(AMTRAK_SOURCE, {
      f: "json",
      where: "StnType='TRAIN'",
      outFields: "Code,StationName,City,State,lat,lon,StnType",
      returnGeometry: "false",
      resultRecordCount: "2000",
    }),
  );

  return (json.features ?? [])
    .map((feature) => {
      const station = feature.attributes;
      return {
        id: station.Code,
        name: station.StationName,
        city: station.City,
        state: station.State,
        lat: Number(station.lat),
        lon: Number(station.lon),
      };
    })
    .filter(
      (station) =>
        station.id &&
        Number.isFinite(station.lat) &&
        Number.isFinite(station.lon),
    )
    .sort((a, b) => a.id.localeCompare(b.id));
}

async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${url} returned ${response.status}`);
  }

  return response.text();
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${url} returned ${response.status}`);
  }

  return response.json();
}

function withQuery(url, params) {
  return `${url}?${new URLSearchParams(params)}`;
}

function parseCsvLine(line) {
  const cells = [];
  let current = "";
  let quoted = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const next = line[index + 1];

    if (char === '"' && next === '"') {
      current += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      cells.push(current);
      current = "";
    } else {
      current += char;
    }
  }

  cells.push(current);
  return cells;
}

function objectFromCsv(headers, values) {
  return Object.fromEntries(headers.map((header, index) => [header, values[index]]));
}

function terminalMinutes(tier) {
  if (tier === "mega") return 72;
  if (tier === "large") return 58;
  if (tier === "medium") return 48;
  return 38;
}

function titleCase(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
    .replace(/\bIntl\b/g, "Intl")
    .replace(/\bMuni\b/g, "Muni")
    .replace(/\bNtl\b/g, "Natl")
    .replace(/\bF L D\b/g, "Fld");
}

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function asJson(value) {
  return JSON.stringify(value, null, 2);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
