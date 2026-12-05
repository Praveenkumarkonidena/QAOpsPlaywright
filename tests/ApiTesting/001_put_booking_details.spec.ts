// create booking --> booking id
// booking id --> get booking details (optional)

// token

// booking id + request payload(json) --> partial update booking details(patch)
// booking id + request payload(json) --> full update booking details (put)
// booking id --> delete booking details

import {test, expect} from '@playwright/test';
const createRequestPayload = JSON.parse(JSON.stringify(require('../../utils/test_data/post_request_body.json')));
const updateRequestPayload = JSON.parse(JSON.stringify(require('../../utils/test_data/put_request_body.json')));
const tokenRequestPayload = JSON.parse(JSON.stringify(require('../../utils/test_data/token_request_body.json')));
const patchRequestPayload = JSON.parse(JSON.stringify(require('../../utils/test_data/patch_request_body .json')));


const BASE_URL = "https://restful-booker.herokuapp.com";

test("Update Booking - Create, Get and Update Booking", async ({request}) => {
    // Step 1: Create a new booking using POST request
    const createResponse = await request.post(`${BASE_URL}/booking`, {
        data: createRequestPayload,
        headers: {
            'Content-Type': 'application/json'
        }
    });
    const createResponseBody = await createResponse.json();
    const bookingId = createResponseBody.bookingid;
    console.log("Booking ID:", bookingId);

    // Step 2: Get the booking details using GET request
    const getResponse = await request.get(`${BASE_URL}/booking/${bookingId}`);
    expect(getResponse.status()).toBe(200);
    expect(getResponse.ok()).toBeTruthy();
    const getResponseBody = await getResponse.json();
    console.log("Booking Details Before Update:", getResponseBody);

    // create token - this is required for put/patch/delete requests
    const authResponse = await request.post(`${BASE_URL}/auth`, {
        data: tokenRequestPayload
    });
    const authResponseBody = await authResponse.json();
    const token = authResponseBody.token;

    // Step 3: Partial update the booking details using PATCH request with the token in the header
    const updateResponse = await request.patch(`${BASE_URL}/booking/${bookingId}`, {
        data: patchRequestPayload,
        headers: {
            'Content-Type': 'application/json',
            'Cookie': `token=${token}`
        }
    });
    expect(updateResponse.status()).toBe(200);
    expect(updateResponse.ok()).toBeTruthy();
    expect(updateResponse.statusText()).toBe("OK");
    const updateResponseBody = await updateResponse.json();
    console.log("Booking Details After Update:", updateResponseBody);

    // Step 4: Get the updated booking details using GET request
    const getUpdatedResponse = await request.get(`${BASE_URL}/booking/${bookingId}`);
    expect(getUpdatedResponse.status()).toBe(200);
    expect(getUpdatedResponse.ok()).toBeTruthy();
    const getUpdatedResponseBody = await getUpdatedResponse.json();
    console.log("Booking Details After Update (GET):", getUpdatedResponseBody);

    // Validate the updated booking details
    expect(getUpdatedResponseBody).toMatchObject(patchRequestPayload);

    // Step 5: Full update the booking details using PUT request with the token in the header
    const fullUpdateResponse = await request.put(`${BASE_URL}/booking/${bookingId}`, {
        data: updateRequestPayload,
        headers: {
            'Content-Type': 'application/json',
            'Cookie': `token=${token}`
        }
    });
    expect(fullUpdateResponse.status()).toBe(200);
    expect(fullUpdateResponse.ok()).toBeTruthy();
    const fullUpdateResponseBody = await fullUpdateResponse.json();
    console.log("Booking Details After Full Update:", fullUpdateResponseBody);

    // Step 6: Get the fully updated booking details using GET request
    const getFullyUpdatedResponse = await request.get(`${BASE_URL}/booking/${bookingId}`);
    expect(getFullyUpdatedResponse.status()).toBe(200);
    expect(getFullyUpdatedResponse.ok()).toBeTruthy();
    const getFullyUpdatedResponseBody = await getFullyUpdatedResponse.json();
    console.log("Booking Details After Full Update (GET):", getFullyUpdatedResponseBody);

    // Validate the fully updated booking details
    expect(getFullyUpdatedResponseBody).toMatchObject(updateRequestPayload);

    // Step 7: Delete the booking using DELETE request with the token in the header
    const deleteResponse = await request.delete(`${BASE_URL}/booking/${bookingId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Cookie': `token=${token}`
        }
    });
    expect(deleteResponse.status()).toBe(201);
    expect(deleteResponse.ok()).toBeTruthy();
    console.log("Booking Deleted Successfully");

    // Step 8: Verify that the booking has been deleted by attempting to get the booking details again
    const getDeletedResponse = await request.get(`${BASE_URL}/booking/${bookingId}`);
    expect(getDeletedResponse.status()).toBe(404);
    expect(getDeletedResponse.ok()).toBeFalsy();
    console.log("Booking Details After Deletion:", await getDeletedResponse.text());


});