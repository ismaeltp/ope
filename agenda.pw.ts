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
test("navegación móvil entre apartados", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/ope/");
  for (const name of [
    "Test de temario común",
    "Resúmenes de temario común",
    "Guías",
  ]) {
    await page.getByRole("link", { name }).click();
    await expect(page.getByRole("heading", { name })).toBeVisible();
    await expect(page.locator('[aria-current="page"]')).toHaveText(name);
  }
  await page.reload();
  await expect(page.getByRole("heading", { name: "Guías" })).toBeVisible();
  await page.getByRole("link", { name: "Agenda" }).click();
  await expect(page.getByText("Mi jornada")).toBeVisible();
});
test("biblioteca de guías por bloques", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/ope/#/guias");
  await page.getByText("Neurocríticos e ictus").click();
  await expect(page.getByRole("link", { name: /subaracnoidea/ })).toBeVisible();
  const search = page.getByRole("searchbox");
  await search.fill("hePatorrenal");
  await expect(page.getByRole("link", { name: /ADQI/ })).toHaveAttribute(
    "href",
    /^https:\/\/pubmed/,
  );
  await search.fill("cardiaca ESC 2026");
  await expect(
    page.getByRole("link", { name: /Insuficiencia cardíaca/ }),
  ).toBeVisible();
  await search.fill("inexistente");
  await expect(page.getByRole("status")).toContainText("0 referencias");
  await page.getByText("Ver todos los bloques").click();
  await expect(page.locator("details")).toHaveCount(20);
});
