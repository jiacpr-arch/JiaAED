import type { Metadata } from "next";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { ShortVideoRow } from "@/app/components/ShortVideo";
import { VIDEO_COPY, VIDEO_GROUPS, YOUTUBE_CHANNEL, videoJsonLd } from "@/lib/aed/aed-videos";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { getLocale } from "@/lib/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const t = VIDEO_COPY[lang];
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: alternatesFor("/videos", lang),
    openGraph: { title: t.meta.title, description: t.meta.description },
    ...robotsFor(lang),
  };
}

export default async function VideosPage() {
  const lang = await getLocale();
  const t = VIDEO_COPY[lang];
  const all = VIDEO_GROUPS.flatMap((g) => g.videos);
  return (
    <MarketPage>
      <MarketHero eyebrow={t.hero.badge} title={t.hero.title} description={t.hero.subtitle} image="/images/training-bls-1.jpg">
        <MarketButton href="/quote">{t.ctaButton}</MarketButton>
        <MarketButton href={YOUTUBE_CHANNEL} secondary>YouTube Jia1669</MarketButton>
      </MarketHero>
      {VIDEO_GROUPS.map((g, i) => (
        <section key={g.key} id={g.key} className={`market-section ${i % 2 ? "market-section-cream" : ""}`}>
          <div className="market-container">
            <div className="mb-8">
              <p className="market-eyebrow">0{i + 1}</p>
              <h2 className="text-3xl font-extrabold">{t.groups[g.key].title}</h2>
              <p className="market-muted mt-2">{t.groups[g.key].text}</p>
            </div>
            <ShortVideoRow videos={g.videos} cols={g.videos.length > 3 ? 4 : 3} />
          </div>
        </section>
      ))}
      <section className="market-section">
        <div className="market-container text-center">
          <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="market-text-link">{t.youtube}</a>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd(all)) }} />
      <MarketLead title={t.cta} />
    </MarketPage>
  );
}
