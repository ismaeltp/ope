import { expect, test } from "vitest";
import { blocks } from "./guides";
test("cada referencia tiene resumen y clave de repaso propios", () => {
  const entries = blocks.flatMap((b) => b.entries);
  for (const field of ["summary", "keyPoint"] as const) {
    const texts = entries.map((e) => e[field].trim());
    expect(texts).not.toContain("");
    expect(new Set(texts).size).toBe(entries.length);
  }
});
import { translationFor } from "./TranslatorView";
test("los textos integrados conservan los párrafos y las cifras originales", async () => {
  const loaders = blocks
    .flatMap((b) => b.entries)
    .map((e) => translationFor(e.publication.href ?? e.url))
    .filter((load) => load !== undefined);
  expect(loaders.length).toBeGreaterThanOrEqual(8);
  for (const load of loaders) {
    const article = await load();
    expect(article.es.length).toBe(article.parts.length);
    expect(article.authors.length).toBeGreaterThan(0);
    article.parts.forEach(([, original], i) => {
      expect(article.es[i].trim()).not.toBe("");
      expect(article.es[i].match(/\d+/g)).toEqual(original.match(/\d+/g));
    });
  }
});
