const {test,expect} = require('@playwright/test');
const {TestPOManager} = require('../pageobjects/TestPOManager');

test('Amazon-Test', async({page}) => {
    const poManager = new TestPOManager(page);
    // const amazonDashboardPage = poManager.getAmazonDashboardPage();
    const amazonDashboardPage = poManager.getAmazonDashboardPage();
    await amazonDashboardPage.goTo();
});