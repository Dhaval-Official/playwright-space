const {test, expect} = require('@playwright/test')

test('testing getByLabel', async({page}) => {
    await page.goto('https://login.salesforce.com/') //promise 
    await page.getByLabel('Remember me').click();
})

