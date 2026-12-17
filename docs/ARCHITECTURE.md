# Framework Architecture

## Purpose

The framework keeps test code simple by separating configuration, page
actions, API requests, test data, utilities, and test scenarios.

## Main layers

### Configuration

- `src/config/env.ts` reads and validates `.env` values.
- `src/config/test-config.ts` stores shared test settings.
- `playwright.config.ts` applies the settings to Playwright.

### Page objects

- `src/pages/base-page.ts` contains common page actions.
- Page-specific classes contain locators and page actions.
- Test files keep assertions and test intent easy to read.

### API service layer

- `src/api/github-api.ts` provides reusable GET, POST, and DELETE requests.
- `src/api/repository-api.ts` handles repository operations.
- `src/api/user-api.ts` handles authenticated-user requests.

### Test data

- `src/data/github-test-data.json` stores non-secret test values.
- `src/utils/data-util.ts` reads JSON test data.
- Secrets stay in the ignored `.env` file.

### Utilities

- `src/utils/screenshot-util.ts` captures UI screenshots.
- `src/utils/api-response-util.ts` validates status, fields, arrays, and
  attaches API response evidence.
- `src/utils/data-util.ts` reads JSON test data.

### Test categories

- `tests/ui` contains GitHub UI tests.
- `tests/api` contains GitHub API tests.
- `tests/e2e` contains the combined API → UI → API flow.

## Test flow

1. Read configuration and test data.
2. Create a page object or API service.
3. Perform the action.
4. Assert meaningful results.
5. Capture UI screenshots or API response evidence.
6. Clean up created resources.

## Beginner navigation

Start with one test file, then follow its imports:

1. Test file
2. Page object or API service
3. `BasePage` or `GitHubApi`
4. Configuration and test data

This order makes it easy to understand where actions, assertions, and
configuration are defined.
