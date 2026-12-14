// Aggregator: one module per domain under ./th (Thai is the source of truth for the shape).
// Adding a domain = a new file in ./th and ./en plus one line in each aggregator.
import { about } from "./th/about";
import { common } from "./th/common";
import { faq } from "./th/faq";
import { home } from "./th/home";
import { languageSwitcher, meta } from "./th/meta";
import { products } from "./th/products";
import { packages } from "./th/packages";
import { checkout } from "./th/checkout";
import { chat } from "./th/chat";
import { rental } from "./th/rental";
import { gps } from "./th/gps";
import { monitoring } from "./th/monitoring";
import { legal } from "./th/legal";
import { articles } from "./th/articles";
import { misc } from "./th/misc";
import { quote } from "./th/quote";

const th = { meta, languageSwitcher, common, home, quote, about, faq, products, packages, checkout, chat, rental, gps, monitoring, legal, articles, misc };

export default th;
export type Dictionary = typeof th;
