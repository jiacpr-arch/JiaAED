// Simplified Chinese overrides. Structural only for now: everything missing here falls back to English
// (see get-dictionary.ts, which deep-merges this over ./en). Add translations domain by domain, using the
// same key paths as ./th; dictionaries.test.ts rejects stray keys and empty strings.
import type { DeepPartial } from "../deep-merge";
import type { Dictionary } from "./th";

const zh: DeepPartial<Dictionary> = {};

export default zh;
