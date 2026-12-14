import type { DeepPartial } from "../../deep-merge";
import type { articles as Th } from "../th/articles";

// Simplified Chinese. Missing keys fall back to English.
export const articles: DeepPartial<typeof Th> = {};
