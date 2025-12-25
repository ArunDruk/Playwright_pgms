import {test, expect} from '@playwright/test';

test("frames handling", async ({page})=>{
    const url = "https://ui.vision/demo/webtest/frames/"
    await page.goto(url);

    //to get total number of frames present in webpage
    const frameCount = await page.frames();
    console.log("Number of frames = ",frameCount.length);

    // To locate the frame
    // Approach 1: Using Frame object by name or passing the url
    /*
    const frame1 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
    await frame1.fill("[name='mytext1']","Welcome Arun Kumar");
    await page.waitForTimeout(3000)
    */

    // Approach 2: using Frame locator
    await page.frameLocator("frame[src='frame_1.html']").locator("[name='mytext1']").fill("Welcome Arun Kumar");
    await page.waitForTimeout(3000);
    await page.close();



})