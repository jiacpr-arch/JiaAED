import type { Locale } from "@/lib/i18n/config";
import { money } from "@/lib/i18n/format";

/** Struck-through former price in the page language, e.g. <del>฿59,999</del> / <del>THB 59,999</del>. */
export function WasPriceI18n({ amount, lang, label, className }: { amount: number | null; lang: Locale; label: string; className?: string }) {
  if (amount == null) return null;
  return (
    <del className={className} aria-label={`${label} ${money(amount, lang)}`}>
      {money(amount, lang)}
    </del>
  );
}
