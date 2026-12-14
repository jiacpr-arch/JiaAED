// Aggregator: one module per domain under ./en, each typed against its ./th sibling.
import type { Dictionary } from "./th";
import { about } from "./en/about";
import { common } from "./en/common";
import { faq } from "./en/faq";
import { home } from "./en/home";
import { languageSwitcher, meta } from "./en/meta";
import { products } from "./en/products";
import { packages } from "./en/packages";
import { checkout } from "./en/checkout";
import { chat } from "./en/chat";
import { rental } from "./en/rental";
import { gps } from "./en/gps";
import { monitoring } from "./en/monitoring";
import { legal } from "./en/legal";
import { articles } from "./en/articles";
import { misc } from "./en/misc";
import { quote } from "./en/quote";

const en: Dictionary = { meta, languageSwitcher, common, home, quote, about, faq, products, packages, checkout, chat, rental, gps, monitoring, legal, articles, misc };

export default en;
