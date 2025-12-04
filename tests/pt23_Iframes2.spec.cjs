const {test, expect} = require('@playwright/test')

test('testing IFrames2', async({page}) => {
    
    test.slow();
    await page.goto('https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_onclick');
    const locator = page.locator("//*[@id='iframeResult']");
    const iframeLocator = locator.contentFrame();

    await iframeLocator.locator("//button[normalize-space()='Click me']").click();
    await page.waitForTimeout(5000);   
    await page.locator("//button[@id='runbtn']").click();



    
  
})


