Feature: Ecommerce validation
    @Regression
    @foo
    Scenario Outline: Examples: Placing the Order
        Given A login to Ecommerce Application with "<username>" and '<password>'
        When Add "ZARA COAT 3" is to Cart
        Then verify "ZARA COAT 3" is displayed in Cart
        When Enter valid details "<username>" and Place the Order
        Then Verify order is present in orderHistory page

        Examples:
            | username              | password                        |
            | baba12345@gmail.com   | Babajden3234"£$$%^^&&&*/NNHO11  | 
            | baba1234@gmail.com    | Babajden3234"£$$%^^&&&*/NNHO    | 