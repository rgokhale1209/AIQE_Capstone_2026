# AIQE Capstone 2026

This project is a beginner-friendly Playwright and TypeScript automation
framework for GitHub UI and API testing.

## Project goal

The project demonstrates:

- GitHub UI automation
- GitHub API automation
- Combined API-to-UI-to-API testing
- Page Object Model and `BasePage`
- API service layer
- Environment and test-data configuration
- Screenshots and HTML reports
- Test tags and reusable npm scripts
- GitHub Actions CI
- Responsible AI-assisted engineering

## Project structure

```text
src/
  api/          GitHub API services
  config/       Environment and test configuration
  data/         JSON test data
  pages/        Page objects and BasePage
  utils/        Screenshot, data, and API response helpers
tests/
  api/          API tests
  ui/           UI tests
  e2e/          Combined API and UI tests
docs/           Project documentation
.github/workflows/
                GitHub Actions workflow
```

## Setup

1. Install Node.js.
2. Run `npm install`.
3. Install Chromium with `npx playwright install chromium`.
4. Create `.env` in the project root.

The `.env` file should contain:

```env
GITHUB_UI_URL=https://github.com
GITHUB_API_URL=https://api.github.com
GITHUB_TOKEN=
```

Do not commit `.env`. It is ignored by Git.

For authenticated API and E2E tests, add a personal GitHub token to
`GITHUB_TOKEN`. The tests will skip safely when the token is blank.

## Useful commands

```powershell
npm run type:check
npm run config:check
npm run test:ui
npm run test:api
npm run test:e2e
npm run test:smoke
npm run test:all
npm run report
```

## Test tags

- `@ui` — GitHub UI tests
- `@api` — GitHub API tests
- `@e2e` — combined API and UI tests
- `@smoke` — quick, important tests

## Reports and screenshots

- HTML report: `playwright-report/index.html`
- Test results and screenshots: `test-results/`
- API response evidence: attached to API test results

Screenshots are primarily used for UI tests. API tests remain
response-focused and do not create screenshots.

## CI

The GitHub Actions workflow:

- Runs on pushes to `main`, pull requests, and manual dispatch
- Installs dependencies and Chromium
- Runs `npm run test:all`
- Uploads the HTML report and test results
- Uses the optional `GH_PAT` repository secret as `GITHUB_TOKEN`

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Requirement review and test cases](docs/REQUIREMENT_AND_TEST_CASES.md)
- [Responsible AI checklist](docs/RESPONSIBLE_AI_CHECKLIST.md)
- [Presentation and viva guide](docs/PRESENTATION_AND_VIVA.md)
- [Stabilization and viva readiness](docs/STABILIZATION_AND_VIVA.md)
- [AI usage evidence](docs/AI_USAGE.md)
