import { test, expect } from "@playwright/test";
//frames
test("frame @smoke", async ({browser})=>{
  let context = await browser.newContext();
  let page = await context.newPage();
  await page.goto("https://ui.vision/demo/iframes");
  let frametest = await page.frame({url:"https://docs.google.com/forms/d/e/1FAIpQLScP-K8zi-9ar0MCq93D3VIFhegSNPveBfdLqiMfTYR9Q1iSKQ/viewform?embedded=true"});
  await frametest.locator(".wFGF8").first().click();
  await page.waitForTimeout(4000);
})

//frames task
test.only("frametask @system", async ({browser})=>{
  let context = await browser.newContext();
  let page = await context.newPage();
  await page.goto("https://demo.automationtesting.in/Frames.html");
  let frametest = await page.frame({url:"https://demo.automationtesting.in/SingleFrame.html"});
  await frametest.locator("input[type=text]").fill("sonia");
  await page.waitForTimeout(4000);
})
