import { test, expect } from "@playwright/test";
test.use({ serviceWorkers: "block" });
test("entrega, nota compartida y filtro de pendientes", async ({ page }) => {
  let rows: unknown[] = [];
  await page.route("**/rest/v1/**", (route) => {
    const request = route.request();
    if (request.url().includes("common_exam_scores")) {
      if (request.method() === "POST") rows = request.postDataJSON();
      return route.fulfill({ json: rows });
    }
    return route.fulfill({ json: [] });
  });
  await page.goto("http://127.0.0.1:4173/ope/#/test");
  await page.getByText("Examen 1", { exact: true }).click();
  await expect(page.getByRole("radio")).toHaveCount(80);
  await page.getByRole("radio").first().check();
  await page.getByText("Finalizar examen").click();
  await page.getByText("Confirmar entrega").click();
  await expect(page.getByText(/fallos · 19 en blanco/)).toBeVisible();
  await expect.poll(() => rows.length).toBe(1);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByText("1 de 50 exámenes completados")).toBeVisible();
  await expect(page.getByText(/✓ Hecho/)).toBeVisible();
  await page.getByText("Solo pendientes").click();
  await expect(page.getByText("Examen 1", { exact: true })).toHaveCount(0);
});
