import { describe, expect, it } from "vitest";
import { projects, siteConfig } from "../data/portfolio";
import { buildPortfolioJsonLd, getSiteUrl, getXHandle, serializeJsonLd } from "./seo";

describe("portfolio SEO", () => {
  it("resolves a valid fallback site URL and X handle", () => {
    const url = getSiteUrl();
    expect(url.protocol).toMatch(/^https?:$/);
    expect(getXHandle(siteConfig.x)).toBe("@SV_yeole_022");
  });

  it("builds a complete Schema.org JSON-LD graph from portfolio data", () => {
    const graph = buildPortfolioJsonLd(new URL("https://example.com"));
    const serialized = serializeJsonLd(graph);

    expect(serialized).not.toContain("<");
    expect(graph["@context"]).toBe("https://schema.org");
    expect(graph["@graph"]).toHaveLength(4);

    const serializedTypes = graph["@graph"].map((node) => node["@type"]);
    expect(serializedTypes).toEqual(["WebSite", "ProfilePage", "Person", "ItemList"]);

    const itemList = graph["@graph"][3] as { numberOfItems: number };
    expect(itemList.numberOfItems).toBe(projects.filter((p) => p.featured).length);
  });
});

