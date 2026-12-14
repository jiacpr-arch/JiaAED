import type { DeepPartial } from "../../deep-merge";
import type { legal as Th } from "../th/legal";

// Simplified Chinese. Missing keys fall back to English.
export const legal: DeepPartial<typeof Th> = {};
