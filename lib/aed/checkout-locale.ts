// Language handling for Stripe Checkout sessions started from the site. Pure (no Stripe import) so the route,
// the session builders and the tests share it. Thai is the default and its output must stay exactly as it was.
import { LOCALE_META, contentLocale, localizePath, type Locale } from "@/lib/i18n/config";
import { parseLang } from "./lead-validation";
import { packages as enPackages } from "@/lib/i18n/dictionaries/en/packages";
import { packages as zhPackages } from "@/lib/i18n/dictionaries/zh/packages";

/** Only a literal non-default locale code ("en", "zh") selects that language (same rule as the lead form); everything else is Thai. */
export const parseCheckoutLang = (v: unknown): Locale => parseLang(v);

/** Stripe Checkout `locale`: Thai sessions have always sent "th", English sends "en", Chinese "zh". */
export const stripeLocale = (lang: Locale): "th" | "en" | "zh" => LOCALE_META[lang].stripe;

/** Success/cancel URLs: Thai is byte-identical to the old unprefixed URLs, other locales live under /<locale>. */
export function checkoutReturnUrls(site: string, returnPath: string, lang: Locale): { success: string; cancel: string } {
  const base = site.replace(/\/$/, "");
  return {
    success: `${base}${localizePath("/aed/checkout/success", lang)}?session_id={CHECKOUT_SESSION_ID}`,
    cancel: `${base}${localizePath(returnPath, lang)}?checkout=cancelled`,
  };
}

/** Stripe metadata for the language (read back by the webhook to pick the customer email language). */
export function langMetadata(lang: Locale): Record<string, string> {
  return { lang };
}

/** Exact amount for customer copy: Thai "฿53,393" (as thbExact), English "THB 53,393" / "THB 42,798.93", Chinese "53,393 泰铢". */
export function totalLabel(n: number, lang: Locale): string {
  const digits = n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
  if (lang === "zh") return `${digits} 泰铢`;
  return contentLocale(lang) === "en" ? `THB ${digits}` : `฿${digits}`;
}

/** Language recorded on a Stripe session (absent → Thai, which covers every session created before this change). */
export const langFromMetadata = (metadata: Record<string, string> | null | undefined): Locale => parseLang(metadata?.lang);

type LineCopy = { name: string; description: string; vat: string; branchLabel: string };

/**
 * Customer-visible text on the Stripe page. Thai values are the strings the checkout has always sent.
 * English product names stay as in the catalogue (machine names are already Latin); English set names pass
 * the Thai catalogue name through unchanged (kept as it was). Chinese takes the set name from the packages
 * dictionary (zh, else en), so no Thai reaches a Chinese buyer.
 */
export function orderLineCopy(
  lang: Locale,
  item: { name: string },
  bundle: { id?: string; name: string; parts: { label: string }[] } | null,
): LineCopy {
  if (lang === "zh") {
    const setName = bundle ? zhSetName(bundle) : "";
    return {
      name: bundle ? (setName.endsWith("套装") ? `AED ${setName}` : `AED 套装 — ${setName}`) : `AED ${item.name}`,
      description: bundle ? "套装价格，不含增值税" : "单台价格，不含增值税",
      vat: "增值税 7%",
      branchLabel: "分支机构（用于开具税务发票）",
    };
  }
  if (contentLocale(lang) === "en") {
    return {
      name: bundle ? `AED set — ${bundle.name}` : `AED ${item.name}`,
      description: bundle ? "Price ex VAT" : "Price ex VAT per unit",
      vat: "VAT 7%",
      branchLabel: "Branch (for the tax invoice)",
    };
  }
  return {
    name: bundle ? `ชุด AED — ${bundle.name}` : `AED ${item.name}`,
    description: bundle ? `ราคา ex VAT · ในชุด: ${bundle.parts.map((p) => p.label).join(" · ")}`.slice(0, 500) : "ราคา ex VAT ต่อเครื่อง",
    vat: "ภาษีมูลค่าเพิ่ม 7%",
    branchLabel: "สาขา (สำหรับใบกำกับภาษี)",
  };
}

type SetId = keyof typeof enPackages.sets.bundles;

/** Chinese set name: zh packages dictionary, then the English one, then the catalogue name. */
function zhSetName(bundle: { id?: string; name: string }): string {
  const id = bundle.id as SetId | undefined;
  if (!id || !(id in enPackages.sets.bundles)) return bundle.name;
  return zhPackages.sets?.bundles?.[id]?.name || enPackages.sets.bundles[id].name;
}
