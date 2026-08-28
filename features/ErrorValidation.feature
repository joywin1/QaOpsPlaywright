Feature: Ecommerce validation
  @Validation
  Scenario: Error validation for wrong credentials
    Given A login to Ecommerce2 Application with "baba12345@gmail.com" and 'Babajden3234"£$$%^^&&&*/NNHO11'
    Then Varify Error message is displayed