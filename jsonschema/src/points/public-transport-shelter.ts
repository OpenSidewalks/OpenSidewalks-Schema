import { Feature, Point } from "geojson";

import { BasePointFields } from "./base-point-fields";

interface PublicTransportShelterPointFields extends BasePointFields {
  public_transport: "shelter";
}

/**
 * A shelter for waiting public transit passengers, mapped as a point.
 */
export type PublicTransportShelterPoint =
  Feature<Point, PublicTransportShelterPointFields>;
