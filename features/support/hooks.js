const { After, Before, BeforeStep, AfterStep, Status, BeforeAll, AfterAll } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { POManager } = require('../../pageobjects/POManager');

Before(async function () {
    console.log("Before");
    const browser = await chromium.launch({
        headless: true
    });
    const context = await browser.newContext();
    const page = await context.newPage();
    this.poManager = new POManager(page);
});

After(function () {
    console.log("I am the last one to execute");
});

BeforeStep(function () {
    // This hook will be executed before all steps in a scenario with tag @foo
    console.log("BeforeStep");
});

AfterStep(async function ({ result }) {
    console.log("AfterStep");
    // This hook will be executed after all steps, and take a screenshot on step failure
    if (result.status === Status.FAILED) {
        this.page.screenshot({ path: 'screenshot1.png' });
    }
});

BeforeAll(function () {
    console.log("BeforeAll");
});

AfterAll(function () {
    console.log("AfterAll");
});