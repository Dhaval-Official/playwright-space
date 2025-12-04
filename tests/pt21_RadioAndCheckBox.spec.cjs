const {test, expect} = require('@playwright/test')

test('testing Checkboxes and radio buttonn', async({page}) => {
    
    await page.goto('https://codenboxautomationlab.com/practice/');

    //checkbox
    await page.locator("xpath=//input[@id='checkBoxOption2']").click();
    expect(page.locator("xpath=//input[@id='checkBoxOption2']")).toBeChecked();

    //radio btn
    await page.locator("xpath=//input[@type='radio']").first().click();
    await page.waitForTimeout(5000);
    await page.locator("xpath=//input[@type='radio']").last().click();
    await page.waitForTimeout(5000);
    await page.locator("xpath=//input[@type='radio']").nth(0).click();          //this will select first
    
  
})


