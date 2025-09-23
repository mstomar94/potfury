// src/types/common.ts

import { LatLngTuple } from "leaflet";
import Pothole from "./Pothole";

/** Represents a possible pain value for pothole severity */
export interface PainValue {
  value: number;
  label: string;
  emoji?: string;
}

/** (Re-)export Pothole type */
export type { Pothole };

/** Handler to set an error message globally */
export type SetErrorHandler = (msg: string | null) => void;

/** Emoji map for rating display on the map, 1–5 only */
export const painRatingEmoji: Record<number, string> = {
  1: "😐",
  2: "😬",
  3: "😱",
  4: "😨",
  5: "🤯"
};

/** Map center types for consistency */
export type SetLatLng = (position: LatLngTuple) => void;

/** Handler types for pothole actions */
export type HandleFixedFn = (
  id: string,
  setPotholes: React.Dispatch<React.SetStateAction<Pothole[]>>,
  setSelectedPothole: React.Dispatch<React.SetStateAction<Pothole | null>>,
  setError: SetErrorHandler,
  fixed?: boolean
) => Promise<void>;

export type HandleUpvoteFn = (
  id: string,
  setPotholes: React.Dispatch<React.SetStateAction<Pothole[]>>,
  setSelectedPothole: React.Dispatch<React.SetStateAction<Pothole | null>>,
  setError: SetErrorHandler
) => Promise<void>;
