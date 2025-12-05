const {test, expect} = require('@playwright/test')

test('testing click', async({page}) => {       

    await page.goto('https://textbox.johnjago.com/');
    await page.locator("//textarea").pressSequentially("Entering values", {delay:500});
    await page.locator("//textarea").dblclick();                    //double click
    await page.locator("//textarea").click({button:"right"});       //right click

   
    

})

