const { test, expect } = require('@playwright/test');

// Section 3: Getting started with Playwright Automation Core concepts
test.only('@smoke Browser Context Playwright test', async ({ browser }) => {
    // playwright code
    // chrome - plugins/cookies
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
    //css, xpath
    await page.locator('#username').fill("rahulshetty");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await page.locator("#signInBtn").click();
    //wait until this locator shown up page
    //In Selenium we use webdriver wait - to wait until it is present
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    await page.locator('#username').fill("");
    await page.locator('#username').fill("rahulshettyacademy");
    await page.locator('#signInBtn').click();

    console.log(await page.locator(".card-body a").nth(0).textContent());
    console.log(await page.locator(".card-body a").first().textContent());
    console.log(await page.locator(".card-body a").nth(1).textContent());
    console.log(await page.locator(".card-body a").last().textContent());
    console.log(await page.locator(".card-body a").allTextContents());

}
);

// Section 5: Handling UI Components(Dropdowns ,Radio Buttons, Childwindows) with Playwright
test.only('@smoke UI Controls', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator('#username');
    const sgnIn = page.locator('#signInBtn');
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    //assertion
    //  await page.pause(); // this will open one new inspector called playwright inspector, we can debug and see step by step
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    // checkbox
    await page.locator("#terms").click();
    console.log(await page.locator("#terms").isChecked());
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    console.log(await page.locator("#terms").isChecked());
    await expect(page.locator("#terms")).not.toBeChecked();
    expect(await page.locator("#terms").isChecked()).toBe(false);
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    // await is needed where we perform some action.. 
    // ex: 
    // await expect(page.locator("#terms")).toBeChecked();
    // --> here action is performed outside that is at toBeChecked()s
    // expect(await page.locator("#terms").isChecked()).toBeFalsy();
    // --> whereas here we perform action inside at isChecked().. that's the reason await is inside

    await expect(page.locator("[href*=documents-request]")).toHaveAttribute('class', 'blinkingText');
});



test.only('Child Window handles', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*=documents-request]");

    // How do you handle a new tab in Playwright?
    // I use page.context().waitForEvent('page') or context.waitForEvent('page') along with Promise.all(). 
    // This ensures Playwright starts listening for the new page before triggering the action that opens it, avoiding race conditions."
    const [newPage] = await Promise.all([ // --> It waits for both new page event and click action to occur simultanously..
        context.waitForEvent('page'), // --> listen for any new page - pending, rejected, fullfilled
        documentLink.click() // --> new page is opened
    ]);

    const text = await newPage.locator(".red").textContent();
    console.log(text);
    // Target is to fill rahulshettyacademy.com(from above received text) in username input field in parent page
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    console.log("domain: ", domain);
    await page.locator('#username').fill(domain); // --> we are filling in parent page
    // await page.pause();
    console.log(await page.locator('#username').textContent()); // --> this will not return any value because it will not give updated value
    console.log(await page.locator('#username').inputValue()); // working on a form when you enter alter the form programatically then when you immediatlly grab that then use inputValue instead of textContent()
});

//test.use({ browserName: 'webkit'});
test.skip('Browser Context-Validating Error login', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    // page.route('**/*.{jpg,png,jpeg}',route=> route.abort());
    const userName = page.locator('#username');
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");
    page.on('request', request => console.log(request.url()));
    page.on('response', response => console.log(response.url(), response.status()));
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //css 
    await userName.type("rahulshetty");
    await page.locator("[type='password']").type("learning");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    //type - fill
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    //race condition
    await Promise.all(
        [

            page.waitForNavigation(),
            signIn.click(),
        ]
    );
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();

    console.log(allTitles);

});
