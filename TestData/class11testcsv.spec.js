import { test, expect } from "@playwright/test";

import fs from "fs";

import { parse } from "csv-parse/sync";

let url = "https://demowebshop.tricentis.com/";
let csvPath = "TestData/data -.csv"
let data = fs.readFileSync(csvPath, "utf-8");
let records = parse(data, {
    columns:true,
    skip_empty_lines : true,
    skip_records_with_empty_values : true
})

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