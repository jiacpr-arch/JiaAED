import type { DeepPartial } from "../../deep-merge";
import type { languageSwitcher as ThSwitcher, meta as ThMeta } from "../th/meta";

// Simplified Chinese. Missing keys fall back to English.
export const meta: DeepPartial<typeof ThMeta> = {};
export const languageSwitcher: DeepPartial<typeof ThSwitcher> = {};
