import { test, expect } from "@playwright/test";

test("successful login", async ({ page }) => {

// test("successful login", async ({ page, browser }) => {
//   const context = page.context();

  await page.goto("https://www.saucedemo.com");
  await expect(page).toHaveTitle(/Swag Labs/);

  await page.locator('#user-name').fill('problem_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/\/inventory\.html$/);

  await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  await expect(page.locator('[data-test="primary-header"]')).toBeVisible();

//select option from dropdown  
  await page.locator('[data-test="product-sort-container"]').selectOption('Price (low to high)');
  await page.waitForTimeout(5000);
  
//  await expect(page.locator('[data-test="react-burger-menu-btn"]')).toBeVisible();

  // await page.waitForTimeout(5000);

  // //open new tab in the same context
  // const page1 = await context.newPage();
  // await page1.goto("https://www.saucedemo.com/inventory.html");

  // // await page.waitForTimeout(5000);
  // // await page1.close();

  // //open new window with new context
  // const context1 = await browser.newContext();
  // const page2 = await context1.newPage();

  // await page2.goto("https://www.saucedemo.com/inventory.html");
  // await page2.waitForTimeout(5000);

  // await expect(page).toHaveTitle(/Swag Labs/);

  // await page2.getByTestId("username").fill("standard_user");
  // await page2.getByTestId("password").fill("secret_sauce");
  // await page2.getByTestId("login-button").click();

  // await expect(page.getByTestId("item-4-title-link")).toBeVisible();
  // await page.getByTestId("item-4-title-link").click();

  // await expect(page).toHaveURL(
  //   "https://www.saucedemo.com/inventory-item.html?id=4",
  // );
  // // await expect(page.getByTestId("inventory-item-name")).toHaveText(
  // //   "Sauce Labs Backpack",
  // // );
  // await expect(page.getByTestId("inventory-item-desc")).toHaveText(
  //   "carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.",
  // );
  // await expect(page.getByTestId("inventory-item-price")).toHaveText("$29.99");

  // await page.getByRole("button", { name: "Add to cart" }).click();

  // await expect(page.getByTestId("shopping-cart-link")).toHaveText("1");
  // await page.getByTestId("shopping-cart-link").click();

  // await expect(page.getByRole("button", { name: "checkout" })).toBeVisible();
  // await expect(page.getByRole("button", { name: "checkout" })).toBeEnabled();

  // await page.getByRole("button", { name: "checkout" }).click();

  // await expect(page).toHaveURL(
  //   "https://www.saucedemo.com/checkout-step-one.html",
  // );
  // await expect(
  //   page.getByRole("heading", { name: "Checkout: Your Information" }),
  // ).toBeVisible();

  // await expect(page.getByRole("button", { name: "Remove" })).toBeVisible();

  // await page.getByRole("button", {name: "Remove"}).click;
  // await expect(page.getByRole("button", { name: "Remove" })).not.toBeVisible();
  // await expect(page.getByRole("button", { name: "Add to cart" })).toBeVisible();
  // await expect(page.getByTestId("shopping-cart-link")).toBeEmpty();

  //await expect(page.getByTestId("menu_button_container")).toBeVisible();
  //await page.getByTestId("react-burger-menu-btn").click();

  await page.close();
});
