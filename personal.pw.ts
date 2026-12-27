import { test, expect } from "@playwright/test";

test("acceso personal sin escribir correo", async ({ page }) => {
  let email = "";
  await page.route("**/auth/v1/otp**", async (route) => {
    email = route.request().postDataJSON().email;
    await route.fulfill({ json: {} });
  });
  await page.goto("http://127.0.0.1:4173/ope/#/agenda");
  await page.getByRole("button", { name: "Enviar enlace a mi correo" }).click();
  await expect(page.getByText(/Abre el enlace/)).toBeVisible();
  expect(email).toBe("isma.tejeiro@gmail.com");
});
