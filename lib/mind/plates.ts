import manifest from "./plates.generated.json";

/** Ids of the derived plates in public/mind (built by scripts/prep-mind-assets.py). */
export type PlateId = keyof typeof manifest;

export type Plate = { src: string; w: number; h: number };

export const plate = (id: PlateId): Plate => manifest[id];
