export type GreenhouseType = "hydro" | "organic";

export const GREENHOUSE_TYPES: readonly GreenhouseType[] = ["hydro", "organic"];

export type Selection = Record<GreenhouseType, string[]>;
