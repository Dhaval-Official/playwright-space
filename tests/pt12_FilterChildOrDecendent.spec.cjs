const {test, expect} = require('@playwright/test')

test('testing FilterChild&Decendent', async({page}) => {
    await page.goto('https://www.saucedemo.com/') 
    await page.getByPlaceholder('Username').fill("standard_user");
    await page.getByPlaceholder('Password').fill("secret_sauce");
    await page.getByRole('button').click();       
    await page.locator("xpath=(//*[@class='inventory_item'])")
        .filter({has: page.getByRole('link', {name:'Sauce Labs Backpack'})})            //crux
        .getByRole('button',{name:"Add to Cart"}) 
        .click();
    
})

test('testing FilterChild&Decendent2Items', async({page}) => {
    await page.goto('https://www.saucedemo.com/') 
    await page.getByPlaceholder('Username').fill("standard_user");
    await page.getByPlaceholder('Password').fill("secret_sauce");
    await page.getByRole('button').click();       
    await page.locator("xpath=(//*[@class='inventory_item'])")
        .filter({has: page.getByRole('link', {name:'Sauce Labs Backpack'})})            //crux
        .getByRole('button',{name:"Add to Cart"}) 
        .click();
    await page.locator("(//*[@class='inventory_item'])")
    .filter({ has: page.getByRole('link', { name: 'Sauce Labs Bike Light' }) })         //crux
    .getByRole('button', { name: "Add to Cart" })
    .click();
    
})

