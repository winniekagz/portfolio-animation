import { plate } from "./plates";

export type FaceMood = "wonder" | "thinking" | "smile" | "surprise" | "focus" | "laugh";

export const faceSrc = (mood: FaceMood) => plate(`face-${mood}`).src;
