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

  const remove = page.getByRole("button", { name: "Eliminar Repasar" });
  page.once("dialog", (dialog) => dialog.dismiss());
  await remove.click();
  await expect(page.getByText("100%")).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await remove.click();
  await expect
    .poll(() => rows)
    .toMatchObject([{ deleted: true, title: "Eliminada" }]);
  await page.reload();
  await expect(page.getByText("Sin actividades para este día")).toBeVisible();
  await expect(page.getByText("0%", { exact: true })).toBeVisible();
});
