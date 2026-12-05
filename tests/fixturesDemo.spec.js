const {test, expect, request} = require('@playwright/test');
const {customTest} = require('../utils/fixtures.js');

customTest("Fixtures demo", async ({ authenticatedPage, createOrder }) => {
    // Login to application/create order and verify if the order is created from History page.
    // Use the authenticatedPage fixture here
    authenticatedPage.goto('https://rahulshettyacademy.com/client');
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId, { exact: true })).toBeVisible();
    // order Id
    
});
