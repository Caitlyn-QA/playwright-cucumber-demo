Feature: Category Filtering

Scenario: Filter by category

    Given I am on the Product Overview page
    When I select the "Drill" category
    Then unrelated products are not displayed