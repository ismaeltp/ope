import { test, expect } from "@playwright/test";
test("agenda compartida sin sesión", async ({ page }) => {
  let rows: unknown[] = [];
  await page.route("**/rest/v1/shared_tasks**", async (route) => {
    if (route.request().method() === "POST")
      rows = route.request().postDataJSON();
    await route.fulfill({ json: rows });
  });
  await page.goto("http://127.0.0.1:4173/ope/#/agenda");
  await expect(page.getByText("Sincronizado")).toBeVisible();
  await page.getByPlaceholder("¿Qué vas a estudiar?").fill("Repasar");
  await page.getByRole("button", { name: "Añadir" }).click();
  await expect
    .poll(() => rows)
    .toMatchObject([{ title: "Repasar", owner: "shared", done: false }]);
  await page.getByText("Repasar", { exact: true }).click();
  await expect.poll(() => rows).toMatchObject([{ done: true }]);
});
