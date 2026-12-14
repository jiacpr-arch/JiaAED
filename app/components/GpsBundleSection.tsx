import Image from "next/image";
import { gpsImage } from "@/lib/aed/gps";
import { SectionHeading } from "./SectionHeading";

export function GpsBundleSection({
  features: gpsFeatures,
  copy,
}: {
  features: { icon: string; title: string; desc: string }[];
  copy: { badge: string; title: string; subtitle: string; imageAlt: string };
}) {
  return (
    <section className="max-w-6xl mx-auto px-4">
      <SectionHeading
        badge={copy.badge}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="grid md:grid-cols-2 gap-8 items-center mt-8">
        <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden border border-gray-800 bg-gray-900">
          <Image
            src={gpsImage}
            alt={copy.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="space-y-4">
          {gpsFeatures.map((f) => (
            <div key={f.title} className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">{f.icon}</span>
              <div>
                <div className="font-semibold text-white">{f.title}</div>
                <div className="text-sm text-gray-400">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
