const {test, expect} = require("@playwright/test")

test("Hello program",async ({page})=>{
    await page.goto("https://www.demoblaze.com/");
    const page_title = await page.title();
    console.log(page_title);
    await expect(page).toHaveTitle('STORE');
    
    await page.close();


})