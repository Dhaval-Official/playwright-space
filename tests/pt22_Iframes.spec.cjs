const {test, expect} = require('@playwright/test')

test('testing IFrames', async({page}) => {
    
    test.slow();
    await page.goto('https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_onclick');

    const pageIframe = page.frameLocator("xpath=//iframe[@id='iframeResult']");
    await page.waitForTimeout(5000);
    await pageIframe.locator("//button[normalize-space()='Click me']").click();
    await page.waitForTimeout(5000);
    await page.locator("//button[@id='runbtn']").click();



    
  
})


