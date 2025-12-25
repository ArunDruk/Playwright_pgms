import {test, expect} from '@playwright/test'

test("keybaord functions", async ({page})=>{
    const url = "https://gotranscript.com/text-compare";

    await page.goto(url);
    let first_inputBox = await page.getByPlaceholder("Paste one version of the text here.")
    await first_inputBox.type("Welcome Arun to Automation");

    await page.waitForTimeout(3000)

    // keyboard - Ctrl+a


    // keyboard - Ctrl+c
    // keyboard - Tab
    // keyboard - Ctrl+v
    page
})