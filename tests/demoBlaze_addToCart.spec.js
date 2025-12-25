import {test, expect} from '@playwright/test';

test("demo blaze test", async({page})=>{
const url = "https://www.demoblaze.com/"
await page.goto(url);
//Login
await page.click('#login2');
await page.fill('#loginusername', "pavanol");
await page.fill('#loginpassword', "test@123");

const login_name = await page.locator("//button[text()='Log in']").textContent();
await expect(login_name).toEqual('Log in');
await page.click("//button[text()='Log in']");
await page.waitForTimeout(8000);

// Add to cart
await page.click("//a[text()='Sony xperia z5']")
await page.click("//a[text()='Add to cart']")

//validate the alert box
page.on('dialog', async dialog=>{
    expect(dialog.message()).toContain('Product added.')
    await page.waitForTimeout(4000);
    await dialog.accept()
})

//Validate Login Username
const name = await page.locator("#nameofuser").textContent();
await expect(name).toEqual('Welcome pavanol');

//Logout 
await page.waitForTimeout(2000);
await page.click('#logout2');


})