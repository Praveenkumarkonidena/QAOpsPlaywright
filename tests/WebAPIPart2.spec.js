const { test, expect } = require('@playwright/test');

let webcontext;
test.beforeAll(async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill("anshika@gmail.com");
    await page.locator('#userPassword').fill("Iamking@000");
    await page.locator("[value='Login']").click();
    await page.locator('.card-body b').first().waitFor();

    await context.storageState({ path: 'state.json' });
    webcontext = await browser.newContext({ storageState: 'state.json' });
});

// Section 4: Playwright Basic methods for Web Automation testing with examples
test('Client App login', async () => {
    const selectedProductName = 'ZARA COAT 3';
    const email = "anshika@gmail.com";
    const page = await webcontext.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    const products = page.locator('.card-body');
    // await page.locator('#userEmail').fill("anshika@gmail.com");
    // await page.locator('#userPassword').fill("Iamking@000");
    // await page.locator("[value='Login']").click();
    
    // // 20. Techniques to wait dynamically for new page in  Service based applications
    // await page.waitForLoadState('networkidle'); // -> we are asking wait until network is idle - waits until all api calls are loaded
    // await page.locator('.card-body b').first().waitFor(); // --> use waitFor() instead of waitForLoadState
    const allTitles = await page.locator(".card-body b").allTextContents(); // we know this alone will not give any result, as it will not wait till element loads
    console.log(allTitles);

    const count = await products.count();
    for (let i=0; i<count; i++) {
        const productName = await products.nth(i).locator("b").textContent();
        if(productName === selectedProductName) {
            // add to cart
            await products.nth(i).locator("button:has-text('Add To Cart')").click();
            // await products.nth(i).locator("text= Add To Cart").click();
            break;
        }        
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();

    // 32. Handling Auto suggestive dropdown options with playwright - Example
    await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:100});
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for(let i=0; i<optionsCount; i++) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if(text === " India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    // 34. Complete E2E flow of Placing the order and grab the OrderID with Playwright
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);
    
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    
    
    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

});

test('Test case 2', async () => {
    const page = await webcontext.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    const allTitles = await page.locator(".card-body b").allTextContents(); // we know this alone will not give any result, as it will not wait till element loads
    console.log(allTitles);
});