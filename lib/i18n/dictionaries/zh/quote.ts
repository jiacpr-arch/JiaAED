import type { DeepPartial } from "../../deep-merge";
import type { quote as Th } from "../th/quote";

// Simplified Chinese. Missing keys fall back to English.
export const quote: DeepPartial<typeof Th> = {};
