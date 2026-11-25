import { test, expect } from "@playwright/test";

test("login @regression", async ({ page }) => {


    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator(".ico-login").click();
    await page.locator("#Email").fill("sontest123@gmail.com");
    await page.locator("#Password").fill("sontest123");
    await page.locator(".login-button").click();

    //select books
    await page.locator("a[href='/books']").first().click();
    await page.waitForTimeout(3000);

    })

