import { contours as d3Contours, geoIdentity, geoPath, type GeoProjection } from "d3";
import type { CityNode } from "../data/travel-data";
import { estimateRoute, type TravelData, type TravelMode } from "./travelModel";

export const contourThresholds = [1, 2, 4, 6, 8, 12];

type BuildReachContoursOptions = {
  width: number;
  height: number;
  origin: CityNode;
  mode: TravelMode;
  projection: GeoProjection;
  data: TravelData;
};

export function buildReachContours({
  width,
  height,
  origin,
  mode,
  projection,
  data,
}: BuildReachContoursOptions) {
  const step = 12;
  const columns = Math.ceil(width / step);
  const rows = Math.ceil(height / step);
  const values: number[] = [];

  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < columns; x += 1) {
      const lonLat = projection.invert?.([x * step, y * step]);
      if (!lonLat) {
        values.push(Number.POSITIVE_INFINITY);
        continue;
      }

      const route = estimateRoute(
        origin,
        { lon: lonLat[0], lat: lonLat[1] },
        data,
        mode,
      );
      values.push(route.hours);
    }
  }

  const contourPath = geoPath(geoIdentity().scale(step));

  return contourThresholds
    .map((hours) => {
      const reachValues = values.map((value) =>
        Number.isFinite(value) ? hours - value : -999,
      );
      const contour = d3Contours()
        .size([columns, rows])
        .smooth(true)
        .thresholds([0])(reachValues)[0];

      return {
        hours,
        path: contour ? contourPath(contour) ?? "" : "",
      };
    })
    .filter((contour) => contour.path);
}
