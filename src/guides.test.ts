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
