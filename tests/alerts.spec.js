import {test, expect} from '@playwright/test';

test.skip("alert with Ok button", async ({page})=>{
    const url = "https://testautomationpractice.blogspot.com/"
    await page.goto(url)

    //Enabling dialog window handler
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box');
        await page.waitForTimeout(3000);
        await dialog.accept();

    })
    await page.locator("//button[@id='alertBtn']").click()

})
test.skip("confirmation alert with Ok and cancel buttons", async ({page})=>{
    const url = "https://testautomationpractice.blogspot.com/"
    await page.goto(url)

    //Enabling dialog window handler
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button!');
        await page.waitForTimeout(3000);
        await dialog.accept(); // close by using OK button
        // await dialog.dismiss(); // close by using Cancel button 

    })
    await page.locator("//button[@id='confirmBtn']").click()
    await page.waitForTimeout(2000);

    /* Alert validations are done after closing the alert window,
      hence the assertions will not come in dialog window handler */
    let text = await page.locator('#demo').textContent();
    // await expect(text).toBe("You pressed Cancel!");
    expect(text).toHaveText("You pressed OK!");

})
test("prompt alert to enter a message with Ok and cancel buttons", async ({page})=>{
    const url = "https://testautomationpractice.blogspot.com/"
    await page.goto(url)

    //Enabling dialog window handler
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toContain("Harry Potter")
        await page.waitForTimeout(3000);
        await dialog.accept("The Arun"); // close by using OK button
        // await dialog.dismiss(); // close by using Cancel button 

    })
    await page.locator("//button[@id='promptBtn']").click()
    await page.waitForTimeout(2000);

    /* Alert validations are done after closing the alert window,
      hence the assertions will not come in dialog window handler */
    // let text = await page.locator('#demo').textContent();
    // await expect(text).toBe("You pressed Cancel!");
    await expect(page.locator('#demo')).toHaveText("Hello The Arun! How are you today?");

})