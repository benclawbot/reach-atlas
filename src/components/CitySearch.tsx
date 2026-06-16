import { Search } from "lucide-react";
import type { CityNode } from "../data/travel-data";

type CitySearchProps = {
  cities: CityNode[];
  selectedCityId: string;
  onSelectCity: (cityId: string) => void;
};

export function CitySearch({
  cities,
  selectedCityId,
  onSelectCity,
}: CitySearchProps) {
  const selectedCity = cities.find((city) => city.id === selectedCityId);

  return (
    <section className="city-panel" aria-labelledby="city-picker-label">
      <label id="city-picker-label" htmlFor="city-picker">
        Origin city
      </label>
      <div className="select-shell">
        <Search size={17} aria-hidden="true" />
        <select
          id="city-picker"
          value={selectedCityId}
          onChange={(event) => onSelectCity(event.target.value)}
        >
          {cities.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}, {city.state}
            </option>
          ))}
        </select>
      </div>
      {selectedCity ? (
        <p className="city-meta">
          Rank {cities.findIndex((city) => city.id === selectedCity.id) + 1} of{" "}
          {cities.length} by population
        </p>
      ) : null}
    </section>
  );
}
