const {test, expect} = require('@playwright/test')

test('testing Mouse hover', async({page}) => {       //CRUX

    await page.goto("https://www.amazon.in/")
    await page.locator("//span[contains(text(),'Account & Lists')]").hover();
    await page.waitForTimeout(5000);
    
    await page.locator("//span[text()='Your Prime Video']").hover();
    await page.waitForTimeout(5000);
})

