const {test, expect} = require('@playwright/test')

test('testing click', async({page}) => {       

    await page.goto('https://textbox.johnjago.com/');
    await page.locator("//textarea").pressSequentially("Hello mate",{delay:500});
    await page.locator("//textarea").press("Control+Shift+ArrowLeft");
    await page.locator("//textarea").press("Backspace");

    await page.locator("//textarea").press("Enter");
    await page.locator("//textarea").fill("World!!!");

    await page.keyboard.down('Shift');
    for(let i=0;i<3;i++) {
        await page.keyboard.press('ArrowLeft');
    }






   
    

})

