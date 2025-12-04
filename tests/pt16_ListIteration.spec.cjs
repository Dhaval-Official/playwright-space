const {test, expect} = require('@playwright/test')

test('testing IteratingOver', async({page}) => {
    await page.goto('https://training.rcvacademy.com/');
    const listSection = page.locator("(//div[@class='dynamic-text'])[1]");

    for(const item of await listSection.getByRole('list').all()) {
        console.log(await item.textContent());
        
    }
    
    console.log("\n\nhere comes 2nd\n\n")

    for(const row of await page.getByRole('listitem').all()) {
        console.log(await row.textContent());
    }

    console.log("\n\nhere comes 3rd\n\n")

    const listSection2 = page.locator("(//div[@class='dynamic-text'])[2]");
    const count = await listSection2.count();
    for(var i=0;i<count;i++) {
        console.log(await listSection2.nth(i).textContent());
        
    }
    
    
  
})


