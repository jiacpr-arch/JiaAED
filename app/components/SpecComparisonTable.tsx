import Link from "next/link";
import {
  comparisonModels as primedicModels,
  modelChooser,
  PRIMEDIC_REGULATORY,
  type PrimedicSpecRow,
  type PrimedicModelId,
} from "@/lib/aed/primedic";
import { localizePath } from "@/lib/i18n/config";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";
import { diffSpecRows, sharedSpecs } from "@/lib/i18n/products";

function Cell({ value, optional }: { value: PrimedicSpecRow["values"][PrimedicModelId]; optional: string }) {
  if (value === true) return <span className="text-green-400 font-bold">✓</span>;
  if (value === false) return <span className="text-gray-600">–</span>;
  if (value === "optional") return <span className="text-yellow-400 text-xs">{optional}</span>;
  return <span className="text-gray-300 text-xs">{value}</span>;
}

export async function SpecComparisonTable() {
  const lang = await getLocale();
  const { products: p, common } = await getDictionary();
  const t = p.specs.table;
  const L = (path: string) => localizePath(path, lang);
  const primedicDiffSpecs = diffSpecRows(p.specs, p.shared, lang);
  const primedicSharedSpecs = sharedSpecs(p.specs, PRIMEDIC_REGULATORY);
  return (
    <div>
      {/* Per-model comparison of the specs that differ */}
      <div className="overflow-x-auto rounded-2xl border border-gray-800">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="bg-gray-900">
              <th className="sticky left-0 z-10 bg-gray-900 text-left p-4 text-gray-400 font-semibold">
                {t.feature}
              </th>
              {primedicModels.map((m) => (
                <th key={m.id} className={`p-4 text-center ${m.id === "primedic-y8" ? "opacity-50" : ""}`}>
                  <div className="font-bold text-white">{m.name}</div>
                  {m.id === "primedic-y8" ? (
                    <div className="mt-1 inline-block bg-gray-800 text-gray-400 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                      {p.shared.y8Status}
                    </div>
                  ) : m.badge && (
                    <div className="mt-1 inline-block bg-yellow-400/10 text-yellow-400 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-yellow-400/20">
                      {common.catalog.recommended}
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {primedicDiffSpecs.map((row, i) => (
              <tr key={row.label} className={i % 2 ? "bg-gray-950" : "bg-gray-900/40"}>
                <td className="sticky left-0 z-10 bg-inherit p-4 text-gray-300 font-medium">
                  {row.label}
                </td>
                {primedicModels.map((m) => (
                  <td key={m.id} className={`p-4 text-center ${m.id === "primedic-y8" ? "opacity-50" : ""}`}>
                    <Cell value={row.values[m.id]} optional={p.shared.optional} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-sm text-gray-400">{common.catalog.y8Note}</p>

      {/* Who should buy which — so the buyer can decide, including "don't buy, rent" */}
      <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {modelChooser.map((c) => (
          <div
            key={c.id}
            className={`rounded-xl border p-4 ${c.id === "primedic-y2" ? "border-yellow-400/50 bg-yellow-400/5" : "border-gray-800 bg-gray-900"}`}
          >
            <div className="font-bold text-white">{p.chooser[c.id].title}</div>
            <ul className="mt-2 space-y-1 text-sm text-gray-300">
              {p.chooser[c.id].pick.map((x) => <li key={x}>✓ {x}</li>)}
              {p.chooser[c.id].skip.map((x) => <li key={x} className="text-gray-500">– {x}</li>)}
            </ul>
            {c.id === "yuwell-gps" && (
              <Link href={L("/aed/packages")} className="mt-2 inline-block text-sm font-semibold text-yellow-400 hover:text-yellow-300">{t.gpsLink}</Link>
            )}
            {c.id === "rent" && (
              <Link href={L("/aed/rental")} className="mt-2 inline-block text-sm font-semibold text-yellow-400 hover:text-yellow-300">{t.rentLink}</Link>
            )}
          </div>
        ))}
      </div>

      {/* Specs shared by both models */}
      <h3 className="text-lg font-bold text-white mt-8 mb-3">{t.sharedHeading}</h3>
      <div className="grid sm:grid-cols-2 gap-2">
        {primedicSharedSpecs.map((s) => (
          <div
            key={s.label}
            className="flex justify-between gap-3 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2.5 text-sm"
          >
            <span className="text-gray-500 flex-shrink-0">{s.label}</span>
            <span className="text-gray-200 text-right">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
