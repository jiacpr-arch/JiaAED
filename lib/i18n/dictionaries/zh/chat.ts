import type { DeepPartial } from "../../deep-merge";
import type { chat as Th } from "../th/chat";

// Simplified Chinese. Missing keys fall back to English.
export const chat: DeepPartial<typeof Th> = {};
