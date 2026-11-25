import { test, expect } from "@playwright/test";

let url = "https://demowebshop.tricentis.com/";
let email = "sontest123@gmail.com";
let password = "sontest123";
let product = ['book' , 'computer' , "gift card" , "jewelry" ] ; 

    

test(`search for product ${item}`, async({page})=>{
    await page.goto(url)
    await page.locator(".ico-login").click() ; 
    await page.locator("#Email").fill(email); 
    await page.locator("#Password").fill(password); 
    await page.locator(".login-button").click() ;
    await page.locator("#small-searchterms").fill(item); 
    await page.getByRole('button' , {name :"Search"}).click() ; 
    await page.waitForTimeout(5000); 
    })

