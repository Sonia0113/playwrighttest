import {test} from "@playwright/test";

test('keyboard actions' , async({page})=>{
    await page.goto('https://demoqa.com/automation-practice-form');
    await page.getByPlaceholder("First Name").fill("sonia");
    await page.keyboard.press("Control+A");
    await page.keyboard.press("Control+C");
    await page.keyboard.press("Tab"); 
    await page.keyboard.press("Control+V"); 
    await page.waitForTimeout(4000); 
})