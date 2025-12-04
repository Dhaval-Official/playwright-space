const {test, expect} = require('@playwright/test')

test('testing AllinList', async({page}) => {
    await page.goto('https://training.rcvacademy.com/');
    const listSection = page.locator("(//div[@class='dynamic-text'])[1]")
    await expect(listSection.getByRole('listitem')).toHaveCount(3);
    await expect(listSection.getByRole('listitem'))
        .toHaveText(["Access to all FREE courses",                      //Verifies All
            "Access to any new FREE courses",
            "Discounted price for paid courses"
        ]);
    
  
})

test('testing Verify1Item', async({page}) => {
    await page.goto('https://training.rcvacademy.com/');
    const listSection = page.locator("(//div[@class='dynamic-text'])[1]")
    await expect(listSection.getByRole('listitem')).toHaveCount(3);
    await expect(listSection.getByRole('listitem')
        .filter({hasText:'Access to any new FREE courses'}))            //Verifies 1 specific item
        .toHaveText('Access to any new FREE courses');
})
    
  

