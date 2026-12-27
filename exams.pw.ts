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
  await expect(page.getByText(/fallos? · 19 en blanco/)).toBeVisible();
  await expect.poll(() => rows.length).toBe(1);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByText("1 de 50 exámenes completados")).toBeVisible();
  await expect(page.getByText(/✓ Hecho/)).toBeVisible();
  await page.getByText("Solo pendientes").click();
  await expect(page.getByText("Examen 1", { exact: true })).toHaveCount(0);
});

test("específico de 50 preguntas, repaso sin cambiar nota y aislamiento del común", async ({
  page,
}) => {
  let rows: unknown[] = [];
  await page.route("**/rest/v1/**", (route) => {
    const req = route.request();
    if (req.url().includes("specific_exam_scores")) {
      if (req.method() === "POST") rows = req.postDataJSON();
      return route.fulfill({ json: rows });
    }
    return route.fulfill({ json: [] });
  });
  await page.goto("http://127.0.0.1:4173/ope/#/test");
  await page.getByRole("link", { name: "Test de temario específico" }).click();
  await page.getByText("Examen 20", { exact: true }).click();
  await expect(page.getByRole("radio")).toHaveCount(200);
  // Descubrir las soluciones en la primera revisión y repetir con un fallo conocido.
  await page.getByText("Finalizar examen").click();
  await page.getByText("Confirmar entrega").click();
  await expect(page.locator("fieldset a")).toHaveCount(50);
  const solutions = await page
    .locator("fieldset")
    .evaluateAll((fields) =>
      fields.map((field) =>
        Array.from(field.querySelectorAll("label")).findIndex((label) =>
          label.textContent?.includes("✓"),
        ),
      ),
    );
  expect(solutions.every((n) => n >= 0)).toBe(true);
  await page.getByText("Repetir examen").click();
  await page
    .locator("fieldset")
    .evaluateAll(
      (fields, indices) =>
        fields.forEach((f, i) =>
          f
            .querySelectorAll("input")
            [(indices[i] + (i === 0 ? 1 : 0)) % 4].click(),
        ),
      solutions,
    );
  await expect(page.getByText("50 de 50 respondidas")).toBeVisible();
  await page.getByText("Finalizar examen").click();
  await expect(
    page.getByText("49 aciertos · 1 fallo · 0 en blanco"),
  ).toBeVisible();
  await expect(page.getByText("9,8 / 10")).toBeVisible();
  await expect
    .poll(() => rows)
    .toEqual([expect.objectContaining({ exam: 20, correct: 49, wrong: 1 })]);
  await page.getByText("Repasar fallos (1)").click();
  await expect(page.getByRole("radio")).toHaveCount(4);
  await page.getByRole("radio").nth(solutions[0]).check();
  await page.getByText("Finalizar examen").click();
  await page.getByRole("button", { name: "Ver exámenes" }).first().click();
  await expect(page.getByText("✓ Hecho · 9,8 / 10")).toBeVisible();
  await page.getByRole("link", { name: "Test de temario común" }).click();
  await expect(page.getByText("0 de 50 exámenes completados")).toBeVisible();
  await page.getByRole("link", { name: "Test de temario específico" }).click();
  await expect(page.getByText("1 de 20 exámenes completados")).toBeVisible();
  await expect(page.getByText("✓ Hecho · 9,8 / 10")).toBeVisible();
});
