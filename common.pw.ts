import { test, expect } from "@playwright/test";
test("los diez temas comunes se pueden repasar sin conexión", async ({
  page,
  context,
}) => {
  await page.goto("http://127.0.0.1:4173/ope/#/resumenes");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(10);
  const search = page.getByRole("searchbox");
  await search.fill("tema 1");
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(1);
  await page.getByText("Ver respuesta", { exact: true }).click();
  await expect(page.getByText(/Por sí solo, no/)).toBeVisible();
  await search.fill("movilidad voluntaria");
  await expect(
    page.getByRole("heading", { name: /Estatuto Marco/ }),
  ).toBeVisible();
  await page.getByText("Ver todos").click();
  await page
    .getByText(/Tecnologías de la información y ciberseguridad/)
    .click();
  await expect(page.getByRole("link", { name: "Diraya" })).toBeVisible();
});
test("resumen específico del SAS sin conexión", async ({ page, context }) => {
  await page.goto("http://127.0.0.1:4173/ope/");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.getByRole("link", { name: "Resumen temario específico" }).click();
  await context.setOffline(true);
  await page.reload();
  const headings = page.getByRole("heading", { level: 2 });
  await expect(headings).toHaveCount(95);
  const search = page.getByRole("searchbox");
  await search.fill("tema 105");
  await expect(headings).toHaveText([
    "Eventos adversos y seguridad del paciente",
  ]);
  await expect(page.getByText("Clave de repaso")).toBeVisible();
  await search.fill("shock septico");
  await expect(headings).toContainText(["Sepsis"]);
});
