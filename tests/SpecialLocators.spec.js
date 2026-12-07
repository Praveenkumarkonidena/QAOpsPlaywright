const { test, expect } = require('@playwright/test');

// Section 7: Section 7: Playwright Unique GetBy Locators for Smart Testing & Test Runner usage
test.only('Playwright Special Locators', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();
    // await page.getByLabel("Employed").check(); // click or check both are fine
    await page.getByLabel("Gender").selectOption("Female");

    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button",{name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

    await page.getByRole("link",{name: 'Shop'}).click();

    // filter
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button", {name: 'Add '}).click();
    // await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click(); // both are same.. as we have only one button, no need to mention name
});

// Playwright Timeouts
test.only('Playwright Timeouts - Assertion Timeout, Action Timeout, Test Timeout', async ({ page }) => {
    const slowExpect = expect.configure({ timeout: 10000 }); // test level - expect assertions timeout
    // generally 30seconds default timeout will be there to execute a test.. if it exceeds then error..
    test.setTimeout(60000); // test level - Test timeout.. for Test step level timeout is not available
    page.setDefaultTimeout(9000); // test level - Action timeout..

    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();
    // await page.getByLabel("Employed").check(); // click or check both are fine
    await page.getByLabel("Gender").selectOption("Female");

    await page.getByPlaceholder("Password").fill("abc123");
    // step level - Actiontimeout
    await page.getByRole("button",{name: 'Submit'}).click({timeout: 7000});
    await page.getByText("Success! The Form has been submitted successfully!.").click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

    // Assertion Timeouts
    // 5 seconds default timeout for expect assertions -- {timeout: 10000} -- step level
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 10000});
    // test level - Test timeout
    await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();

    await page.getByRole("link",{name: 'Shop'}).click();

    // filter
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button", {name: 'Add '}).click();
    // await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click(); // both are same.. as we have only one button, no need to mention name
    
});