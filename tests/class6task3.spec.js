//screenshot

// import path from "node:path";

//test("visible screenshot" , async({page})=>{

    //await page.goto("https://demowebshop.tricentis.com/");
    //await.page.screenshot({path:"screen1.png"});

//})

//screenshot of entire page
test("fullpage screenshot @system", async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    await page.screenshot({path:"1.png", fullPage: true});
});

//screenshot of given element
// test("fullpage screenshot" , async({page})=>{

//     await page.goto("https://demowebshop.tricentis.com/");
//     await.page.getByRole("img",{name : "Tricentis Demo Web Shop"})
//      .screenshot({path:"screenShot"})

// })
import { test , expect} from "@playwright/test" ;