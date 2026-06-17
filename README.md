# Playwright + Cucumber Demo

## Overview

This project demonstrates how Behavior-Driven Development (BDD) scenarios written in Gherkin can be automated using Cucumber, Playwright, and TypeScript.

The project was created to understand how feature files, step definitions, hooks, and a Custom World object work together to drive browser automation.

## Technologies

- Playwright
- Cucumber
- TypeScript
- Node.js

## Project Structure

```
features/
├── search.feature
├── filter.feature
└── navigation.feature

step-definitions/
├── common.steps.ts
├── search.steps.ts
├── filter.steps.ts
└── navigation.steps.ts

helpers/
├── hooks.ts
└── world.ts
```

## What is Gherkin?

Gherkin is a human-readable language used to describe application behaviour in a structured format.

It uses three main keywords:

- Given –> the starting state
- When –> the action performed
- Then –> the expected outcome

### Example Feature

Scenario: Search existing product

    Given I am on the Product Overview page
    When I search for "saw"
    Then matching products are displayed

In this project, Cucumber reads the Gherkin scenarios and executes the corresponding Playwright automation code through step definitions.

## Implemented Scenarios

### Product Search

- Search for a product using the search input
- Verify only matching products are displayed

### Category Filtering

- Select a category filter
- Verify unrelated products are removed from the results

### Product Navigation

- Open a product from the overview page
- Verify navigation to the correct product detail page

## Key Concepts Demonstrated

### Gherkin Feature Files

Business-readable scenarios written using:

- Given
- When
- Then

### Step Definitions

Translate Gherkin steps into executable Playwright actions.

### Hooks

Shared setup and cleanup logic executed before and after scenarios.

### Custom World

Stores shared scenario data such as:

- page
- searchTerm
- selectedProductName
- selectedProductHref

This allows data to be passed between steps within the same scenario.

## Running the Tests

Install dependencies:
npm install

Run all scenarios:
npm run cucumber

## Learning Outcome

This project demonstrates an understanding of:

- Playwright browser automation
- Cucumber and Gherkin
- BDD concepts
- Hooks and Custom World
- Parameterized test scenarios
- Reusable step definitions
