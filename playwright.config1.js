// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000, // -- Global Test timeout.. can change to 60000 also
  expect: {
    timeout: 5000 // -- Global assertions timeout.. can change to 10000 also
  },
  /* Run tests in files in parallel */
  fullyParallel: true,
  workers: 3, // 3 tests will run parallel
  reporter: 'html',
  retries: 2,
  /* Configure projects for major browsers */
  projects: [
    {
      name: 'Safari',
      use: {
        browserName: 'webkit',
        headless: false,
        // actionTimeout: 10000 // -- Global Action timeout.. can change to 10000 also
        // navigationTimeout: 5000 // -- Global Navigation timeout.. can change to 10000 also
        screenshot: 'only-on-failure', // we can use only-on-failure
        trace: 'on',
        ...devices['iphone 11'],
        ignoreHTTPSErrors: true,
        permissions: ['geolocation'],
        // video: 'retain-on-failure'
      },
    },
    {
      name: 'Chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on', // we can use only-on-failure
        trace: 'on',
        ...devices['Desktop Chrome']
      },
    }
  ]

});

// Command to run this new config file
// npx playwright test tests/ClientApp.spec.js --config playwright.config1.js --projects=chrome

// run tests with tag
// npx playwright test --grep "@smoke"

// generate allure report
// npx playwright test --grep "@smoke" --reporter=line,allure-playwright

// for default setting
// import { defineConfig } from "@playwright/test";

// export default defineConfig({
//   reporter: [["line"], ["allure-playwright"]],
// });

// allure generate ./allure-results (i think npx is not required)
// allure open ./allure-report (i think npx is not required)

// To run configured scripts from package.json file
// npm run SmokeTest

// To run typescript tests.. no change just file name(.ts)
// npx playwright test tests/ClientAppPO.spec.ts

// To run cucumber project
// npx cucumber-js
// npx cucumber-js --exit (run and then exit)
// Run specific file in cucumber
// npx cucumber-js features/ErrorValidations.feature --exit (run and then exit)
// Important note: This is one of the biggest differences between Playwright Test Runner and Cucumber
// timeouts,headless and any other config from Playwright Test will not work in cucumber, we have to write again
// Cucumber tags
// npx cucumber-js --tags "@Regression" --exit
// Run all Scenarios from one feature file in parallel in cucumber(here 2 is a count, how many parallel executions at once)
// we cannot run multiple feature files parallely in cucumber -  that is a limition here
// npx cucumber-js features/ErrorValidations.feature --parallel 2 --exit (run and then exit)
// Cucumber HTML Report
// npx cucumber-js features/ErrorValidations.feature --parallel 2 --exit --format html:cucumber-report.html
// Retry Failed scenarios
// npx cucumber-js --tags "@Regression" --parallel 2 --retry 1 --exit --format html:cucumber-report.html


// Tagged hooks
// Hooks can be conditionally selected for execution based on the tags of the scenario.
// const {After, Before} = require('@cucumber/cucumber');

// Before(function () {
//   // This hook will be executed before all scenarios
// });

// Before({tags: "@foo"}, function () {
//   // This hook will be executed before scenarios tagged with @foo
// });

// Before({tags: "@foo and @bar"}, function () {
//   // This hook will be executed before scenarios tagged with @foo and @bar
// });

// Before({tags: "@foo or @bar"}, function () {
//   // This hook will be executed before scenarios tagged with @foo or @bar
// });

// // You can use the following shorthand when only specifying tags
// Before("@foo", function () {
//   // This hook will be executed before scenarios tagged with @foo
// });