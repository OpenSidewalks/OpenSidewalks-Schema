import { Feature, Polygon } from "geojson";

import { BasePolygonFields } from "./base-polygon-fields";

interface PublicTransportShelterPolygonFields extends BasePolygonFields {
  public_transport: "shelter";
}

/**
 * A shelter for waiting public transit passengers, mapped as a polygon.
 */
export type PublicTransportShelterPolygon =
  Feature<Polygon, PublicTransportShelterPolygonFields>;
