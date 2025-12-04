const {test, expect} = require('@playwright/test')

test('testing Xpath&CssSelector', async({page}) => {
    await page.goto('https://www.saucedemo.com/') 
    await page.getByPlaceholder('Username').fill("standard_user");
    await page.getByPlaceholder('Password').fill("secret_sauce");
    await page.getByRole('button',{name:"login-button"}).click();       
    await page.locator("xpath=(//*[@class='inventory_item'])")
        .filter({hasText:'Sauce Labs Bolt T-Shirt'})                    //crux
        .getByRole('button',{name:"Add to Cart"})                       //In case if there are multiple copies of button
        .click();      
    
})

