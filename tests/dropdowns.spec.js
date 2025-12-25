import {test, expect} from '@playwright/test';

test('selecting from dropdown',async ({page})=>{

    const url = "https://testautomationpractice.blogspot.com/";
    await page.goto(url);
/*
    await page.locator('#country').selectOption('Japan');
    await page.waitForTimeout(3000);

    await page.selectOption('#country',{label:'France'})
    await page.waitForTimeout(3000);

    await page.locator('#country').selectOption({value:'brazil'});
    await page.waitForTimeout(3000);

    await page.selectOption('#country',{index: 1});
    await page.waitForTimeout(3000)
   */
   
    /* To display all the options available in the dropdown */
    /*
    let drpdown_options = await page.locator('#country option').elementHandles();
    console.log(drpdown_options.length);
    // await expect(drpdown_options.length).toHaveCount(10);
    await expect(drpdown_options.length).toBe(10);

    for(let option of drpdown_options){
        let text = await option.textContent();
        console.log(text.trim());
    }
        */

    // check presence of value in the drop down - Approach 1
    /*
    const textVal = await page.locator('#country').textContent()
    expect(textVal.includes('India')).toBeTruthy();
    */

    //check presence of value using looping -- Approach 2
    /*
     let drpdown_options = await page.$$('#country option')
    console.log(drpdown_options.length);
    await expect(drpdown_options.length).toBe(10);

    let flag= false;
    for(let option of drpdown_options){
        let text = await option.textContent();
        if (text.includes('Japan'))
        {
             flag = true;       
            console.log("Inside if condition",flag);
            break;
        }
           
    }
    console.log(flag)
    expect(flag).toBeTruthy();
    */

    // Selecting the option using the loop
    let drpdown_options = await page.$$('#country option')
    for(let option of drpdown_options){
        let text = await option.textContent();
        if (text.includes('Japan'))
        {
             flag = true;       
            console.log("Inside if condition",flag);
            break;
        }
           
    }
    console.log(flag)
    expect(flag).toBeTruthy();



})