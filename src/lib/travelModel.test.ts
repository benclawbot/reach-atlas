import { describe, expect, it } from "vitest";
import {
  estimateRoute,
  findNearestNode,
  haversineMiles,
  type TravelData,
} from "./travelModel";

const sampleData: TravelData = {
  airports: [
    {
      id: "LAX",
      name: "Los Angeles International",
      city: "Los Angeles",
      state: "CA",
      lat: 33.9416,
      lon: -118.4085,
      tier: "mega",
      accessMinutes: 45,
    },
    {
      id: "JFK",
      name: "John F. Kennedy International",
      city: "New York",
      state: "NY",
      lat: 40.6413,
      lon: -73.7781,
      tier: "mega",
      accessMinutes: 55,
    },
  ],
  stations: [
    {
      id: "LAX-US",
      name: "Los Angeles Union Station",
      city: "Los Angeles",
      state: "CA",
      lat: 34.0562,
      lon: -118.2365,
    },
    {
      id: "NYP",
      name: "New York Penn Station",
      city: "New York",
      state: "NY",
      lat: 40.7506,
      lon: -73.9935,
    },
  ],
};

describe("travel model", () => {
  it("measures geographic distance in miles", () => {
    const miles = haversineMiles(
      { lat: 34.0522, lon: -118.2437 },
      { lat: 40.7128, lon: -74.006 },
    );

    expect(miles).toBeGreaterThan(2400);
    expect(miles).toBeLessThan(2500);
  });

  it("selects air for a coast-to-coast trip while including airport access overhead", () => {
    const route = estimateRoute(
      { lat: 34.0522, lon: -118.2437 },
      { lat: 40.7128, lon: -74.006 },
      sampleData,
      "best",
    );

    expect(route.mode).toBe("air");
    expect(route.air.hours).toBeGreaterThan(6);
    expect(route.air.hours).toBeLessThan(route.drive.hours);
  });

  it("keeps short metro trips on the road because airport overhead dominates", () => {
    const route = estimateRoute(
      { lat: 34.0522, lon: -118.2437 },
      { lat: 33.7701, lon: -118.1937 },
      sampleData,
      "best",
    );

    expect(route.mode).toBe("drive");
    expect(route.drive.hours).toBeLessThan(route.air.hours);
  });

  it("keeps short trips on the road even when air-enabled reach is selected", () => {
    const route = estimateRoute(
      { lat: 40.7128, lon: -74.006 },
      { lat: 40.7357, lon: -74.1724 },
      sampleData,
      "air",
    );

    expect(route.mode).toBe("drive");
    expect(route.hours).toBeLessThan(1);
  });

  it("falls back to direct road reach when requested air data is unavailable", () => {
    const route = estimateRoute(
      { lat: 34.0522, lon: -118.2437 },
      { lat: 40.7128, lon: -74.006 },
      { airports: [], stations: sampleData.stations },
      "air",
    );

    expect(route.mode).toBe("drive");
    expect(route.hours).toBe(route.drive.hours);
  });

  it("finds the nearest transport node with access time", () => {
    const nearest = findNearestNode(
      { lat: 34.0522, lon: -118.2437 },
      sampleData.airports,
    );

    expect(nearest?.node.id).toBe("LAX");
    expect(nearest?.hours).toBeGreaterThan(0.5);
  });
});
