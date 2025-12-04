const {test, expect} = require('@playwright/test')

test('testing Fixture and context', async({browser}) => {       //CRUX

    const context = await browser.newContext(({baseURL:"https://playwright.dev/docs/test-fixtures", colorScheme:'light'}));
    const page = await context.newPage();
        await page.waitForTimeout(5000);   
    await page.goto("/search?q=test");
    await page.waitForTimeout(5000);   

})


test('testing Fixture and context2', async({page}) => {         //basic most casual way 

    await page.goto("https://google.com/");

})