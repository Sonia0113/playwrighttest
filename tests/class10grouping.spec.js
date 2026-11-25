import { test, expect } from "@playwright/test";

test.describe("group1", async({page})=>{

    test("multipleselect @regression" , async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.getByLabel("colors").selectOption(["Yellow", "Red","Green"]);
    await page.waitForTimeout(5000);
})





})