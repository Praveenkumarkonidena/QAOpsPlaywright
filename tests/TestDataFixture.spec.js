 const {test, expect} = require('@playwright/test');
 const {POManager} = require('../pageobjects/POManager');
 const {customtest} = require('../utils/custom-test-fixture-base');

 // Parameterization of tests will not work for custom test fixtures
 // here we are creating custom test fixtures.. by default we have page, browswer etc., as default fixtures
 customtest('Client App PO login', async ({page, testDataForOrder})=>
 {
   const poManager = new POManager(page);
    //js file- Login js, DashboardPage
    //  const username = "anshika@gmail.com";
    //  const password = "Iamking@000"
    //  const productName = 'Zara Coat 4';
     const products = page.locator(".card-body");
     const loginPage = poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password);
     const dashboardPage = poManager.getDashboardPage();
     await dashboardPage.searchProductAddCart(testDataForOrder.productName);
     await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);
   await dashboardPage.navigateToOrders();
   const ordersHistoryPage = poManager.getOrdersHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
 });

 



 

