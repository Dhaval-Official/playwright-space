const {test, expect} = require('@playwright/test')

test('testing Xpath&CssSelector', async({page}) => {
    await page.goto('https://login.salesforce.com/') 
    await page.locator("xpath=//*[@id='username']").fill("ABC");
    await page.locator("css=#password").fill("ABC");
})

