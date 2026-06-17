Feature: Product Search

  Scenario: Search existing product

    Given I am on the Product Overview page
    When I search for "pliers"
    Then matching products are displayed