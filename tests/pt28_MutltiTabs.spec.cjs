const {test, expect} = require('@playwright/test')

test('testing MutltiTabs', async({browser}) => {       //CRUX

    const context = await browser.newContext();
    const page = await context.newPage();  
    await page.goto("https://training.rcvacademy.com/")

    const [newPage] = await Promise.all([           //if the click opens 3 pages [newPage] -> [newPage,newPage2,newPage3]
        context.waitForEvent("page"),
        page.locator("(//img)[3]").click(),
    ]);

    // await newPage.waitForEvent();
    await newPage.locator("//button[@aria-label='Install']").click();
    await newPage.waitForTimeout(2000);
    await newPage.locator("(//button[contains(text(), 'Cancel')])[2]").click();
    await newPage.waitForTimeout(2000);
    // await newPage.close();

    await page.bringToFront();    
    await page.waitForTimeout(2000);
    await page.locator("(//*[@id='name'])[1]").fill("Back here");
    await page.waitForTimeout(2000);


    
})

