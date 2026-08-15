import { test, expect } from "@playwright/test";

test("guru dapat masuk dan membuka dashboard", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("rina@sdnusantara.sch.id");
  await page.getByLabel("Kata sandi").fill("guru123");
  await page.getByRole("button", { name: "Masuk" }).click();
  await expect(page.getByText(/Bu Rina|Rina/)).toBeVisible({ timeout: 15000 });
  await page.goto("/teaching-planner");
  await expect(page.getByText("Apa yang ingin Ibu/Bapak ajarkan?")).toBeVisible();
});
