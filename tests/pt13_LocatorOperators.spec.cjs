const {test, expect} = require('@playwright/test')

test('testing LocatorOperations', async({page}) => {
    await page.goto('https://www.saucedemo.com/') 
    await page.getByPlaceholder('Username').fill("standard_user");
    await page.getByPlaceholder('Password').fill("secret_sauce");
    await page.getByRole('button').click();       
    const productItems = page.locator("xpath=(//*[@class='inventory_item'])");      //CRUX
    await expect(productItems).toHaveCount(6);                                      //CRUX

})

test('testing LocatorOperationsAnd', async({page}) => {
    await page.goto('https://www.saucedemo.com/') 
    
    await page.getByRole("textbox")                                         //CRUX
        .and(page.getByPlaceholder("Username"))                             //CRUX
        .fill("standard_user");                                             //CRUX
    
        await page.getByRole("textbox")                                     //CRUX
        .and(page.getByPlaceholder("Password"))                              //CRUX
        // .or(page.getByPlaceholder("Password"))                              //CRUX  This will fail as or condition will cover Username as well
        .fill("secret_sauce");                                              //CRUX
        
    await page.getByRole('button').click();       
    const productItems = page.locator("xpath=(//*[@class='inventory_item'])");      
    await expect(productItems).toHaveCount(6);                                      

})