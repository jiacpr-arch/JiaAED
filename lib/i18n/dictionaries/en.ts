// Aggregator: one module per domain under ./en, each typed against its ./th sibling.
import type { Dictionary } from "./th";
import { about } from "./en/about";
import { common } from "./en/common";
import { faq } from "./en/faq";
import { home } from "./en/home";
import { languageSwitcher, meta } from "./en/meta";
import { quote } from "./en/quote";

const en: Dictionary = { meta, languageSwitcher, common, home, quote, about, faq };

export default en;
