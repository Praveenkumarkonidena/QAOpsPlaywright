import {test, expect} from '@playwright/test';
import dotenv from 'dotenv'; // Import the dotenv package to load environment variables from a .env file
dotenv.config(); // Load environment variables from the .env file
import { Buffer } from 'buffer'; // Import the Buffer class for encoding credentials

test.describe('API Authentication Examples', () => {

    test('No Authentication', async ({request}) => {
        //Step 1: Send GET request
        const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
        //Step 2: Verify the response
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);

        // step 3: Parse the response body
        const responseBody = await response.json();
        console.log(responseBody);

        // step 4: Validate the response body
        expect(responseBody).toHaveProperty('userId');
        expect(responseBody).toHaveProperty('id');
        expect(responseBody).toHaveProperty('title');
        expect(responseBody).toHaveProperty('body');
    });

    test('Basic Authentication', async ({request}) => {
        const username = process.env.BASIC_AUTH_USERNAME;
        const password = process.env.BASIC_AUTH_PASSWORD;
        // Encode the username and password in Base64 format
        const encodedCredentials = Buffer.from(`${username}:${password}`).toString('base64');
        console.log("Encoded Credentials:", encodedCredentials);

        //Step 1: Send GET request with Basic Authentication
        const response = await request.get('https://postman-echo.com/basic-auth', {
            headers: {
                'Authorization': `Basic ${encodedCredentials}`
            }
        });
        //Step 2: Verify the response
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        // step 3: Parse the response body
        const responseBody = await response.json();
        console.log(responseBody);
        expect(responseBody).toHaveProperty('authenticated', true);
    });

    // Note: you'll need to sign up for a free API key at https://openweathermap.org/api and replace 'YOUR_API_KEY' with your actual API key in the .env file for this test to work.
    test('API Key Authentication(Open weather API)', async ({request}) => {
        const apiKey = process.env.OPEN_WEATHER_API_KEY; // Load the API key from the .env file
        console.log("API Key:", apiKey);

        //Step 1: Send GET request with API Key Authentication
        // const response = await request.get(`https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=${apiKey}`);
        const response = await request.get(`https://api.openweathermap.org/data/2.5/weather`, {
            params: {
                q: 'Delhi',
                appid: apiKey!
            }
        });
        //Step 2: Verify the response
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        // step 3: Parse the response body
        const responseBody = await response.json();
        console.log(responseBody);
        // step 4: Validate the response body
        expect(responseBody.city).toBe('Delhi');
        expect(responseBody).toHaveProperty('weather');
    });

    test('Bearer Token Authentication(GitHub API- Get User Repositories)', async ({request}) => {
        const token = process.env.GITHUB_API_TOKEN;
        console.log("GitHub Token:", token);

        //Step 1: Send GET request with Bearer Token Authentication
        const response = await request.get('https://api.github.com/user/repos', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        //Step 2: Verify the response
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        // step 3: Parse the response body
        const responseBody = await response.json();
        console.log(responseBody);
    });
});