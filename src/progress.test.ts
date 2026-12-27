import { expect, test } from "vitest";
import { progress } from "./progress";
test.each([
  [0, 0, 0],
  [1, 3, 33],
  [2, 2, 100],
])("%i de %i", (done, total, result) => {
  expect(progress(done, total)).toBe(result);
});
