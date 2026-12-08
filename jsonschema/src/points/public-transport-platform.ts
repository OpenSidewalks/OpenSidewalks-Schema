import { Feature, Point } from "geojson";

import { BasePointFields } from "./base-point-fields";

interface PublicTransportPlatformPointFields extends BasePointFields {
  public_transport: "platform";
}

/**
 * A place for passengers to wait for or board public transport.
 */
export type PublicTransportPlatformPoint =
  Feature<Point, PublicTransportPlatformPointFields>;
