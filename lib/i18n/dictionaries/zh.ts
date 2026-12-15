// Simplified Chinese overrides, one module per domain under ./zh (same key paths as ./th).
// Everything missing falls back to English (get-dictionary.ts deep-merges this over ./en).
// dictionaries.test.ts rejects stray keys and empty strings.
import type { DeepPartial } from "../deep-merge";
import type { Dictionary } from "./th";
import { common } from "./zh/common";
import { home } from "./zh/home";
import { quote } from "./zh/quote";
import { about } from "./zh/about";
import { faq } from "./zh/faq";
import { products } from "./zh/products";
import { packages } from "./zh/packages";
import { checkout } from "./zh/checkout";
import { chat } from "./zh/chat";
import { rental } from "./zh/rental";
import { gps } from "./zh/gps";
import { monitoring } from "./zh/monitoring";
import { legal } from "./zh/legal";
import { articles } from "./zh/articles";
import { misc } from "./zh/misc";
import { languageSwitcher, meta } from "./zh/meta";

const zh: DeepPartial<Dictionary> = { meta, languageSwitcher, common, home, quote, about, faq, products, packages, checkout, chat, rental, gps, monitoring, legal, articles, misc };

export default zh;
