import { test, expect } from "@playwright/test";

let url = "http://automationexercise.com";
let email = "sontest123@gmail.com";
let password = "sontest123";

test("Testcase14", async ({ page }) => {

    //Launch browser
    await page.goto(url);

    //Verify Homepage is visible 
    let homepage = await page.getByRole("link", {name:"Home"});
    await expect(homepage).toBeVisible();

     //Add products to cart
    await page.getByRole("link", {name:"Products"}).click();
    await page.locator(".product-image-wrapper").filter({ hasText: "Blue Top" }).locator(".productinfo .add-to-cart").first().click();



});