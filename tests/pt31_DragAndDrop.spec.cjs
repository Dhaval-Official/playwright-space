const {test, expect} = require('@playwright/test')

test('testing Drag & Drop', async({page}) => {       

    await page.goto('https://jqueryui.com/droppable/');
    await page.waitForTimeout(3000);   

    const pageIFrame = await page.locator("//*[@id='content']/iframe");
    const toDrag = await pageIFrame.locator("//*[@id='draggable']/p");
    const toDrop = await pageIFrame.locator("//*[@id='droppable']");
    // await toDrag.dragTo(toDrop);                 //Does not work need to check out
    
    
    
    
    await page.waitForTimeout(3000);    
    

})

