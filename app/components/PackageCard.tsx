import Image from "next/image";
import Link from "next/link";
import type { AcquisitionPackage } from "@/lib/aed/packages";

import { LINE_OA } from "@/lib/aed/line";
import { localizePath } from "@/lib/i18n/config";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";
import { packageText } from "@/lib/i18n/products";

export async function PackageCard({
  pkg,
  lineCta = "package_card",
}: {
  pkg: AcquisitionPackage;
  lineCta?: string;
}) {
  const lang = await getLocale();
  const { packages: t, common } = await getDictionary();
  const text = packageText(t, lang, pkg, common.catalog.priceOnRequest);
  const KIND_LABEL = t.shared.kind;
  // Two visual families so the grid scans at a glance: rent = yellow (brand
  // accent), buy = white/silver "ownership". Buy also gets a fallback badge so
  // it never looks recessive next to the badged rental cards.
  const isBuy = pkg.kind === "buy";
  const displayBadge = text.badge ?? (isBuy ? t.shared.ownerBadge : null);

  return (
    <div
      className={`package-card relative rounded-2xl border p-6 flex flex-col bg-gray-900 ${
        text.badge
          ? "border-yellow-400/60 shadow-lg shadow-yellow-400/10"
          : isBuy
            ? "border-gray-400/50 shadow-lg shadow-white/5"
            : "border-gray-800"
      }`}
    >
      {displayBadge && (
        <div
          className={`absolute -top-3 left-1/2 -translate-x-1/2 z-10 text-xs font-bold px-4 py-1 rounded-full ${
            text.badge ? "bg-yellow-400 text-yellow-900" : "bg-gray-200 text-gray-900"
          }`}
        >
          {displayBadge}
        </div>
      )}

      {pkg.image && (
        <div className="relative h-36 -mx-6 -mt-6 mb-4 rounded-t-2xl overflow-hidden bg-white">
          <Image
            src={pkg.image}
            alt={text.imageAlt}
            fill
            className="object-contain p-2"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        </div>
      )}

      <div
        className={`inline-block w-fit text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${
          isBuy ? "bg-white/10 text-gray-200" : "bg-yellow-400/10 text-yellow-400"
        }`}
      >
        {KIND_LABEL[pkg.kind]}
      </div>
      <h3 className="font-bold text-xl text-white mt-2">{pkg.name}</h3>
      <div className={`text-sm mb-3 ${isBuy ? "text-gray-300" : "text-yellow-400/90"}`}>
        {text.nameLocal}
      </div>
      <p className="text-sm text-gray-400 mb-4">{text.tagline}</p>

      {/* No struck-through "was" price: the credit/government price in priceNote is a
          different payment term, not a former price — striking it through would
          advertise a discount that doesn't exist. */}
      <div className="mb-1 flex items-end gap-2">
        <span className={`text-3xl font-black ${isBuy ? "text-white" : "text-yellow-400"}`}>
          {text.priceLabel}
        </span>
      </div>
      <div className="text-gray-500 text-xs mb-4">{text.priceNote}</div>

      <ul className="space-y-1.5 mb-5 flex-1">
        {text.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
            <span className={`flex-shrink-0 mt-0.5 ${isBuy ? "text-gray-200" : "text-yellow-400"}`}>✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="rounded-xl bg-gray-950 border border-gray-800 px-3 py-2 text-xs text-gray-400 mb-4">
        <span className="text-gray-500">{t.shared.bestFor}</span> {text.bestFor}
      </div>

      <div className="flex flex-col gap-2">
        <a
          href={LINE_OA}
          target="_blank"
          rel="noopener noreferrer"
          data-line-cta={lineCta}
          data-product={pkg.ctaProductHint}
          className={`text-center font-semibold py-3 rounded-full transition-colors ${
            text.badge
              ? "bg-yellow-400 text-yellow-900 hover:bg-yellow-300"
              : "bg-[#06C755] text-white hover:bg-[#05a847]"
          }`}
        >
          {t.shared.ask}
        </a>
        {pkg.href && (
          <Link
            href={localizePath(pkg.href, lang)}
            className={`text-center text-sm font-medium py-1 ${
              isBuy ? "text-gray-300 hover:text-white" : "text-yellow-400/80 hover:text-yellow-300"
            }`}
          >
            {t.shared.details}
          </Link>
        )}
      </div>
    </div>
  );
}
