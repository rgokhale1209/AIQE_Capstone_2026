# Requirement Review and Test Cases

## Requirement review

The project must demonstrate:

- GitHub UI automation
- GitHub API automation
- Combined UI and API automation
- Page Object Model and `BasePage`
- API service layer
- Environment and JSON test-data configuration
- Utility classes
- AI-assisted engineering with human review
- Responsible AI practices
- GitHub Actions CI
- Clear documentation and evidence

## Test case mapping

| ID | Type | Scenario | Expected result |
|---|---|---|---|
| UI-01 | UI | Search for a public repository | Repository appears in search results |
| UI-02 | UI | Validate a public user profile | Username is visible and correct |
| UI-03 | UI | Verify repository details | Repository name and owner are correct |
| UI-04 | UI | Search for a nonexistent repository | No-result message appears |
| API-01 | API | Retrieve repository details | Status 200 and expected repository fields |
| API-02 | API | Retrieve authenticated user | Status 200 and expected login |
| API-03 | API | Retrieve repository list | Status 200 and expected repository is present |
| API-04 | API | Request a nonexistent repository | Status 404 and error response fields |
| E2E-01 | E2E | Create repository via API | Repository is created with status 201 |
| E2E-02 | E2E | Verify repository in UI | Repository name and owner are visible |
| E2E-03 | E2E | Delete repository via API | Repository is deleted with status 204 |

## Acceptance criteria

- Tests use clear names and meaningful assertions.
- UI tests use page objects and screenshots.
- API tests use the service layer and response evidence.
- E2E tests clean up created repositories.
- Secrets remain outside source control.
- Test settings and timeouts are reusable.
- CI runs the complete Chromium suite.
- Reports and test results are published as artifacts.

## Test status

The repository-search UI test is explicitly skipped because repeated live
GitHub searches were unstable in the current environment. The remaining
stable tests are executed by CI.
