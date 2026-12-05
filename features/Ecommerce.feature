Feature: Ecommerce validations

  @Regression
  Scenario: Placing the Order
    Given a login to Ecommerce application with "p6575844@gmail.com" and "Test@123"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is displayed in the Cart
    When Enter valid details and Place the Order
    Then Verify order is present in the OrderHistory
