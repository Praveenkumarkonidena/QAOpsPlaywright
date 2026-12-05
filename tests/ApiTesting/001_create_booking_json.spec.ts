import { test, expect, request } from '@playwright/test';
import jsonData from '../../utils/test_data/post_request_body.json';
// const requestPayload = JSON.parse(JSON.stringify(require('../../utils/test_data/post_request_body.json')));

const BASE_URL = "https://restful-booker.herokuapp.com";
// Import the JSON payload from the external file
const requestPayload = JSON.parse(JSON.stringify(jsonData));

test('Create booking with JSON data', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/booking`, {data: requestPayload});
    const responseBody = await response.json();

    // Print the response
    console.log(responseBody);

    // Validate the response status code
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");
    // Validate the response body
    expect(responseBody).toHaveProperty("bookingid");
    expect(responseBody).toHaveProperty("booking");
    expect(responseBody.booking).toMatchObject(requestPayload);
    expect(responseBody.booking.bookingdates).toMatchObject(requestPayload.bookingdates);
    expect(responseBody.bookingid).toEqual(expect.any(Number));
    

});