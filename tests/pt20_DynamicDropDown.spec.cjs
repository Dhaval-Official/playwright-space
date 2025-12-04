const {test, expect} = require('@playwright/test')

test('testing Dynamix Dropdown', async({page}) => {
    
    test.slow();
    await page.goto('https://codenboxautomationlab.com/practice/');
    const countryPlace = page.locator("xpath=//input[@id='autocomplete']");
    await countryPlace.clear({delay: 1000});
    await countryPlace.pressSequentially('land', {delay:1000});
    await page.locator("xpath=//ul[@id='ui-id-1']")
        .getByRole('listitem')
        .filter({hasText:'Finland'})
        // .filter('Finland')               //Does not work
        .click();
    
  
})


