
//fixtures --> pre defined env 
//in-built fixtures 
// 1. browser 
// 2. page 

//Launch browser for single tab project


import { test, expect } from "@playwright/test";

test("register", async ({ page }) => {

// test --> allow us to write the tests 
// expect --> allow us to write the expected results (assertions)


    await page.goto("https://demowebshop.tricentis.com/");

    //page > opens a incognito browser/ browser context + tab(page)
    //no cookies or sessions or details stored
    //test is written

    await page.waitForTimeout(5000); 
})
//--headed > will run the test in headed mode(visible mode)