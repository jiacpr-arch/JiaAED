import type { DeepPartial } from "../../deep-merge";
import type { packages as Th } from "../th/packages";

// Simplified Chinese. Missing keys fall back to English.
export const packages: DeepPartial<typeof Th> = {};
