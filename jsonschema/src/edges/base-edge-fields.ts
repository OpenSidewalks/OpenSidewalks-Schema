import { CrossSlope, Foot } from "fields";
import { NodeID } from "../nodes/base-node-fields";

/**
 * @minLength 1
 */
export type EdgeID = string;

export interface BaseEdgeFields {
  _id: EdgeID;
  _u_id: NodeID;
  _v_id: NodeID;
  /** Transverse slope as rise divided by horizontal run, or "unknown". Positive values rise from left to right when facing the edge's forward direction. */
  cross_slope?: CrossSlope;
  foot?: Foot;
}
