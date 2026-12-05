const { test, expect } = require('@playwright/test');
const {POManager} = require('../pageobjects/POManager');

test('amazon Dashboard', async ({page}) => {
    const poManager = new POManager(page);
    const amazonDashboardPage = poManager.getAmazonDashboardPage();
    await amazonDashboardPage.goTo(); // goto method
    // await expect(amazonDashboardPage.toasterAlert).toBeVisible();
    // await amazonDashboardPage.dismissToasterAlert.click();
    await amazonDashboardPage.toasterVisible();
    await amazonDashboardPage.selectItemFromSearchTextBox();
    await expect(amazonDashboardPage.iphoneSearchResult).toBeVisible();
    await amazonDashboardPage.clickSecondProduct();
    await expect(amazonDashboardPage.selectedProductTitle).toContainText('Apple iPhone 17, US Version, 256GB, eSIM, Black- Unlocked (Renewed)');

    page.goBack();
});

test('Check iframes present in the Page', async ({page}) => {
    const poManager = new POManager(page);
    const amazonDashboardPage = poManager.getAmazonDashboardPage();
    // await amazonDashboardPage.goTo();
    // await amazonDashboardPage.toasterVisible();
    await amazonDashboardPage.checkIframes();
});

test('download file', async ({page}) => {
    const poManager = new POManager(page);
    const amazonDashboardPage = poManager.getAmazonDashboardPage();

    await amazonDashboardPage.downloadFiles();
});

test('Upload a File', async ({page}) => {
    const poManager = new POManager(page);
    const amazonDashboardPage = poManager.getAmazonDashboardPage();

    await amazonDashboardPage.uploadFile();
    await expect(amazonDashboardPage.toastMessage).toBeVisible();
    await expect(amazonDashboardPage.toastMessage).toContainText("Updated Excel Data Successfully.");
});