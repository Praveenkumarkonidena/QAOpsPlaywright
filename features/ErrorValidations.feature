Feature: Ecommerce validations

  @Validation
  Scenario: Placing the Order
    Given a login to Ecommerce2 application with "p6575844@gmail.com" and "Test@123"
    # Given a login to Ecommerce2 application with "rahulshetty" and "learning"
    Then Verify Error Message id displayed

  Scenario Outline: Placing the Order with Scenario Outline
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error Message id displayed

    Examples:
        | username            | password     |
        | p6575844@gmail.com  | Test@123     |
        | hello@123.com       | Iamhello@12  |