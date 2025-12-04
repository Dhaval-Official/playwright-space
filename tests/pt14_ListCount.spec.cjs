const {test, expect} = require('@playwright/test')

test('testing ListItems', async({page}) => {
    await page.goto('https://training.rcvacademy.com/');
    // await expect(page.getByRole('listitem')).toHaveCount(8);
    await expect(page.getByRole('listitem')).toHaveCount(29);
  
})

test('testing ListItems2', async({page}) => {
    await page.goto('https://training.rcvacademy.com/');
    // await expect(page.getByRole('listitem')).toHaveCount(8);
    await expect(page.getByRole('listitem')).toHaveCount(29);
  
})

