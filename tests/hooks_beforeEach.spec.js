import {test, expect} from '@playwright/test';


let page;
let url;
let a;
test.beforeEach( async ({browser})=>{
    page = await browser.newPage();
    url = "https://www.demoblaze.com/"
    await page.goto(url);
    await page.click('#login2');
    await page.fill('#loginusername', "pavanol");
    await page.fill('#loginpassword', "test@123");
    const login_name = await page.locator("//button[text()='Log in']").textContent();
    await expect(login_name).toEqual('Log in');
    await page.click("//button[text()='Log in']");
    await page.waitForTimeout(8000);

})

test.afterEach(async ()=>{
await page.waitForTimeout(2000);
await page.click('#logout2');
})

test("validate welcome user greeting", async()=>{
a=20;
console.log("In first test, value of a",a);
const name = await page.locator("#nameofuser").textContent();
await expect(name).toEqual('Welcome pavanol');

})

test("number of products displayed on home page", async()=>{
    const productCount = await page.$$("h4.card-title a");
    await expect(productCount).toHaveLength(9);
})

test("add product to cart",async()=>{
    console.log("In third test, value of a",a);
    await page.click("//a[text()='Sony xperia z5']")
    await page.click("//a[text()='Add to cart']")

//validate the alert box
page.on('dialog', async dialog=>{
    expect(dialog.message()).toContain('Product added.')
    await page.waitForTimeout(4000);
    await dialog.accept()
})
})