const {test, expect} = require('@playwright/test')

test('testing Static Dropdown', async({page}) => {
    test.slow();
    await page.waitForTimeout(5000);
    await page.goto('https://codenboxautomationlab.com/practice/');
    await page.locator("xpath=//select[@id='dropdown-class-example']").selectOption({value:"option1"})
    await page.waitForTimeout(5000);
    await page.locator("xpath=//select[@id='dropdown-class-example']").selectOption({label:"Appium"});
    await page.waitForTimeout(5000);
    await page.locator("xpath=//select[@id='dropdown-class-example']").selectOption({index:3});
    await page.waitForTimeout(5000);

  
})


