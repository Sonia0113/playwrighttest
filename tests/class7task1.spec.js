import { test, expect } from "@playwright/test";

//Simple Alert
//test("Simple Alert" , async ({page}) =>{
 //page.on("dialog" , (dialog)=>{
  //  dialog.accept();
// })
 //await page.goto("https://testautomationpractice.blogspot.com/");
// await page.getByRole("button",{name:"Simple Alert"}).click();

//})

//Confirmation Alert
//test("Confirmation Alert" , async ({page}) =>{
// page.on("dialog" , (dialog)=>{
   // dialog.dismiss();
 //})

//await page.goto("https://testautomationpractice.blogspot.com/");
//await page.getByRole("button",{name:"Confirmation Alert"}).click();

//})

//Prompt Alert
test("Prompt Alert @smoke" , async ({page}) =>{
 page.on("dialog" , (dialog)=>{
    dialog.accept("sonia");
})
 await page.goto("https://testautomationpractice.blogspot.com/");
 await page.getByRole("button",{name:"Prompt Alert"}).click();
 let alertMsg = await page.locator("#demo");
 await expect(alertMsg).toHaveText("Hello sonia! How are you today?");

})

