import { expect, test } from "vitest";
import { exam, score } from "./questions";
test("50 exámenes equilibrados y 1.000 enunciados distintos", () => {
  const prompts = new Set();
  for (let n = 0; n < 50; n++) {
    const items = exam(n);
    expect(items).toHaveLength(20);
    for (let topic = 1; topic <= 10; topic++)
      expect(items.filter((q) => q.topic === topic)).toHaveLength(2);
    for (const q of items) {
      expect(new Set(q.options).size).toBe(4);
      expect(q.options.every(Boolean)).toBe(true);
      expect(q.options).toContain(q.answer);
      prompts.add(q.prompt);
    }
  }
  expect(prompts.size).toBe(1000);
});
test("corrección separada de blancos", () => {
  const items = exam(null);
  expect(score(items, { 0: items[0].answer, 1: "incorrecta" })).toEqual({
    correct: 1,
    wrong: 1,
    blank: 18,
  });
});
