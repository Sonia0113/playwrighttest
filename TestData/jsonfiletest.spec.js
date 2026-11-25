import { test, expect } from "@playwright/test";

import fs from "fs";

let jsonPath = "TestData/data.json";
let loginData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

let url = "https://demowebshop.tricentis.com/";
for (let{email, password} of loginData){

    test(`login for user ${email}`, async({page})=>{
        await page.goto(url)
        await page.locator(".ico-login").click() ; 
        await page.locator("#Email").fill(email); 
        await page.locator("#Password").fill(password); 
        await page.locator(".login-button").click() ;
       
        let logout = await page.getByRole("link",{name:"Log Out"});
        await expect(logout).toBeVisible();
        await page.waitForTimeout(5000);
    })
}