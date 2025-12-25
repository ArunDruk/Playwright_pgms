import {test, expect} from '@playwright/test'

test("mouse rightclick action", async ({page})=>{
    const url = "https://swisnl.github.io/jQuery-contextMenu/demo.html";
    await page.goto(url)

    let rightclickBtn = await page.locator("//span[text()='right click me']");

    //right click action
    await rightclickBtn.click({button:'right'});
    await page.waitForTimeout(3000);
})