const {test, expect} = require('@playwright/test')

test('testing Mouse Slider', async({page}) => {       //CRUX

    await page.goto("https://www.flipkart.com/")
    await page.locator("(//*[@id='container']//div[2])[30]").getByRole("img").first().click();
    await page.waitForTimeout(3000);
    
    await page.waitForTimeout(3000);
    const sl = await page.locator("//*[@id='container']/div/div[3]/div/div[1]/div/div[1]/div/section[8]/div[3]/div[1]/div[1]/div")
    const bb = await sl.boundingBox();
    await page.waitForTimeout(3000);

    await page.mouse.move(bb.x + bb.width/2, bb.y + bb.height);
    await page.waitForTimeout(3000);
    await page.mouse.down();
    await page.waitForTimeout(3000);
    await page.mouse.move(bb.x + 40, bb.y + bb.height/2);
    await page.waitForTimeout(3000);
    await page.mouse.up();
    await page.waitForTimeout(3000);    

})

