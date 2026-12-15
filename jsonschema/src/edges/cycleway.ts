import { Feature, LineString } from "geojson";

import { BaseEdgeFields } from "./base-edge-fields";
import {
  CrossSlope,
  Description,
  Incline,
  Length,
  Name,
  Surface,
  Width,
} from "../fields";

interface CyclewayIdentifyingFields extends BaseEdgeFields {
  highway: "cycleway";
}

export interface CyclewayFields extends CyclewayIdentifyingFields {
  cross_slope?: CrossSlope;
  description?: Description;
  incline?: Incline;
  length?: Length;
  name?: Name;
  surface?: Surface;
  width?: Width;
}

/**
 * A path dedicated to cyclists and physically separated from vehicle traffic.
 */
export type Cycleway = Feature<LineString, CyclewayFields>;
