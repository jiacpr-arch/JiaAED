import { describe, expect, it } from "vitest";
import { articles } from "./articles";
import { findArticle, getArticles } from "./articles-en";
import { articlesZh } from "./articles-zh";

const THAI = /[฀-๿]/;

describe("Chinese articles", () => {
  it("cover every Thai article, same slug/order/date", () => {
    expect(articlesZh.map((a) => a.slug)).toEqual(articles.map((a) => a.slug));
    articlesZh.forEach((a, i) => {
      expect(a.publishedAt).toBe(articles[i].publishedAt);
      expect(a.readMinutes).toBe(articles[i].readMinutes);
      expect(a.tags.length).toBe(articles[i].tags.length);
    });
  });

  it("contain no Thai text", () => {
    for (const a of articlesZh) expect(THAI.test(JSON.stringify(a)), a.slug).toBe(false);
  });

  it("keep the same internal links as the Thai article", () => {
    const links = (c: string) => [...c.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);
    articlesZh.forEach((a, i) => expect(links(a.content), a.slug).toEqual(links(articles[i].content)));
  });

  it("are returned for zh", () => {
    expect(getArticles("zh")).toBe(articlesZh);
    expect(findArticle("what-is-aed", "zh")?.title).toMatch(/AED/);
    expect(findArticle("nope", "zh")).toBeUndefined();
  });
});
