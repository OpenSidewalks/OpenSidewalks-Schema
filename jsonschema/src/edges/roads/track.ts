import { Feature, LineString } from "geojson";

import { BaseEdgeFields } from "../base-edge-fields";
import { RoadFields } from "./road";

/**
 * Fields that identify a track.
 */
interface TrackIdentifyingFields extends BaseEdgeFields {
  highway: "track";
}

/**
 * Fields that apply to a track.
 */
interface TrackFields extends TrackIdentifyingFields, RoadFields {}

/**
 * A road for agricultural, forestry, or similar use, often unpaved.
 */
export type Track = Feature<LineString, TrackFields>;
