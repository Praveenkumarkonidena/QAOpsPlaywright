const { test, expect } = require('@playwright/test');

// test.describe.configure({mode: 'parallel'});
// test.describe.configure({mode: 'serial'});

test.only('@smoke Pop-up Validation', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    // await page.goto('https://google.com');
    // await page.goBack();
    // await page.goForward();

    // text hidden/visible assertions
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();

    // dialog
    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();

    // mouse hover
    await page.locator('#mousehover').hover();

    // iframes
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framesPage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);


});

// Screenshots & Visual Testing
test('Screenshot & Visual Comparision', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator('#displayed-text')).toBeVisible();
    // Partial screenshot
    await page.locator('#displayed-text').screenshot({path: 'partialScreenshot.png'});
    await page.locator('#hide-textbox').click();
    // screenshot
    await page.screenshot({path: 'screenshot.png', fullPage: true});
    await expect(page.locator('#displayed-text')).toBeHidden();

    await expect(page).toHaveScreenshot('screenshot.png');
});

// Visual Comparision - Visual Testing
// screenshot -> store -> compare with new screenshot -> if any changes, fail the test
test('Visual Comparision - Visual Testing', async ({page}) => {
    await page.goto('https://www.google.com');
    expect(await page.screenshot()).toMatchSnapshot('landingPage.png'); 
});