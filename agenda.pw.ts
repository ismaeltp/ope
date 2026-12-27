import { test, expect } from "@playwright/test";
test("agenda sin conexión", async ({ page, context }) => {
  await page.goto("http://127.0.0.1:4173/ope/");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.getByPlaceholder("¿Qué vas a estudiar?").fill("Ventilación");
  await page.getByText("Añadir").click();
  await page.getByText("Ventilación").click();
  await expect(page.getByText("100%")).toBeVisible();
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText("100%")).toBeVisible();
  await page.getByLabel("Siguiente").click();
  await expect(page.getByText("Sin actividades para este día")).toBeVisible();
});
