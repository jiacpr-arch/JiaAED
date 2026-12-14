// Aggregator: one module per domain under ./th (Thai is the source of truth for the shape).
// Adding a domain = a new file in ./th and ./en plus one line in each aggregator.
import { about } from "./th/about";
import { common } from "./th/common";
import { faq } from "./th/faq";
import { home } from "./th/home";
import { languageSwitcher, meta } from "./th/meta";
import { quote } from "./th/quote";

const th = { meta, languageSwitcher, common, home, quote, about, faq };

export default th;
export type Dictionary = typeof th;
