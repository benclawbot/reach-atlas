import { useMemo, useState } from "react";
import { Activity, Database, MapPin } from "lucide-react";
import { CitySearch } from "./components/CitySearch";
import { IsochroneMap } from "./components/IsochroneMap";
import { ModeControl } from "./components/ModeControl";
import { StatsPanel } from "./components/StatsPanel";
import { airports, cities, sourceNotes, stations } from "./data/travel-data";
import { estimateRoute, findNearestNode, type TravelMode } from "./lib/travelModel";

const DEFAULT_CITY_ID = "chicago-il";

function App() {
  const [selectedCityId, setSelectedCityId] = useState(DEFAULT_CITY_ID);
  const [mode, setMode] = useState<TravelMode>("best");
  const selectedCity =
    cities.find((city) => city.id === selectedCityId) ?? cities[0];

  const rankedCities = useMemo(
    () =>
      cities
        .filter((city) => city.id !== selectedCity.id)
        .map((city) => ({
          city,
          route: estimateRoute(
            selectedCity,
            city,
            { airports, stations },
            mode,
          ),
        }))
        .filter(({ route }) => Number.isFinite(route.hours))
        .sort((a, b) => a.route.hours - b.route.hours),
    [mode, selectedCity],
  );

  const nearestAirport = useMemo(
    () => findNearestNode(selectedCity, airports),
    [selectedCity],
  );
  const nearestStation = useMemo(
    () => findNearestNode(selectedCity, stations),
    [selectedCity],
  );

  return (
    <main className="app-shell">
      <section className="control-rail" aria-label="Map controls">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <Activity size={24} />
          </div>
          <div>
            <p className="eyebrow">United States multimodal isochrones</p>
            <h1>Reach Atlas</h1>
          </div>
        </div>

        <CitySearch
          cities={cities}
          selectedCityId={selectedCity.id}
          onSelectCity={setSelectedCityId}
        />

        <ModeControl mode={mode} onModeChange={setMode} />

        <StatsPanel
          selectedCity={selectedCity}
          rankedCities={rankedCities}
          nearestAirport={nearestAirport}
          nearestStation={nearestStation}
          mode={mode}
        />

        <section className="method-panel" aria-labelledby="method-title">
          <div className="panel-heading">
            <Database size={17} />
            <h2 id="method-title">Data Snapshot</h2>
          </div>
          <dl className="source-list">
            <div>
              <dt>Cities</dt>
              <dd>Top 300 from a public US city population/coordinate file.</dd>
            </div>
            <div>
              <dt>Air</dt>
              <dd>73 major airports from USDOT BTS/FAA NTAD coordinates.</dd>
            </div>
            <div>
              <dt>Rail</dt>
              <dd>564 train stations from USDOT BTS/Amtrak NTAD points.</dd>
            </div>
          </dl>
          <p className="fine-print">{sourceNotes.model}</p>
        </section>
      </section>

      <section className="map-stage" aria-label="Isochrone map">
        <div className="map-topline">
          <div>
            <p className="eyebrow">Origin</p>
            <h2>
              <MapPin size={22} aria-hidden="true" />
              {selectedCity.name}, {selectedCity.state}
            </h2>
          </div>
          <p className="population-pill">
            {selectedCity.population.toLocaleString()} population seed
          </p>
        </div>

        <IsochroneMap
          origin={selectedCity}
          mode={mode}
          cities={cities}
          rankedCities={rankedCities.slice(0, 90)}
          airports={airports}
          stations={stations}
        />
      </section>
    </main>
  );
}

export default App;
