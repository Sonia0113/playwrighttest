//multiple selects
import { test , expect} from "@playwright/test" ;

test("task5 @sanity", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.getByLabel("colors").selectOption(["Yellow", "Red","Green"]);
    await page.waitForTimeout(5000);
});
