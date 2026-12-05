class APiUtils {

    constructor(apiContext, loginPalyload) {
        this.apiContext = apiContext;
        this.loginPalyload = loginPalyload;
    }

    // Login Api
    async getToken() {
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            { data: this.loginPalyload }
        );

        // expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
        return token;
    }

    // Create order Api
    async createOrder(createOrderPalyload) {
        let response = {};
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: createOrderPalyload,
                headers: { 'Authorization': response.token, 'Content-Type': 'application/json' }
            }
        );
        // expect(orderResponse.ok()).toBeTruthy();
        const orderResponseJson = await orderResponse.json();
        // expect(orderResponseJson.message).toBe("Order Placed Successfully");
        const orderId = orderResponseJson.orders[0];
        console.log(orderId);
        response.orderId = orderId;
        return response;
    }
}

module.exports = { APiUtils };