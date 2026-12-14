import type { DeepPartial } from "../../deep-merge";
import type { home as Th } from "../th/home";

// Simplified Chinese. Missing keys fall back to English.
export const home: DeepPartial<typeof Th> = {};
