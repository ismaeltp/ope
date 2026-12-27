import { test, expect } from "@playwright/test";
test("agenda sin conexión", async ({ page, context }) => {
  await page.route("**/rest/v1/shared_tasks**", (route) =>
    route.fulfill({ json: [] }),
  );
  await page.goto("http://127.0.0.1:4173/ope/");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.getByPlaceholder("¿Qué vas a estudiar?").fill("Ventilación");
  await page.getByRole("button", { name: "Añadir" }).click();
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
  await expect(page.locator("details:has(> ul)")).toHaveCount(20);
  await expect(page.locator("li > details")).toHaveCount(186);
  await search.fill("endocarditis");
  const toggle = page
    .locator("summary")
    .filter({ hasText: "AHA 2026" })
    .filter({ hasText: "Endocarditis" })
    .filter({ hasText: "Ver resumen" });
  await toggle.click();
  await expect(
    toggle.locator("..").getByText("Clave de repaso.", { exact: true }),
  ).toBeVisible();
  await toggle.press("Enter");
  await expect(
    toggle.locator("..").getByText("Clave de repaso.", { exact: true }),
  ).toBeHidden();
});
test("repaso sin conexión", async ({ page, context }) => {
  await page.goto("http://127.0.0.1:4173/ope/#/guias");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  await page.reload();
  await page.getByRole("searchbox").fill("albuminocitologica");
  await page.locator("li summary").filter({ hasText: "Ver resumen" }).click();
  await expect(
    page.getByText(/La disociación albuminocitológica/),
  ).toBeVisible();
});
test("publicaciones de endocarditis y traducción separadas del resumen", async ({
  page,
}) => {
  await page.goto("http://127.0.0.1:4173/ope/#/guias");
  await page.getByRole("searchbox").fill("endocarditis");
  const esc = page
    .locator("li")
    .filter({ hasText: "ESC 2023" })
    .filter({ hasText: "Endocarditis infecciosa" });
  await esc.getByText("Ver publicación", { exact: true }).click();
  await expect(
    esc.getByRole("link", { name: "Abrir en castellano" }),
  ).toHaveAttribute("href", /secardiologia.es.*Endocarditis.pdf/);
  const aha = page
    .locator("li")
    .filter({ hasText: "AHA 2026" })
    .filter({ hasText: "Endocarditis infecciosa" });
  await aha.getByText("Ver publicación", { exact: true }).click();

  await expect(esc.getByText("Con traductor")).toHaveCount(0);
  await expect(aha.getByText("Con traductor")).toHaveCount(0);
  await expect(
    aha.getByRole("link", { name: "Abrir original" }),
  ).toHaveAttribute("href", /1466$/);
});
test("lectura integrada en castellano sin red ni traductor del navegador", async ({
  page,
  context,
}) => {
  await page.goto("http://127.0.0.1:4173/ope/#/guias");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  await page.reload();
  await page.getByRole("searchbox").fill("edema cerebral NCS");
  await page.getByText("Ver publicación", { exact: true }).click();
  await page.getByText("Con traductor", { exact: false }).first().click();
  const reader = page.getByRole("region", { name: "Texto traducido" });
  await expect(reader).toContainText(/edema cerebral/i);
  await expect(page.locator("textarea")).toHaveCount(0);
  await page.getByRole("checkbox", { name: /Comparar/ }).check();
  await expect(reader).toContainText("Cerebral edema");
  await page.getByLabel("Ir a un apartado").selectOption({ index: 3 });
  await expect
    .poll(() => reader.evaluate((el) => el.scrollTop))
    .toBeGreaterThan(0);
});
