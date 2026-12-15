import {
  CrossSlope,
  Incline,
  RoadsidePresence,
  RoadsideSeparation,
  SidewalkPresence,
  Surface,
  Width,
} from "../../fields";

export interface RoadsideFields {
  "sidewalk:left"?: SidewalkPresence;
  "sidewalk:right"?: SidewalkPresence;

  roadside?: RoadsidePresence;
  "roadside:left"?: RoadsidePresence;
  "roadside:right"?: RoadsidePresence;
  "roadside:left:total_width"?: Width;
  "roadside:right:total_width"?: Width;

  bike_lane?: RoadsidePresence;
  "bike_lane:left"?: RoadsidePresence;
  "bike_lane:right"?: RoadsidePresence;
  paved_shoulder?: RoadsidePresence;
  "paved_shoulder:left"?: RoadsidePresence;
  "paved_shoulder:right"?: RoadsidePresence;
  unpaved_shoulder?: RoadsidePresence;
  "unpaved_shoulder:left"?: RoadsidePresence;
  "unpaved_shoulder:right"?: RoadsidePresence;
  sideslope?: RoadsidePresence;
  "sideslope:left"?: RoadsidePresence;
  "sideslope:right"?: RoadsidePresence;

  "bike_lane:surface"?: Surface;
  "bike_lane:left:surface"?: Surface;
  "bike_lane:right:surface"?: Surface;
  "paved_shoulder:surface"?: Surface;
  "paved_shoulder:left:surface"?: Surface;
  "paved_shoulder:right:surface"?: Surface;
  "unpaved_shoulder:surface"?: Surface;
  "unpaved_shoulder:left:surface"?: Surface;
  "unpaved_shoulder:right:surface"?: Surface;
  "sideslope:surface"?: Surface;
  "sideslope:left:surface"?: Surface;
  "sideslope:right:surface"?: Surface;

  "bike_lane:width"?: Width;
  "bike_lane:left:width"?: Width;
  "bike_lane:right:width"?: Width;
  "paved_shoulder:width"?: Width;
  "paved_shoulder:left:width"?: Width;
  "paved_shoulder:right:width"?: Width;
  "unpaved_shoulder:width"?: Width;
  "unpaved_shoulder:left:width"?: Width;
  "unpaved_shoulder:right:width"?: Width;
  "sideslope:width"?: Width;
  "sideslope:left:width"?: Width;
  "sideslope:right:width"?: Width;

  "bike_lane:incline"?: Incline;
  "bike_lane:left:incline"?: Incline;
  "bike_lane:right:incline"?: Incline;
  "paved_shoulder:incline"?: Incline;
  "paved_shoulder:left:incline"?: Incline;
  "paved_shoulder:right:incline"?: Incline;
  "unpaved_shoulder:incline"?: Incline;
  "unpaved_shoulder:left:incline"?: Incline;
  "unpaved_shoulder:right:incline"?: Incline;
  "sideslope:incline"?: Incline;
  "sideslope:left:incline"?: Incline;
  "sideslope:right:incline"?: Incline;

  "bike_lane:cross_slope"?: CrossSlope;
  "bike_lane:left:cross_slope"?: CrossSlope;
  "bike_lane:right:cross_slope"?: CrossSlope;
  "paved_shoulder:cross_slope"?: CrossSlope;
  "paved_shoulder:left:cross_slope"?: CrossSlope;
  "paved_shoulder:right:cross_slope"?: CrossSlope;
  "unpaved_shoulder:cross_slope"?: CrossSlope;
  "unpaved_shoulder:left:cross_slope"?: CrossSlope;
  "unpaved_shoulder:right:cross_slope"?: CrossSlope;
  "sideslope:cross_slope"?: CrossSlope;
  "sideslope:left:cross_slope"?: CrossSlope;
  "sideslope:right:cross_slope"?: CrossSlope;

  "bike_lane:separation"?: RoadsideSeparation;
  "bike_lane:left:separation"?: RoadsideSeparation;
  "bike_lane:right:separation"?: RoadsideSeparation;
  "paved_shoulder:separation"?: RoadsideSeparation;
  "paved_shoulder:left:separation"?: RoadsideSeparation;
  "paved_shoulder:right:separation"?: RoadsideSeparation;
  "unpaved_shoulder:separation"?: RoadsideSeparation;
  "unpaved_shoulder:left:separation"?: RoadsideSeparation;
  "unpaved_shoulder:right:separation"?: RoadsideSeparation;
  "sideslope:separation"?: RoadsideSeparation;
  "sideslope:left:separation"?: RoadsideSeparation;
  "sideslope:right:separation"?: RoadsideSeparation;
}
