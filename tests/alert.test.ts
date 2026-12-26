import {test, expect} from "@playwright/test";

test("test alert", async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on("dialog", async (dialog) => {
        console.log(dialog.message());
        await dialog.accept("Prasanta");
    });

    // await page.locator("text=Click for JS Alert").click();
    // await expect(page.locator("text=You successfully clicked an alert")).toBeVisible();

    // await page.locator("text=Click for JS Confirm").click();
    // await expect(page.locator("text=You clicked: Ok")).toBeVisible();

    await page.locator("text=Click for JS Prompt").click();
    await expect(page.locator("#result")).toContainText("Prasanta");

    await page.close();
})