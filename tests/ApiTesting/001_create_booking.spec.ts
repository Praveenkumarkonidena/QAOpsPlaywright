import { test, expect, request } from '@playwright/test';

const BASE_URL = "https://restful-booker.herokuapp.com";

test('Create booking with static data', async ({ request }) => {
    //static payload
    const requestPayload = {
        firstname: "Jim",
        lastname: "Brown",
        totalprice: 1000,
        depositpaid: true,
        bookingdates: {
            checkin: "2026-08-01",
            checkout: "2026-08-05",
        },
        additionalneeds: "Breakfast"
    };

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