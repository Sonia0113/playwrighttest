import { test, expect } from "@playwright/test";

test("child page @regression", async ({browser})=>{
  let context = await browser.newContext();
  let page = await context.newPage();
  await page.goto("https://practicetestautomation.com/courses/");
  let [childpage] = await Promise.all([context.waitForEvent('page'),
       page.getByRole("link", {name:"Selenium WebDriver with Java: AI-Powered Test Automation"}).click()]);

await childpage.getByRole("link", {name:"Log in"}).first().click();
await childpage.waitForTimeout(4000);
})