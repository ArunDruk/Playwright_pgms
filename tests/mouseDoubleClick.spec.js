import {test, expect} from '@playwright/test'

test("mouse Doubleclick action", async ({page})=>{
    const url = "https://testautomationpractice.blogspot.com/";
    await page.goto(url)

    // let doubleClick_element = await page.locator("//button[text()='Copy Text']");
   let doubleClick_element =  await page.getByText("Copy Text");
    await doubleClick_element.dblclick();
    await page.waitForTimeout(3000);
    // expect(await page.locator("#field2")).toHaveValue("Hello World!");  // Not working

    const copyElement = await page.locator("#field2");
    await expect(copyElement).toHaveValue("Hello World!");


})