const { test, expect } = require("./fixtures");
const { cleanPage } = require("./helpers");

test.beforeEach(async ({ page }) => {
  await cleanPage(page, "/explore.html");
});

test("adds and removes a restaurant from an empty shortlist", async ({ page }) => {
  const status = page.locator("#compare-status");
  const compare = page.getByRole("checkbox", { name: "Compare Nonna Fornace" });

  await expect(status).toHaveText("Select up to 3 restaurants to compare.");
  await compare.click();
  await expect(compare).toBeChecked();
  await expect(status).toHaveText("1 of 3 restaurants selected: Nonna Fornace");
  await expect(page).toHaveURL(/explore\.html$/);

  await compare.click();
  await expect(compare).not.toBeChecked();
  await expect(status).toHaveText("Select up to 3 restaurants to compare.");
});

test("enforces the three-restaurant limit and frees a slot on removal", async ({ page }) => {
  const controls = page.getByRole("checkbox", { name: /^Compare / });
  for (let index = 0; index < 3; index++) {
    await controls.nth(index).click();
  }
  await expect(page.locator("#compare-status")).toContainText("3 of 3 restaurants selected");
  await expect(controls.nth(3)).toBeDisabled();
  await controls.first().click();
  await expect(controls.nth(3)).toBeEnabled();
  await controls.nth(3).click();
  await expect(page.locator("#compare-status")).toContainText("3 of 3 restaurants selected");
});

test("keeps the shortlist when search hides a selected restaurant", async ({ page }) => {
  const compare = page.getByRole("checkbox", { name: "Compare Nonna Fornace" });
  const search = page.getByRole("searchbox", { name: "Search restaurants" });

  await compare.click();
  await search.fill("Ramen Kaze");
  await expect(compare).toHaveCount(0);
  await page.getByRole("checkbox", { name: "Compare Ramen Kaze" }).click();
  await expect(page.locator("#compare-status")).toHaveText(
    "2 of 3 restaurants selected: Nonna Fornace, Ramen Kaze"
  );
  await search.clear();
  await expect(compare).toBeChecked();
});

test("clears the shortlist even when search hides all selected restaurants", async ({ page }) => {
  const controls = page.getByRole("checkbox", { name: /^Compare / });
  const clear = page.getByRole("button", { name: "Clear comparison" });
  const search = page.getByRole("searchbox", { name: "Search restaurants" });
  const status = page.locator("#compare-status");

  await expect(clear).toBeHidden();
  for (let index = 0; index < 3; index++) {
    await controls.nth(index).check();
  }
  await search.fill("no matching restaurant");
  await expect(controls).toHaveCount(0);
  await clear.click();
  await expect(clear).toBeHidden();
  await expect(status).toHaveText("Select up to 3 restaurants to compare.");
  await expect(status).toBeFocused();

  await search.clear();
  await expect(page.locator("[data-compare-id]:checked")).toHaveCount(0);
  await expect(controls.nth(3)).toBeEnabled();
});
