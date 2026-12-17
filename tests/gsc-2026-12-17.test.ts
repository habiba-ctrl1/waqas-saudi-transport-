import { describe, expect, it } from "vitest";
import { getPage, pages } from "@/content/registry";
import { gsc20261217Patches } from "@/content/gsc-2026-12-17";
import { getPost } from "@/content/blog/posts";

describe("GSC click-rate pass 2026-12-17", () => {
  it("applies every patch, inside the title and description limits", () => {
    for (const [path, entry] of Object.entries(gsc20261217Patches)) {
      const page = getPage(path);
      expect(page, path).toBeDefined();
      for (const l of ["en", "ar"] as const) {
        const want = entry[l];
        if (!want) continue;
        expect(page!.copy[l].title, `${path} ${l}`).toBe(want.title);
        expect(want.title.length, `${path} ${l} title`).toBeLessThanOrEqual(48);
        expect(want.description.length, `${path} ${l} description`).toBeLessThanOrEqual(175);
      }
    }
  });

  it("only puts a distance in the title that the page body already states", () => {
    for (const [path, entry] of Object.entries(gsc20261217Patches)) {
      const page = getPage(path)!;
      for (const l of ["en", "ar"] as const) {
        const want = entry[l];
        if (!want) continue;
        const km = want.title.match(/[\d,]{3,5}(?= (km|كم))/)![0];
        const body = { ...page.copy[l], title: "", description: "" };
        expect(JSON.stringify(body), `${path} ${l} body has ${km}`).toContain(km);
      }
    }
  });

  it("keeps every title unique across the site", () => {
    for (const l of ["en", "ar"] as const) {
      const titles = pages.map((p) => p.copy[l].title);
      expect(new Set(titles).size, l).toBe(titles.length);
    }
  });

  it("leads the AlUla distance guide with the two most searched cities", () => {
    const post = getPost("how-far-is-alula-from-saudi-cities")!;
    for (const l of ["en", "ar"] as const) {
      const c = post.copy[l];
      expect(c.title).toMatch(/338/);
      expect(c.title.length).toBeLessThanOrEqual(48);
    }
  });
});
