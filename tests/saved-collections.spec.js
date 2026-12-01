import { test, expect } from "@playwright/test";

async function hashPassword(pw) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pw));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function seedUsersAndLogin(page, activeEmail, usersMap) {
  await page.goto("/explore.html");
  await page.evaluate(
    ({ email, users }) => {
      localStorage.setItem("nomo_users", JSON.stringify(users));
      localStorage.setItem("nomo_me", JSON.stringify(email));
    },
    { email: activeEmail, users: usersMap }
  );
  await page.reload();
}

test.describe("Saved Restaurants & Personal Collections", () => {
  test("shows empty states when no restaurants or collections are saved", async ({ page }) => {
    const pwHash = await hashPassword("secret123");
    const email = "empty-tester@example.com";
    await seedUsersAndLogin(page, email, {
      [email]: {
        fn: "Empty",
        ln: "Tester",
        ag: 25,
        gn: "Prefer not to say",
        co: "United States",
        email,
        h: pwHash,
        st: [],
        no: "NM1000001",
        iss: "11/27/2026",
        savedIds: [],
        collections: [],
      },
    });

    await page.goto("/profile.html");
    const panel = page.locator("#saved-panel");
    await expect(panel).toContainText("Saved restaurants");
    await expect(panel).toContainText("You haven't saved any restaurants yet.");
  });

  test("saves and unsaves restaurants from explore and menu pages and persists across reload", async ({ page }) => {
    const pwHash = await hashPassword("secret123");
    const email = "save-tester@example.com";
    await seedUsersAndLogin(page, email, {
      [email]: {
        fn: "Save",
        ln: "Tester",
        ag: 28,
        gn: "Female",
        co: "United States",
        email,
        h: pwHash,
        st: [],
        no: "NM1000002",
        iss: "11/27/2026",
        savedIds: [],
        collections: [],
      },
    });

    const compare = page.getByRole("checkbox", { name: "Compare Nonna Fornace" });
    await compare.check();

    const firstSaveBtn = page.locator('[data-save-id="0"]');
    await firstSaveBtn.click();
    await expect(firstSaveBtn).toHaveAttribute("aria-pressed", "true");
    await expect(compare).toBeChecked();
    await expect(page.getByRole("table", { name: "Restaurant comparison" })).toContainText("Nonna Fornace");

    await page.reload();
    await expect(page.locator('[data-save-id="0"]')).toHaveAttribute("aria-pressed", "true");

    await page.goto("/menu.html?id=1");
    const menuSaveBtn = page.locator("#menu-save-btn");
    await menuSaveBtn.click();
    await expect(menuSaveBtn).toHaveAttribute("aria-pressed", "true");

    await page.goto("/explore.html");
    await page.locator('[data-save-id="0"]').click();
    await expect(page.locator('[data-save-id="0"]')).toHaveAttribute("aria-pressed", "false");

    await page.reload();
    await expect(page.locator('[data-save-id="0"]')).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator('[data-save-id="1"]')).toHaveAttribute("aria-pressed", "true");
  });

  test("creates, renames, assigns restaurants to, and deletes a collection without deleting saved restaurants", async ({
    page,
  }) => {
    const pwHash = await hashPassword("secret123");
    const email = "col-tester@example.com";
    await seedUsersAndLogin(page, email, {
      [email]: {
        fn: "Col",
        ln: "Tester",
        ag: 30,
        gn: "Male",
        co: "United States",
        email,
        h: pwHash,
        st: [],
        no: "NM1000003",
        iss: "11/27/2026",
        savedIds: [0],
        collections: [],
      },
    });

    await page.goto("/profile.html");

    await page.locator("#saved-new-col-btn").click();
    await page.locator("#saved-col-input").fill("Date Night");
    await page.locator("#saved-dlg-primary").click();
    await expect(page.locator("#saved-panel")).toContainText("Date Night");

    await page.locator('[data-saved-cols="0"]').click();
    const checkbox = page.locator("#saved-col-dialog [data-col-toggle]").first();
    await checkbox.check();
    await expect(checkbox).toBeChecked();
    await page.locator("#saved-dlg-primary").click();
    await expect(page.locator("#saved-list-grid")).toContainText("Date Night");

    await page.locator("[data-col-manage]").first().click();
    await page.locator("[data-col-rename]").first().click();
    await page.locator("#saved-col-input").fill("Weekend Spots");
    await page.locator("#saved-dlg-primary").click();
    await expect(page.locator("#saved-panel")).toContainText("Weekend Spots");

    await page.locator("[data-col-manage]").first().click();
    await page.locator("[data-col-delete]").first().click();
    await expect(page.locator("#saved-list-grid [data-saved-rid='0']")).toBeVisible();
    await expect(page.locator("#saved-list-grid")).toContainText("Not in a collection yet");
  });

  test("isolates saved restaurants and collections per user account", async ({ page }) => {
    const pwHash = await hashPassword("secret123");
    const userA = "alice@example.com";
    const userB = "bob@example.com";
    await seedUsersAndLogin(page, userA, {
      [userA]: {
        fn: "Alice",
        ln: "A",
        ag: 27,
        gn: "Female",
        co: "United States",
        email: userA,
        h: pwHash,
        st: [],
        no: "NM1000004",
        iss: "11/27/2026",
        savedIds: [0],
        collections: [{ id: "col_a", name: "Alice List", restaurantIds: [0] }],
      },
      [userB]: {
        fn: "Bob",
        ln: "B",
        ag: 29,
        gn: "Male",
        co: "United States",
        email: userB,
        h: pwHash,
        st: [],
        no: "NM1000005",
        iss: "11/27/2026",
        savedIds: [],
        collections: [],
      },
    });

    await page.goto("/profile.html");
    await expect(page.locator("#saved-panel")).toContainText("Alice List");
    await expect(page.locator("#saved-list-grid [data-saved-rid='0']")).toBeVisible();

    await page.evaluate((bEmail) => {
      localStorage.setItem("nomo_me", JSON.stringify(bEmail));
    }, userB);
    await page.reload();

    await expect(page.locator("#saved-panel")).not.toContainText("Alice List");
    await expect(page.locator("#saved-panel")).toContainText("You haven't saved any restaurants yet.");
  });
});
