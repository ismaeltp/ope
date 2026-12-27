import { expect, test } from "vitest";
import { specificExam, specificBank } from "./specificExam";
test("20 simulacros completos sin repetir preguntas ni casos dentro de cada examen", () => {
  expect(specificBank).toHaveLength(50);
  const prompts = new Set();
  for (let n = 0; n < 20; n++) {
    const qs = specificExam(n);
    expect(qs).toHaveLength(50);
    expect(new Set(qs.map((q) => q.topic)).size).toBe(50);
    for (const q of qs) {
      expect(q.options, q.prompt).toHaveLength(4);
      expect(new Set(q.options).size, q.prompt).toBe(4);
      expect(q.options.every(Boolean)).toBe(true);
      expect(q.options).toContain(q.answer);
      expect(q.reference?.url).toMatch(/^https:/);
      expect(q.explanation).toBeTruthy();
      prompts.add(q.prompt);
    }
  }
  expect(prompts.size).toBe(1000);
  expect(specificExam(null)).toHaveLength(50);
});
test("cada vuelta abarca los 200 supuestos y mantiene 10 cálculos por examen", () => {
  for (let round = 0; round < 5; round++) {
    const stems = new Set();
    for (let n = 0; n < 4; n++) {
      const questions = specificExam(round * 4 + n);
      expect(
        questions.filter((q) => q.prompt.includes("Redondea")),
      ).toHaveLength(10);
      for (const q of questions) stems.add(q.prompt.split(" ¿")[0]);
    }
    expect(stems.size).toBe(200);
  }
});
test("valores de control independientes por bloque de cálculo", () => {
  const sets = specificBank.slice(40);
  const checks: [[number, number, string], ...[number, number, string][]] = [
    [0, 2, "5,25"],
    [1, 2, "648,5"],
    [2, 1, "30"],
    [3, 4, "120"],
    [4, 0, "68"],
    [5, 1, "33"],
    [6, 0, "0,4"],
    [7, 1, "1800"],
    [8, 0, "80"],
    [9, 3, "13"],
  ];
  for (const [area, item, expected] of checks)
    expect(sets[area][item].answer).toBe(expected);
});
