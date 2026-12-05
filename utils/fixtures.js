const base = require('@playwright/test');
const {APiUtils} = require('./APiUtils.js');
const {request} = require('@playwright/test');

const loginPalyload = {userEmail: "anshika@gmail.com", userPassword: "Iamking@000"};
const createOrderPalyload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

exports.customTest = base.test.extend({
    // Define your custom fixtures here
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://rahulshettyacademy.com/client');
        await page.locator('#userEmail').fill("anshika@gmail.com");
        await page.locator('#userPassword').fill("Iamking@000");
        await page.locator("[value='Login']").click();
        await use(page);
        console.log('Authenticated page fixture completed');

        //tear down - for context, we use context.close() and for apiContext, we use apiContext.dispose()
        await context.close();
    },
    createOrder: async ({}, use) => {
        // Define the createOrder fixture logic here
        const apiContext = await request.newContext();
        const apiUtils = new APiUtils(apiContext, loginPalyload);
        const response = await apiUtils.createOrder(createOrderPalyload);
        await use(response);

        //tear down - for context, we use context.close() and for apiContext, we use apiContext.dispose()
        await apiContext.dispose();
    }
});