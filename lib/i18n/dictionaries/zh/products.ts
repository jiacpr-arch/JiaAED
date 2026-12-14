import type { DeepPartial } from "../../deep-merge";
import type { products as Th } from "../th/products";

// Simplified Chinese. Missing keys fall back to English.
export const products: DeepPartial<typeof Th> = {};
