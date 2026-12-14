import Image from "next/image";
import Link from "next/link";
import { dashboardShot } from "@/lib/aed/gps";
import { SectionHeading } from "./SectionHeading";

export function CloudDashboardSection({
  features: dashboardFeatures,
  copy,
  monitoringHref,
  shotAlt,
  caption,
}: {
  features: string[];
  copy: { badge: string; title: string; subtitle: string; link: string };
  monitoringHref: string;
  shotAlt: string;
  /** Already filled in with the snapshot date. */
  caption: string;
}) {
  return (
    <section className="max-w-6xl mx-auto px-4">
      <SectionHeading
        badge={copy.badge}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="grid md:grid-cols-2 gap-8 items-center mt-8">
        <div className="order-2 md:order-1">
          <ul className="space-y-3">
            {dashboardFeatures.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-gray-300">
                <span className="text-green-400 flex-shrink-0 mt-0.5">✅</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <Link href={monitoringHref} data-cta="cloud_section_monitoring" className="mt-5 inline-block text-sm font-bold underline underline-offset-4">
            {copy.link}
          </Link>
        </div>

        <figure className="m-0 order-1 md:order-2 overflow-hidden rounded-2xl border border-gray-800 bg-white">
          <Image
            src={dashboardShot.src}
            width={dashboardShot.width}
            height={dashboardShot.height}
            alt={shotAlt}
            className="h-auto w-full"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <figcaption className="bg-gray-900 px-4 py-2 text-[11px] text-gray-400">
            {caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
