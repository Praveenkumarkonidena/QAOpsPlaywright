import {test, expect} from '@playwright/test';

const BASE_URL = "https://restful-booker.herokuapp.com";

test('Get booking details by ID - Path param', async ({request}) => {
    const bookingId = 1;

    const response = await request.get(`${BASE_URL}/booking/${bookingId}`);
    const responseBody = await response.json();

    // Print the response
    console.log(responseBody);

    // Validate the response status code
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");

    // Validate the response body
    expect(responseBody).toHaveProperty("firstname");
    expect(responseBody).toHaveProperty("lastname");
    expect(responseBody).toHaveProperty("totalprice");
    expect(responseBody).toHaveProperty("depositpaid");
    expect(responseBody).toHaveProperty("bookingdates");
    expect(responseBody.bookingdates).toHaveProperty("checkin");
    expect(responseBody.bookingdates).toHaveProperty("checkout");
});

test('Get booking details by Name - Query params', async ({request}) => {

    const firstname = "Jim";
    const lastname = "Brown";

    const response = await request.get(`${BASE_URL}/booking/`, {
        params: {
            firstname: firstname,
            lastname: lastname
        }
    });
    const responseBody = await response.json();

    // Print the response
    // console.log(responseBody);

    // Validate the response status code
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");

    // Validate the response body
    expect(responseBody).toBeInstanceOf(Array);
    expect(responseBody.length).toBeGreaterThan(0);

    // Verify booking id should be a number and should be greater than 0
    responseBody.forEach((booking: any) => {
        expect(booking).toHaveProperty("bookingid");
        expect(booking.bookingid).toEqual(expect.any(Number));
        expect(booking.bookingid).toBeGreaterThan(0);
    });
});