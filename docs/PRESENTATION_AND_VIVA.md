# Presentation and Viva Guide

## Recommended demo flow

1. Explain the capstone objective.
2. Show the project folder structure.
3. Explain `.env`, `env.ts`, and `test-config.ts`.
4. Show `BasePage` and one page object.
5. Show the API service layer.
6. Run one API test.
7. Run one UI test.
8. Show the HTML report and screenshots.
9. Explain the API → UI → API E2E flow.
10. Show the GitHub Actions workflow.
11. Explain responsible AI and human review.

## Key talking points

### Framework design

- Configuration is reusable.
- Page objects isolate UI locators and actions.
- `BasePage` contains common actions.
- API services isolate GitHub endpoints.
- JSON test data avoids repeated values.
- Utilities keep test code simple.

### Reliability

- Tests use generous timeouts for slow internet and laptops.
- Assertions wait for live UI behavior.
- E2E cleanup runs in a `finally` block.
- Token-dependent tests skip safely without a token.

### Responsible AI

- AI output is reviewed and validated.
- Tokens never appear in AI prompts or source control.
- Human judgment is used before generated output is accepted.
- AI usage is documented with evidence.

## Sample viva questions

1. Why use a Page Object Model?
2. What is the purpose of `BasePage`?
3. How does the API service layer improve reuse?
4. Why keep configuration in `.env`?
5. Why does `.env` remain uncommitted?
6. How does the E2E test clean up created repositories?
7. What happens when `GITHUB_TOKEN` is missing?
8. Why are API tests screenshot-free?
9. How does GitHub Actions run the project?
10. How is AI-generated output verified?

## Validation evidence

Use:

- `npm run type:check`
- `npm run test:ui`
- `npm run test:api`
- `npm run test:e2e`
- `npm run test:all`
- `playwright-report/index.html`
- `test-results/`
- `AI_USAGE_LOG.jsonl`

## Phase 9 stabilization review

Use [STABILIZATION_AND_VIVA.md](STABILIZATION_AND_VIVA.md) for the
documentation-only Phase 9 checklist. It contains:

- Stability and flaky-test review steps
- Selector and wait review points
- Cleanup and error-handling checks
- CI artifact review steps
- 5-minute and 10-minute demo rehearsal plans
- Interview-ready architecture, reliability, security, and Responsible AI
  questions
