const {test, expect} = require('@playwright/test')

test('launch application', async({page}) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm') //promise 
    await expect (page).toHaveTitle('ParaBank | Welcome | Online Banking')
})