const {test, expect} = require('@playwright/test')

test('testing getByAltText', async({page}) => {
    await page.goto('https://playwright.dev/docs/intro');
    await page.getByAltText("Playwright logo").click();     //will fail as 2 elements with it exist
})

