const {test, expect} = require('@playwright/test')

test('testing getByRole', async({page}) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm') //promise 
    await page.getByRole("link", {name:"Forgot login info?"}).click();
})

test('testing getByRole2', async({page}) => {
    await page.goto('https://login.salesforce.com/') //promise 
    // await page.getByRole("textbox").click();        //this will give error & show how many textbox exists
})