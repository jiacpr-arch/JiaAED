import { pick } from "@/lib/i18n/pick";
import type { Metadata } from "next";
import Image from "next/image";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { MiniLeadForm } from "@/app/components/MiniLeadForm";
import { instructorCredential, trainingImages, trainingValueProps } from "@/lib/aed/training";
import { instructorCredentialEn, trainingValuePropsEn } from "@/lib/aed/training-en";
import { instructorCredentialZh, trainingValuePropsZh } from "@/lib/aed/training-zh";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { misc } = await getDictionary();
  const cred = pick({ th: instructorCredential, en: instructorCredentialEn, zh: instructorCredentialZh }, lang);
  return {
    title: misc.training.meta.title,
    description: tpl(misc.training.meta.description, { course: cred.course }),
    alternates: alternatesFor("/training", lang),
    ...robotsFor(lang),
  };
}

export default async function TrainingPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const miniFormDict = dict.quote.mini;
  const t = dict.misc.training;
  const cred = pick({ th: instructorCredential, en: instructorCredentialEn, zh: instructorCredentialZh }, lang);
  const valueProps = pick({ th: trainingValueProps, en: trainingValuePropsEn, zh: trainingValuePropsZh }, lang);
  return <MarketPage>
    <MarketHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={tpl(t.hero.description, { course: cred.course })} image={trainingImages[0]}><MarketButton href="#course">{t.hero.course}</MarketButton><MarketButton href="/quote" secondary>{t.hero.quote}</MarketButton></MarketHero>
    <section className="market-section market-section-cream" id="course"><div className="market-container"><div className="market-section-head"><div><p className="market-eyebrow">{t.course.eyebrow}</p><h2>{t.course.title}</h2></div><p>{t.course.description}</p></div><div className="market-feature-grid">{valueProps.map((v) => <div className="market-feature" key={v.title}><b>{v.title}</b><p>{v.desc}</p></div>)}</div></div></section>
    <section className="market-section"><div className="market-container market-split"><div className="market-split-photo"><Image src={trainingImages[1]} alt={t.instructor.imageAlt} fill sizes="(max-width: 700px) 100vw, 45vw" /></div><div><p className="market-eyebrow">{t.instructor.eyebrow}</p><h2>{t.instructor.title}</h2><p>{tpl(t.instructor.text, { course: cred.course, issuer: cred.issuer })}</p><div className="market-step-list">{cred.points.map((p, i) => <div className="market-step" key={p}><b>0{i + 1}</b><strong>{p}</strong></div>)}</div></div></div></section>
    <section className="market-section market-section-cream"><div className="market-container market-form-section"><div><p className="market-eyebrow">{t.plan.eyebrow}</p><h2>{t.plan.title1}<br />{t.plan.title2}</h2><p>{t.plan.description}</p></div><MiniLeadForm t={miniFormDict} variant="training_redesign" theme="light" title={t.plan.formTitle} /></div></section>
    <MarketLead title={t.lead.title} description={t.lead.description} />
  </MarketPage>;
}
