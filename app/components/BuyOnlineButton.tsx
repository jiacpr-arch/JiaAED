// "Pay online" form for one AED — posts to /api/checkout, which redirects to
// Stripe. Plain <form> (no client JS). Renders nothing until checkout is on
// (STRIPE_SECRET_KEY set) so the button can't appear before payments work.
import { checkoutEnabled, findCheckoutItem, paymentMethods, paymentMethodsLabel, thbExact } from "@/lib/aed/checkout";
import { totalLabel } from "@/lib/aed/checkout-locale";
import { defaultLocale, type Locale } from "@/lib/i18n/config";
import { usesEnglishContent } from "@/lib/i18n/pick";
import { tpl } from "@/lib/i18n/format";
import { checkout as enCheckout } from "@/lib/i18n/dictionaries/en/checkout";
import { checkout as zhCheckout } from "@/lib/i18n/dictionaries/zh/checkout";

export function BuyOnlineButton({
  productId,
  className,
  noteClassName,
  label,
  lang = "th",
}: {
  productId: string;
  className: string;
  noteClassName?: string;
  /** Overrides the default button label (Thai: "ซื้อออนไลน์ · ชำระทันที"; English: "Buy online · pay now"; Chinese: from the zh checkout dictionary). */
  label?: string;
  /** Page language: posted to /api/checkout so Stripe opens in it and returns to /en, /zh pages. Default Thai. */
  lang?: Locale;
}) {
  const item = findCheckoutItem(productId);
  if (!item || !checkoutEnabled()) return null;
  // Chinese labels over the English ones (any key not yet translated keeps its English text).
  const buy = lang === "zh" ? { ...enCheckout.buy, ...zhCheckout.buy } : enCheckout.buy;
  const english = usesEnglishContent(lang);
  const note =
    english
      ? tpl(buy.note, {
          methods: paymentMethods()
            .map((m) => (m === "card" ? buy.methodCard : buy.methodPromptPay))
            .join(buy.methodJoiner),
          price: totalLabel(item.gross, lang),
        })
      : `${paymentMethodsLabel()} · รวม VAT ${thbExact(item.gross)} · ออกใบกำกับภาษีได้`;
  return (
    // target="_top": /aed/yuwell-y2 is embedded in an iframe on jia1669.com and
    // Stripe Checkout refuses to load inside a frame — open it in the full window.
    <form action="/api/checkout" method="post" target="_top" className="contents">
      <input type="hidden" name="productId" value={item.id} />
      {lang !== defaultLocale && <input type="hidden" name="lang" value={lang} />}
      <button type="submit" className={className} data-cta={`buy_online_${item.id}`} data-product={item.id}>
        {label ?? (english ? buy.label : "ซื้อออนไลน์ · ชำระทันที")}
      </button>
      <p className={noteClassName}>{note}</p>
    </form>
  );
}

/** Struck-through former price, e.g. <del>฿59,999</del>. */
export function WasPrice({ amount, className }: { amount: number | null; className?: string }) {
  if (amount == null) return null;
  return (
    <del className={className} aria-label={`ราคาเดิม ฿${amount.toLocaleString("en-US")}`}>
      ฿{amount.toLocaleString("en-US")}
    </del>
  );
}
