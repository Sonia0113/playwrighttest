import { test, expect } from "@playwright/test";

//test beforeEach and afterEach

let context;
let page;

test.beforeEach(async({browser})=>{
   context = await browser.newContext();
   page = await context.newPage();
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator(".ico-login").click();
    await page.locator("#Email").fill("sontest123@gmail.com");
    await page.locator("#Password").fill("sontest123");
    await page.waitForTimeout(5000);
    await page.locator(".login-button").click();

})

test("books @smoke", async()=>{
    await page.locator("a[href='/books']").first().click();
    await page.locator('h2 a[href="/health"]').click();
    await page.locator("#add-to=cart-button-22").click();
    let message = await page.locatot(".content")
    await expect(message).toContainText("The product has been added to your ");

})


test("shopping car @regressiont", async()=>{
   await page.locator("#topcartlink").click();
   let cartVal = await page.locator(".page-title");
   await expect(cartVal).toHaveText("Shopping cart");
   await page.locator("#CountryId").s
})