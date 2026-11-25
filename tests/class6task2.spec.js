//upload files

import { test , expect} from "@playwright/test" ;

test("task5 @smoke" , async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#singleFileInput").setInputFiles("")
})