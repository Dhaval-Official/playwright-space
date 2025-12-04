const {test, expect} = require('@playwright/test')

test('testing getByPlaceholder', async({page}) => {
    await page.goto('https://login.salesforce.com/') //promise 
    await page.getByPlaceholder('search').click();  //will give error
})

