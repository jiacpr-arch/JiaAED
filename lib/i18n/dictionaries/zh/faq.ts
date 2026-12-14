import type { DeepPartial } from "../../deep-merge";
import type { faq as Th } from "../th/faq";

// Simplified Chinese. Missing keys fall back to English.
export const faq: DeepPartial<typeof Th> = {};
