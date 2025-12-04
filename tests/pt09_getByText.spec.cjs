const {test, expect} = require('@playwright/test')

test('testing getBytext', async({page}) => {
    await page.goto('https://login.salesforce.com/') //promise 
    await page.getByText('Forgot Your Password?').click();
})

