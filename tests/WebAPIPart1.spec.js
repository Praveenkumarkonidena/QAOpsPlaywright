const { test, expect, request } = require('@playwright/test');
const { APiUtils } = require('../utils/APiUtils');

const loginPalyload = {userEmail: "anshika@gmail.com", userPassword: "Iamking@000"};
const createOrderPalyload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

let response;

test.beforeAll(async () => {
    console.log('before all');

    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext, loginPalyload);
    response = await apiUtils.createOrder(createOrderPalyload);

});

// End to end validation with mix of Api and Web Concepts - Reduce test execution time by using API calls to create order and then validate it on UI
test('Place the Order', async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto('https://rahulshettyacademy.com/client');
    
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    
    
    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (response.orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();

});
