import { describe, expect, it } from "vitest";
import { articles } from "./articles";
import { articlesEn, findArticle, getArticles } from "./articles-en";

const THAI = /[฀-๿]/;

describe("English articles", () => {
  it("cover every Thai article, same slug/order/date", () => {
    expect(articlesEn.map((a) => a.slug)).toEqual(articles.map((a) => a.slug));
    articlesEn.forEach((a, i) => {
      expect(a.publishedAt).toBe(articles[i].publishedAt);
      expect(a.readMinutes).toBe(articles[i].readMinutes);
      expect(a.tags.length).toBe(articles[i].tags.length);
    });
  });

  it("contain no Thai text", () => {
    for (const a of articlesEn) {
      expect(THAI.test(JSON.stringify(a)), a.slug).toBe(false);
    }
  });

  it("keep the same internal links as the Thai article", () => {
    const links = (c: string) => [...c.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);
    articlesEn.forEach((a, i) => expect(links(a.content), a.slug).toEqual(links(articles[i].content)));
  });

  it("look articles up by language", () => {
    expect(getArticles("th")).toBe(articles);
    expect(findArticle("what-is-aed", "en")?.title).toMatch(/AED/);
    expect(findArticle("nope", "en")).toBeUndefined();
    expect(findArticle("what-is-aed")?.title).toMatch(/[฀-๿]/);
  });
});
