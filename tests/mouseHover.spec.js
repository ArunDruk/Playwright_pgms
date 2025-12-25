import {test, expect} from '@playwright/test'

test("mouse hover action",async ({page})=>{
 const url = "https://demo.nopcommerce.com/"
 await page.goto(url)
 let apparel =await page.locator("//ul[@class='top-menu notmobile']/li[3]/a")
 let clothing = await page.locator("//ul[@class='top-menu notmobile']//li/a[@href='/clothing']")

 await apparel.hover()
 await page.waitForTimeout(2000)
 await clothing.click()
 await page.waitForTimeout(2000)


})