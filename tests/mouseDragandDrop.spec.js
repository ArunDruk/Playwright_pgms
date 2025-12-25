import {test, expect} from '@playwright/test'

test("mouse drag and drop action", async ({page})=>{
    const url = "https://testautomationpractice.blogspot.com/";
    await page.goto(url);

    let drag_element=await page.getByText("Drag me to my target");
    let drop_element= await page.getByText("Drop here");

    // Approach 1 - Using hover() and mouse.down() & mouse.up() actions
    /*
    await drag_element.hover()
    await page.mouse.down()

    await drop_element.hover()
    await page.mouse.up()

    await page.waitForTimeout(5000);
    */

    // Approach 2 - using dragTo() method
    await drag_element.dragTo(drop_element);
    await page.waitForTimeout(3000);

})