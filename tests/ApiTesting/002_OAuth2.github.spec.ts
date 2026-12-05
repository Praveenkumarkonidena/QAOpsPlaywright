/*
API End points: https://docs.github.com/en/rest?apiVersion=2026-03-10

===================================================
GitHub OAuth2 Authentication + API Chaining
===================================================
Prerequisites:
----------------
Step 1: Manually Create an OAuth App in GitHub
Step2: Manually get the Client ID and Client Secret from the OAuth App
Store them in the .env file
Step 3: Generate the Authorization code Manually by opening the authorization URL in the browser.
Store the Authorization code in the .env file
Step 4: Use the Authorization code to get the Access Token using a POST request to GitHub's token endpoint.
(This is done automatically in the first test.)
Step 5: Reuse the same Access Token in all remaining tests.

===================================================
Flow

Generate Access Token
||
Create Repository
||
Get Repository
||
Update Repository
||
Verify Repository
||
Delete Repository
||
Verify Repository Deletion
===================================================

*/

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

const GITHUB_CONFIG = {
    clientId: process.env.GITHUB_CLIENT_ID!,
    clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    authorizationCode: process.env.GITHUB_AUTHORIZATION_CODE!,
    tokenUrl: process.env.GITHUB_TOKEN_URL!,
    apiBaseUrl: process.env.GITHUB_API_BASE_URL!,
    owner: process.env.GITHUB_USERNAME!
};

let accessToken = '';
let repoName = '';

test.describe.serial('GitHub OAuth2 Authentication + API Chaining', () => {
    test('Generate Access Token', async ({ request }) => {
        // Step 1: Generate Access Token using the Authorization code
        const tokenResponse = await request.post(GITHUB_CONFIG.tokenUrl, {
            form: {
                client_id: GITHUB_CONFIG.clientId,
                client_secret: GITHUB_CONFIG.clientSecret,
                code: GITHUB_CONFIG.authorizationCode
            },
            headers: {
                'Accept': 'application/json'
            }
        });

        expect(tokenResponse.ok()).toBeTruthy();
        const tokenResponseBody = await tokenResponse.json();
        console.log('Access Token Response:', tokenResponseBody);
        expect(tokenResponseBody).toHaveProperty('access_token');

        // Store the access token for use in subsequent tests
        accessToken = tokenResponseBody.access_token;
        // test.info().annotations.push({ type: 'Access Token', description: accessToken });
    });

    test('Create Repository', async ({ request }) => {
        repoName = `playwright-repo-${Date.now()}`; // Unique repository name
        const createRepoResponse = await request.post(`${GITHUB_CONFIG.apiBaseUrl}/user/repos`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Accept': 'application/json'
            },
            data: {
                name: repoName,
                description: 'Repository created using Playwright',
                private: false
            }
        });

        expect(createRepoResponse.ok()).toBeTruthy();
        const createRepoResponseBody = await createRepoResponse.json();
        console.log('Create Repository Response:', createRepoResponseBody);
        expect(createRepoResponseBody).toHaveProperty('name', repoName);
    });

    test('Get Repository', async ({ request }) => {
        const getRepoResponse = await request.get(`${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Accept': 'application/vnd.github+json'
            }
        });

        expect(getRepoResponse.ok()).toBeTruthy();
        const getRepoResponseBody = await getRepoResponse.json();
        console.log('Get Repository Response:', getRepoResponseBody);
        expect(getRepoResponseBody).toHaveProperty('name', repoName);
        console.log('Repository Retrieved Successfully:', getRepoResponseBody.full_name);
    });

    test('Update Repository', async ({ request }) => {
        const updateRepoResponse = await request.patch(`${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Accept': 'application/vnd.github+json'
            },
            data: {
                description: 'Updated repository description using Playwright',
                homepage: 'https://playwright.dev',
                has_issues: true,
            }
        });
        expect(updateRepoResponse.ok()).toBeTruthy();
        const updateRepoResponseBody = await updateRepoResponse.json();
        console.log('Update Repository Response:', updateRepoResponseBody);
        expect(updateRepoResponseBody).toHaveProperty('description', 'Updated repository description using Playwright');
        expect(updateRepoResponseBody).toHaveProperty('homepage', 'https://playwright.dev');
        expect(updateRepoResponseBody).toHaveProperty('has_issues', true);
        console.log('Repository Updated Successfully:', updateRepoResponseBody.full_name);
    });

    test('Delete Repository', async ({ request }) => {
        const deleteRepoResponse = await request.delete(`${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Accept': 'application/vnd.github+json'
            }
        });
        expect(deleteRepoResponse.status()).toBe(204);
        console.log('Repository Deleted Successfully:', repoName);
    });

    test('Verify Repository Deletion', async ({ request }) => {
        const verifyDeleteResponse = await request.get(`${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Accept': 'application/vnd.github+json'
            }
        });
        expect(verifyDeleteResponse.status()).toBe(404);
        console.log('Repository Verification - Not Found:', repoName);
    });
});