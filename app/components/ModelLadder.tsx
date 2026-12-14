import Image from "next/image";
import Link from "next/link";
import { primedicModels, yuwellGpsAed } from "@/lib/aed/primedic";
import { localizePath } from "@/lib/i18n/config";
import { money, tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

// Four-model lineup, laid out like the owner's comparison sheet (15 พ.ย. 2026):
// Y0 · Y8 (= Y0 + feedback, งดจำหน่าย) · Y8 GPS (= Y8 + tracking) · Y2 (แนะนำ).
// White cards so it reads on both the dark (/aed/primedic) and light page styles.
// Wording lives in the `products` dictionary (ladder.*); prices come from the data.
const modelPrice = (id: string) => primedicModels.find((m) => m.id === id)!.price;

type CardId = "primedic-y0" | "primedic-y8" | "yuwell-gps" | "primedic-y2";
type Card = {
  id: CardId;
  name: string;
  image: string;
  price: number | null; // null = no number to show (Y8 is no longer sold, GPS is price on request)
  discontinued?: boolean;
  recommended?: boolean;
  href: string;
};

const cards: Card[] = [
  { id: "primedic-y0", name: "HeartSave Y0", image: "/images/primedic-y-series.png", price: modelPrice("primedic-y0"), href: "/quote" },
  { id: "primedic-y8", name: "HeartSave Y8", image: "/images/primedic-y8-open.png", price: null, discontinued: true, href: "/aed/compare" },
  { id: "yuwell-gps", name: yuwellGpsAed.name, image: yuwellGpsAed.image, price: yuwellGpsAed.price, href: "/aed/packages" },
  { id: "primedic-y2", name: "Yuwell HeartSave Y2", image: "/images/primedic-y2-open.jpg", price: modelPrice("primedic-y2"), recommended: true, href: "/aed/yuwell-y2" },
];

export async function ModelLadder() {
  const lang = await getLocale();
  const { products: p, common } = await getDictionary();
  const t = p.ladder;
  const L = (path: string) => localizePath(path, lang);
  const priceText = (c: Card) =>
    c.discontinued ? p.shared.y8Status : c.price === null ? common.catalog.priceOnRequest : money(c.price, lang);

  const parts = [
    { model: "Y0", base: t.know.baseHeartSave, parts: [t.know.standardPads], note: "", best: false },
    { model: "Y8", base: t.know.baseHeartSave, parts: [t.know.feedbackPads], note: p.shared.y8Status, best: false },
    { model: "Y8 GPS", base: t.know.baseHeartSave, parts: [t.know.feedbackPads, t.know.gpsTracking], note: "", best: false },
    { model: "Y2 ⭐", base: t.know.baseY2, parts: [t.know.feedbackPads], note: "", best: true },
  ];
  const fits = [
    { name: "Y0", text: t.fits.y0 },
    { name: "Y8 GPS", text: t.fits.y8gps },
    { name: "Y2 ⭐", text: t.fits.y2 },
  ];

  return (
    <div className="text-gray-900">
      <div className="grid gap-5 pt-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const ct = t.cards[c.id];
          const callout = "callout" in ct ? ct.callout : undefined;
          const cta = "cta" in ct ? ct.cta : undefined;
          return (
            <article
              key={c.id}
              className={`relative flex flex-col rounded-2xl border-2 bg-white p-4 shadow-sm ${
                c.recommended ? "border-yellow-400 shadow-lg shadow-yellow-400/30" : "border-gray-200"
              } ${c.discontinued ? "opacity-60" : ""}`}
            >
              {callout && (
                <span
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-0.5 text-xs font-extrabold ${
                    c.recommended ? "bg-yellow-400 text-yellow-950" : "bg-yellow-200 text-gray-900"
                  }`}
                >
                  {callout}
                </span>
              )}
              <div className={`relative mt-2 aspect-[4/3] w-full overflow-hidden rounded-xl bg-white ${c.discontinued ? "hidden sm:block" : ""}`}>
                <Image
                  src={c.image}
                  alt={ct.imageAlt}
                  fill
                  className={`object-contain ${c.discontinued ? "grayscale" : ""}`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <h3 className="mt-3 text-lg font-extrabold">{c.name}</h3>
              <div className="mt-1 inline-block self-start rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold text-red-700">{ct.sub}</div>
              <ul className="mt-3 flex-1 space-y-1.5 text-sm">
                {ct.yes.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="font-bold text-green-600">✓</span>
                    <span>{x}</span>
                  </li>
                ))}
                {ct.no.map((x) => (
                  <li key={x} className="flex gap-2 text-gray-500">
                    <span className="font-bold">✗</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <div className={`mt-4 text-center text-2xl font-black ${c.discontinued ? "text-gray-500" : "text-red-600"}`}>
                {priceText(c)}
                {!c.discontinued && c.price !== null && <span className="ml-1 text-xs font-normal text-gray-500">{p.shared.exVat}</span>}
              </div>
              {!c.discontinued && cta && (
                <Link
                  href={L(c.href)}
                  className={`mt-3 rounded-full py-2 text-center text-sm font-bold ${
                    c.recommended ? "bg-yellow-400 text-yellow-950 hover:bg-yellow-300" : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                  }`}
                >
                  {cta}
                </Link>
              )}
            </article>
          );
        })}
      </div>

      {/* รู้หรือไม่ — owner found the first version confusing (15 พ.ย. 2026):
          spell it out as one machine + what's added, one row per model. */}
      <div className="mt-6 rounded-2xl border border-yellow-300 bg-yellow-50 p-5">
        <div className="text-lg font-extrabold">{t.know.title}</div>
        <p className="mt-1 text-sm text-gray-700">{t.know.text}</p>
        <div className="mt-4 space-y-2">
          {parts.map((r) => (
            <div
              key={r.model}
              className={`grid grid-cols-[4.5rem_1fr] items-center gap-3 rounded-xl bg-white p-3 text-sm font-semibold ${
                r.best ? "border-2 border-yellow-400" : ""
              } ${r.note ? "opacity-60" : ""}`}
            >
              <div className="text-lg font-black leading-tight">
                {r.model}
                {r.note && <div className="text-[10px] font-semibold text-gray-500">{r.note}</div>}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`rounded-lg px-2 py-1 text-white ${r.best ? "bg-gray-900" : "bg-red-600"}`}>{r.base}</span>
                {r.parts.map((part) => (
                  <span key={part} className="flex items-center gap-1.5">
                    <span className="text-gray-400">+</span>
                    <span className="rounded-lg bg-yellow-200 px-2 py-1">{part}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-gray-600">{t.know.footnote}</p>
      </div>

      {/* รุ่นไหนเหมาะกับใคร */}
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {fits.map((f) => (
          <div key={f.name} className="rounded-xl border border-gray-200 bg-white p-4 text-sm">
            <div className="font-extrabold text-red-600">{tpl(t.fitsTitle, { name: f.name })}</div>
            <div className="mt-1">{f.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
