async function switchCustomer(page, email, fn = "Other", ln = "Diner") {
  await page.evaluate(({ email, fn, ln }) => {
    const users = JSON.parse(localStorage.getItem("nomo_users") || "{}");
    if (!users[email]) {
      users[email] = { fn, ln, ag: 25, gn: "Prefer not to say", co: "United States", email, h: "test", st: [], no: "NM9999999", iss: "2026" };
      localStorage.setItem("nomo_users", JSON.stringify(users));
    }
    localStorage.setItem("nomo_me", JSON.stringify(email));
    localStorage.setItem("nomo_rme", "null");
  }, { email, fn, ln });
  await page.reload();
}
const { test, expect } = require("./fixtures");
const { cleanPage, createCustomer } = require("./helpers");

test.describe("shopping and community", () => {
  test("starts with an empty cart", async ({ page }) => {
    await cleanPage(page, "/cart.html");
    await expect(page.locator(".cart-empty")).toContainText("NOTHING ON THE TABLE YET");
  });

  test("adds a dish to the cart", async ({ page }) => {
    await cleanPage(page, "/menu.html?id=0");
    await page.getByRole("button", { name: "Add to cart" }).first().click();
    await expect(page.locator("#cn")).toHaveText("1");
    await page.goto("/cart.html");
    await expect(page.locator(".cart-items")).toContainText("Margherita Pizza");
  });

  test("persists cart contents after reload", async ({ page }) => {
    await cleanPage(page, "/menu.html?id=0");
    await page.getByRole("button", { name: "Add to cart" }).first().click();
    await page.goto("/cart.html");
    await page.reload();
    await expect(page.locator(".cart-items")).toContainText("Margherita Pizza");
  });

  test("increments and decrements a cart item", async ({ page }) => {
    await cleanPage(page, "/menu.html?id=0");
    await page.getByRole("button", { name: "Add to cart" }).first().click();
    await page.getByRole("button", { name: /add one margherita pizza/i }).click();
    await page.goto("/cart.html");
    await expect(page.locator(".cart-section-heading")).toContainText("2 items");
    await page.getByRole("button", { name: /remove one margherita pizza/i }).click();
    await expect(page.locator(".cart-section-heading")).toContainText("1 items");
  });

  test("removes the last item and returns to the empty cart", async ({ page }) => {
    await cleanPage(page, "/menu.html?id=0");
    await page.getByRole("button", { name: "Add to cart" }).first().click();
    await page.goto("/cart.html");
    await page.getByRole("button", { name: /remove one margherita pizza/i }).click();
    await expect(page.locator(".cart-empty")).toBeVisible();
  });

  test("changes the tip and recalculates the total", async ({ page }) => {
    await cleanPage(page, "/menu.html?id=0");
    await page.getByRole("button", { name: "Add to cart" }).first().click();
    await page.goto("/cart.html");
    const before = await page.locator(".sum .sl.t span").last().textContent();
    await page.getByRole("button", { name: "No tip" }).click();
    const after = await page.locator(".sum .sl.t span").last().textContent();
    expect(after).not.toBe(before);
  });

  test("requires login before checkout", async ({ page }) => {
    await cleanPage(page, "/menu.html?id=0");
    await page.getByRole("button", { name: "Add to cart" }).first().click();
    await page.goto("/cart.html");
    await page.getByRole("button", { name: /place order/i }).click();
    await expect(page.locator("#ad")).toBeVisible();
    await expect(page.locator("#af")).toContainText("Email");
  });

  test("places an order and clears the cart", async ({ page }) => {
    await createCustomer(page, "order");
    await page.goto("/menu.html?id=0");
    await page.getByRole("button", { name: "Add to cart" }).first().click();
    await page.getByRole("link", { name: /view cart/i }).click();
    await page.getByRole("button", { name: /place order/i }).click();
    await expect(page.getByRole("heading", { name: "Order placed" })).toBeVisible();
    await expect(page.locator(".cart-success")).toContainText("Margherita Pizza");
  });

  test("does not allow checkout with an empty cart", async ({ page }) => {
    await cleanPage(page, "/cart.html");
    await expect(page.getByRole("button", { name: /place order/i })).toHaveCount(0);
    await expect(page.locator(".cart-empty")).toBeVisible();
  });

  test("shows the community guest state", async ({ page }) => {
    await cleanPage(page, "/community.html");
    await expect(page.getByRole("heading", { name: /good finds are better shared/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /log in to join/i })).toBeVisible();
  });

  test("requires login to like a community post", async ({ page }) => {
    await cleanPage(page, "/community.html");
    await page.getByRole("button", { name: /like masala dosa recommendation/i }).click();
    await expect(page.locator("#ad")).toBeVisible();
    await expect(page.locator("#af")).toContainText("Email");
  });

  test("likes and unlikes a community post", async ({ page }) => {
    await createCustomer(page, "like");
    await page.goto("/community.html");
    const like = page.getByRole("button", { name: /like masala dosa recommendation/i });
    await like.click();
    await expect(like).toHaveAttribute("aria-pressed", "true");
    await like.click();
    await expect(like).toHaveAttribute("aria-pressed", "false");
  });

  test("allows a customer to publish a recommendation", async ({ page }) => {
    await createCustomer(page, "community");
    await page.goto("/community.html");
    await page.locator("#pd").fill("Margherita Pizza");
    await page.locator("#pt").fill("A bright, comforting classic.");
    await page.getByRole("button", { name: /share your note/i }).click();
    await expect(page.locator("#pg")).toContainText("Margherita Pizza");
    await expect(page.locator("#ts")).toHaveText("Posted");
  });

  test("rejects an empty community recommendation", async ({ page }) => {
    await createCustomer(page, "empty-post");
    await page.goto("/community.html");
    await page.getByRole("button", { name: /share your note/i }).click();
    await expect(page.getByRole("status")).toHaveText("Add a dish and a short reason");
  });

  test("shows an empty state when there are no community notes", async ({ page }) => {
    await cleanPage(page, "/community.html");
    await page.evaluate(() => localStorage.setItem("nomo_posts", JSON.stringify([])));
    await page.reload();
    await expect(page.locator("#pg")).toContainText("No love notes yet.");
  });

  test("shows an error state and recovers when stored notes are invalid", async ({ page }) => {
    await cleanPage(page, "/community.html");
    await page.evaluate(() => localStorage.setItem("nomo_posts", "{bad-json"));
    await page.reload();
    await expect(page.getByRole("alert")).toContainText("Something went wrong loading notes.");
    await page.getByRole("button", { name: /restore default notes/i }).click();
    await expect(page.locator("#pg")).toContainText("Masala Dosa");
  });
  test("sorts community notes by newest, oldest, and most appreciated", async ({ page }) => {
    await cleanPage(page, "/community.html");
    const sort = page.getByLabel("Sort community notes");

    // Default: newest first (seeded post 3: Tonkotsu Ramen has newest ts)
    await expect(page.locator("#pg article h3").first()).toHaveText("Tonkotsu Ramen");

    // Oldest first (seeded post 1: Masala Dosa)
    await sort.selectOption("oldest");
    await expect(page.locator("#pg article h3").first()).toHaveText("Masala Dosa");

    // Most appreciated (Tonkotsu Ramen has 21 likes vs 14 and 9)
    await sort.selectOption("liked");
    await expect(page.locator("#pg article h3").first()).toHaveText("Tonkotsu Ramen");
  });
  test("allows only the author to edit and delete their own note", async ({ page }) => {
    const authorEmail = await createCustomer(page, "author");
    await page.goto("/community.html");

    // Seeded posts should not show Edit/Delete for this user
    await expect(page.getByRole("button", { name: /edit masala dosa recommendation/i })).toHaveCount(0);
    await expect(page.getByRole("button", { name: /delete masala dosa recommendation/i })).toHaveCount(0);

    // Create a new note as author
    await page.locator("#pd").fill("Cacio e Pepe");
    await page.locator("#pt").fill("Silky peppery pasta.");
    await page.getByRole("button", { name: /share your note/i }).click();

   

    // Edit the note
    await page.getByRole("button", { name: /edit cacio e pepe recommendation/i }).click();
    const editForm = page.locator("#pg .community-edit-form");
    await editForm.getByLabel("The dish").fill("Tiramisu");
    await editForm.getByLabel("The reason to go").fill("Rich espresso and mascarpone.");
    await editForm.getByRole("button", { name: /save changes/i }).click();
    await expect(page.locator("#pg")).toContainText("Tiramisu");

    // Switch to a second customer without clearing localStorage
    await switchCustomer(page, `other-${Date.now()}@example.com`);
    await expect(page.getByRole("button", { name: /edit tiramisu recommendation/i })).toHaveCount(0);
    await expect(page.getByRole("button", { name: /delete tiramisu recommendation/i })).toHaveCount(0);

    // Switch back to original author and delete the note
    await switchCustomer(page, authorEmail);
    await page.getByRole("button", { name: /delete tiramisu recommendation/i }).click();
    await expect(page.locator("#pg")).not.toContainText("Tiramisu");
    await expect(page.locator("#ts")).toHaveText("Note deleted");
  });
  test("allows a logged-in user to report a note once and stores the report", async ({ page }) => {
    const reporterEmail = await createCustomer(page, "reporter");
    await page.goto("/community.html");

    await page.getByRole("button", { name: /report masala dosa recommendation/i }).click();
    await page.getByLabel("Reason for flagging").selectOption("Spam or promotional");
    await page.getByRole("button", { name: /submit report/i }).click();

    await expect(page.locator("#ts")).toHaveText("Report submitted");
    const reportedBtn = page.getByRole("button", { name: /reported masala dosa recommendation/i });
    await expect(reportedBtn).toBeDisabled();

    const storedReports = await page.evaluate(() => JSON.parse(localStorage.getItem("nomo_reports") || "[]"));
    expect(storedReports).toHaveLength(1);
    expect(storedReports[0]).toMatchObject({
      postId: 1,
      reporter: reporterEmail,
      reason: "Spam or promotional",
    });
  });
});
