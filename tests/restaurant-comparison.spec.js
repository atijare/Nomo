const { test, expect } = require("./fixtures");
const { cleanPage } = require("./helpers");

test.beforeEach(async ({ page }) => {
  await cleanPage(page, "/explore.html");
});

test("adds and removes a restaurant from an empty shortlist", async ({ page }) => {
  const status = page.locator("#compare-status");
  const compare = page.getByRole("checkbox", { name: "Compare Nonna Fornace" });
  const table = page.getByRole("table", { name: "Restaurant comparison" });

  await expect(status).toHaveText("Select up to 3 restaurants to compare.");
  await expect(table).toBeHidden();
  await compare.click();
  await expect(compare).toBeChecked();
  await expect(status).toHaveText("1 of 3 restaurants selected: Nonna Fornace");
  await expect(page).toHaveURL(/explore\.html$/);
  await expect(table.getByRole("columnheader", { name: /Nonna Fornace/ })).toBeVisible();
  await expect(table.getByRole("row", { name: /^Cuisine/ }).getByRole("cell")).toHaveText("Italian");

  await compare.click();
  await expect(compare).not.toBeChecked();
  await expect(status).toHaveText("Select up to 3 restaurants to compare.");
  await expect(table).toBeHidden();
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

test("removes a restaurant from the table while its discovery card is filtered out", async ({ page }) => {
  const search = page.getByRole("searchbox", { name: "Search restaurants" });
  const first = page.getByRole("checkbox", { name: "Compare Nonna Fornace" });
  await first.check();
  await search.fill("Ramen Kaze");
  await page.getByRole("checkbox", { name: "Compare Ramen Kaze" }).check();
  const table = page.getByRole("table", { name: "Restaurant comparison" });
  await expect(table.getByRole("row", { name: /^Cuisine/ }).getByRole("cell")).toHaveText(["Italian", "Japanese"]);
  await table.getByRole("button", { name: "Remove Nonna Fornace from comparison" }).click();
  await expect(table.getByRole("columnheader")).toHaveCount(2);
  await expect(table.getByRole("row", { name: /^Cuisine/ }).getByRole("cell")).toHaveText("Japanese");
  await search.clear();
  await expect(first).not.toBeChecked();
});

test("shows unavailable fields without losing available location or zero ratings", async ({ page }) => {
  await page.evaluate(() => Object.assign(R[0], { c: "", p: null, s: 0, a: "" }));
  await page.getByRole("checkbox", { name: "Compare Nonna Fornace" }).check();
  const table = page.getByRole("table", { name: "Restaurant comparison" });
  await expect(table.getByRole("cell")).toHaveText(["Unavailable", "Unavailable", "0", "Raleigh", "Unavailable"]);
});

test("M0: compare three catalog restaurants without opening menus", async ({ page }, testInfo) => {
  let menuNavigations = 0;
  page.on("framenavigated", frame => {
    if (frame === page.mainFrame() && new URL(frame.url()).pathname === "/menu.html") menuNavigations++;
  });

  const restaurants = ["Nonna Fornace", "Ramen Kaze", "Casa Marigold"];
  const search = page.getByRole("searchbox", { name: "Search restaurants" });
  for (const name of restaurants) {
    await search.fill(name);
    await page.getByRole("checkbox", { name: `Compare ${name}`, exact: true }).check();
  }

  const table = page.getByRole("table", { name: "Restaurant comparison" });
  const venueColumns = table.getByRole("columnheader").filter({ has: page.getByRole("button", { name: /^Remove / }) });
  const expectedRows = {
    Cuisine: ["Italian", "Japanese", "Mexican"],
    "Price range": ["$$", "$$", "$"],
    Rating: ["4.7", "4.6", "4.5"],
    Location: ["Downtown, Raleigh", "Warehouse District, Raleigh", "Five Points, Raleigh"],
    Hours: ["Unavailable", "Unavailable", "Unavailable"]
  };
  for (const [label, expected] of Object.entries(expectedRows)) {
    await expect(table.getByRole("row").filter({ has: page.getByRole("rowheader", { name: label, exact: true }) }).getByRole("cell")).toHaveText(expected);
  }
  const comparableRestaurants = await venueColumns.count();
  await testInfo.attach("comparison-m0", {
    contentType: "application/json",
    body: JSON.stringify({ comparableRestaurants, menuNavigations })
  });
  await expect(venueColumns).toHaveCount(3);
  expect(menuNavigations).toBe(0);
});
