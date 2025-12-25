import {test, expect} from '@playwright/test';

test('locators practicing', async ({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    // await page.waitForTimeout(10000);
    // const company_logo= await page.getByAltText('company-branding');
    // await expect(company_logo).toBeVisible();
    
    await page.getByPlaceholder('Username').fill("Admin");
    // await page.getByRole('input',{type:'password'}).fill("admin123");
    await page.getByPlaceholder('Password').fill("admin123");
    await page.click("button");
    console.log(await page.title())
    expect(await page.title()).toBe('OrangeHRM');

//To print the side sheet menu item names
    // page.waitForSelector("//ul[@class='oxd-main-menu']/li//span");
    await page.waitForTimeout(3000);
    // const menu_items = await page.$$("//ul[@class='oxd-main-menu']/li//span")
   const menu_items = await page.locator("ul[class='oxd-main-menu'] li span").elementHandles()
    
    // const menu_items = await page.$$(".orangehrm-quick-launch-heading p");
  
    console.log("Length of Menu items are:", menu_items.length);
    for (const item of menu_items){
        const menu_name = await item.textContent();
        console.log(menu_name);
    }

    
    await page.waitForTimeout(5000);
    await page.close();
/*
Locators
    //ul[@class='oxd-main-menu']/li//span   - Xpath
    ul[class='oxd-main-menu'] li span   - CSS
    */

})