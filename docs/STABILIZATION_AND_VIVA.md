# Stabilization and Viva Readiness

This document records the Phase 9 review plan without changing executable
code or running tests.

## Stabilization review checklist

### Test stability

- [ ] Repeat the full Chromium suite several times.
- [ ] Record any test that fails intermittently.
- [ ] Separate a real product issue from a slow-network or timing issue.
- [ ] Confirm that a skipped test has a clear, documented reason.
- [ ] Do not hide a real failure by adding a broad skip.

### Selectors and waits

- [ ] Prefer role-based and visible user-facing locators.
- [ ] Avoid selectors that depend on a temporary CSS class.
- [ ] Use Playwright assertions that wait for live UI behavior.
- [ ] Keep action and navigation timeouts in shared configuration.
- [ ] Verify that a selector still identifies the intended element.

### Cleanup and error handling

- [ ] Confirm created repositories are deleted in a `finally` block.
- [ ] Confirm cleanup still runs after an assertion failure.
- [ ] Confirm a missing token produces a clear skip message.
- [ ] Confirm an invalid URL produces a clear configuration error.
- [ ] Confirm API errors include status and response evidence.

### CI artifact review

- [ ] Open the GitHub Actions run summary.
- [ ] Confirm the complete Chromium suite command ran.
- [ ] Confirm the HTML report artifact was uploaded.
- [ ] Confirm the test-results artifact was uploaded.
- [ ] Review screenshots for UI failures.
- [ ] Review API response attachments for failed API scenarios.
- [ ] Confirm token-dependent tests skip safely when `GH_PAT` is absent.

## Demo rehearsal

### 5-minute demo

1. Explain the capstone objective.
2. Show the project structure.
3. Explain `.env`, `env.ts`, and `test-config.ts`.
4. Show `BasePage` and one page object.
5. Show `GitHubApi`, `RepositoryApi`, and `UserApi`.
6. Show one UI test and one API test.
7. Show the combined API → UI → API test.
8. Show the HTML report and screenshots.
9. Show the GitHub Actions workflow.
10. Explain Responsible AI and AI usage evidence.

### 10-minute demo

Add:

- A short explanation of test tags and npm scripts.
- A review of JSON test data and `DataUtil`.
- A review of API response attachments.
- A discussion of the repository-search skip and why it is documented.
- A short explanation of cleanup and token handling.

## Viva preparation

### Architecture questions

- Why is the framework split into configuration, pages, API, utilities, data,
  and tests?
- How does `BasePage` reduce duplicate page actions?
- Why does each page object own its locators?
- Why does `RepositoryApi` use `GitHubApi`?

### Reliability questions

- Why are timeouts centralized in `test-config.ts`?
- Why should UI assertions wait for visible behavior?
- Why is API test evidence attached to the test report?
- Why should E2E cleanup run in `finally`?

### Security questions

- Why is `.env` ignored by Git?
- Why should tokens not appear in AI prompts?
- Why should the CI token come from a repository secret?
- What happens when `GITHUB_TOKEN` is missing?

### Responsible AI questions

- How is AI-generated code reviewed?
- Which outputs are validated by tests?
- How is human judgment applied?
- Where is AI usage evidence recorded?

## Interview-ready summary

The project demonstrates a maintainable Playwright and TypeScript framework
for GitHub UI and API automation. It uses configuration, POM, `BasePage`,
API services, JSON test data, reusable utilities, test tags, reports,
screenshots, GitHub Actions CI, and documented Responsible AI practices.

The project also demonstrates honest engineering: a live repository-search
test that was unstable in the current environment is explicitly skipped,
while the remaining stable tests continue to provide evidence.
