# Cypress E2E Testing Project

This project contains end-to-end (E2E) tests using [Cypress](https://www.cypress.io/) to ensure the quality and reliability of your web application.

## Features

- Automated browser testing
- Easy test writing with JavaScript
- Real-time reloading and debugging
- Screenshots and video recording

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

```bash
npm install
```

### Running Tests

To open the Cypress Test Runner:

```bash
npx cypress open
```

To run tests in headless mode:

```bash
npx cypress run
```

## Project Structure

```
cypress/
    ├── integration/   # Test specifications
    ├── fixtures/      # Test data
    ├── support/       # Custom commands and utilities
```

## Documentation

- [Cypress Docs](https://docs.cypress.io/)

## License

This project is licensed under the MIT License.