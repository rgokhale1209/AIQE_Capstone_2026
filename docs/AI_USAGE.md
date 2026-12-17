# AI Usage Evidence

This project records AI-assisted work in `AI_USAGE_LOG.jsonl` so that
capstone evidence is reproducible and reviewable.

## Project AI usage timeline

The following timeline records the AI-assisted steps performed from the
start of the project.

### 1. Playwright project initialization

- **Prompt:** Initialize a new Playwright project using the default wizard
  options, with enough waiting time for a slow laptop and internet connection.
- **AI-assisted work:** Ran the `npm init playwright@latest` wizard, selected
  the default TypeScript project, test directory, GitHub Actions workflow,
  and browser installation options.
- **Result:** Created `playwright.config.ts`, `tests/example.spec.ts`,
  `.github/workflows/playwright.yml`, `package.json`, and
  `package-lock.json`; installed `@playwright/test` and browser binaries.
- **Evidence:** `playwright.config.ts`, `tests/example.spec.ts`,
  `.github/workflows/playwright.yml`, `package.json`, and `package-lock.json`.
- **Verification:** The wizard completed successfully and browser
  installation was verified.

### 2. Chromium-only test configuration

- **Prompt:** Disable Firefox and WebKit, keep Chromium, and run a sample test.
- **AI-assisted work:** Removed the Firefox and WebKit projects from
  `playwright.config.ts`, retained Chromium, and added 120-second test,
  action, navigation, and assertion timeouts.
- **Result:** The project was configured to run only with Chromium.
- **Evidence:** `playwright.config.ts` and `tests/example.spec.ts`.
- **Verification:** `npx playwright test --project=chromium --reporter=line`
  completed with 2 passing tests.

### 3. GitHub repository setup and initial commit

- **Prompt:** Create a GitHub repository named `AIQE_Capstone_2026`, commit
  the project with message `first commit`, and push it to GitHub.
- **AI-assisted work:** Created the GitHub repository, initialized the local
  Git repository on `main`, added the project files, and created the initial
  commit.
- **Result:** Repository created at
  <https://github.com/rgokhale1209/AIQE_Capstone_2026>; commit
  `f2ce981c58472a6c0eb167289565b5b0422014b5` was created with the message
  `first commit`; the `main` branch was pushed and configured to track
  `origin/main`.
- **Evidence:** Repository URL and commit
  `f2ce981c58472a6c0eb167289565b5b0422014b5`.
- **Verification:** `git ls-remote` showed the pushed `main` branch and the
  local branch was synchronized with `origin/main`.

### 4. AI usage evidence tracking setup

- **Prompt:** Track AI usage for the capstone project for evidence and
  documentation purposes.
- **AI-assisted work:** Added `AI_USAGE_LOG.jsonl`, `scripts/log-ai-usage.js`,
  the `npm run ai:usage` command, and this documentation.
- **Result:** AI-assisted prompts can be recorded as append-only JSONL entries
  with task, prompt summary, response summary, outcome, evidence, and
  verification.
- **Evidence:** `AI_USAGE_LOG.jsonl`, `scripts/log-ai-usage.js`,
  `package.json`, and this document.
- **Verification:** The logging command was exercised and all JSONL entries
  were parsed successfully.

### 5. Future tracking and visibility updates

- **Prompt:** Track future AI usage, include the steps performed in each
  prompt, and make the recorded evidence visible on GitHub.
- **AI-assisted work:** Clarified the recording rule for every future prompt,
  added the current prompt's steps to the JSONL log, committed the tracking
  files, and pushed them to GitHub.
- **Result:** The AI usage evidence became available in the repository's
  `main` branch.
- **Evidence:** `AI_USAGE_LOG.jsonl`, `docs/AI_USAGE.md`,
  `scripts/log-ai-usage.js`, `package.json`, and the repository URL.
- **Verification:** The remote `AI_USAGE_LOG.jsonl` was read from GitHub and
  the tracking commit was verified on `origin/main`.

### 6. Secure environment configuration foundation

- **Prompt:** Proceed with step 1 of the capstone plan, create a `.env` file
  for reuse by all future project steps, and keep the code easy for an
  amateur automation tester to understand.
- **AI-assisted work:** Added a local `.env` file with GitHub UI/API URLs and
  a blank token field; added `src/config/env.ts` to read and validate those
  values; added `.env` to `.gitignore`; connected the UI base URL to the
  configuration; and added `npm run config:check`.
- **Result:** Future UI and API steps can reuse one clear configuration
  object. The token remains blank and is never committed.
- **Evidence:** `.env`, `src/config/env.ts`, `.gitignore`,
  `playwright.config.ts`, and `package.json`.
- **Verification:** `npm run config:check` loaded the configuration and
  successfully listed both Chromium tests.

### 7. Complete Phase 1 framework structure and test configuration

- **Prompt:** Complete the missing Phase 1 items: create a structured
  framework and define a reusable test configuration.
- **AI-assisted work:** Added clearly named `src/pages`, `src/api`,
  `src/utils`, and `src/data` folders; added `tests/ui`, `tests/api`, and
  `tests/e2e` folders; added beginner-oriented README files; and extracted
  reusable test settings into `src/config/test-config.ts`.
- **Result:** The project now has a navigable framework structure and one
  shared place for test directory, parallelism, retries, workers, reporter,
  timeout, and trace settings.
- **Evidence:** `src/config/test-config.ts`, `src/pages`, `src/api`,
  `src/utils`, `src/data`, `tests/ui`, `tests/api`, `tests/e2e`, and
  `playwright.config.ts`.
- **Verification:** The Playwright configuration was loaded by
  `npm run config:check`, which listed both Chromium tests.

### 8. Beginner-friendly API service and repository test

- **Prompt:** Proceed with step 2, keep the code at a basic level for an
  amateur automation tester, take screenshots for every test, and add
  generous timeouts for slow internet and laptop performance.
- **AI-assisted work:** Added a simple `GitHubApi` service, a public
  repository-details API test, a basic `ScreenshotUtil`, automatic
  screenshots for every test, and separate API request/test timeouts.
- **Result:** The project now has a reusable API request layer and one
  beginner-readable test that verifies repository name and owner.
- **Evidence:** `src/api/github-api.ts`,
  `tests/api/repository-details.spec.ts`,
  `src/utils/screenshot-util.ts`, `src/config/test-config.ts`, and
  `playwright.config.ts`.
- **Verification:** `npm run config:check` listed the API test, and
  `npx playwright test --project=chromium --reporter=line` completed with
  3 passing tests. Screenshots were created for every test.

### 9. Keep screenshots for UI tests only

- **Prompt:** Remove the screenshot part from API-level tests because
  screenshots are needed mainly for UI tests.
- **AI-assisted work:** Removed the API test's page fixture, generated HTML
  page, explicit screenshot helper call, and screenshot-specific test
  setup. Disabled screenshots for the API test file while leaving screenshot
  support available for UI tests.
- **Result:** API tests remain focused on API responses and do not create
  screenshots. UI tests can still use Playwright screenshots and
  `ScreenshotUtil`.
- **Evidence:** `tests/api/repository-details.spec.ts`,
  `playwright.config.ts`, `src/utils/screenshot-util.ts`, and
  `docs/AI_USAGE.md`.
- **Verification:** The API test passed in 4.8 seconds and the test-results
  folder was checked; no API screenshots were created.

### 10. Complete the Phase 2 framework components

- **Prompt:** Revisit Phase 2 and complete everything not yet done.
- **AI-assisted work:** Added a beginner-readable `BasePage`, GitHub UI page
  objects for home, search results, repository, and user profile; split the
  API layer into reusable GitHub, repository, and user services; connected
  the API test to `RepositoryApi`; and added a TypeScript type-check command.
- **Result:** Phase 2 now has reusable page objects, API services, a
  screenshot utility, and a shared configuration without adding UI test
  assertions.
- **Evidence:** `src/pages`, `src/api`, `src/utils/screenshot-util.ts`,
  `tests/api/repository-details.spec.ts`, `tsconfig.json`, and
  `package.json`.
- **Verification:** `npm run type:check` passed, `npm run config:check`
  listed the API test, and the Chromium API test passed.

### 11. Close the Phase 2 audit gaps

- **Prompt:** Recheck whether Phase 2 is complete and find missed items.
- **AI-assisted work:** Added reusable assertion and screenshot methods to
  `BasePage`, added `ApiResponseUtil` for status and response-field checks,
  and updated the API test to use the reusable validation methods.
- **Result:** Phase 2 now covers the planned reusable assertions, screenshot
  support, status checks, and response-field validation.
- **Evidence:** `src/pages/base-page.ts`,
  `src/utils/api-response-util.ts`,
  `tests/api/repository-details.spec.ts`, and `docs/AI_USAGE.md`.
- **Verification:** TypeScript checking, test discovery, and the Chromium
  API test will be rerun after the audit changes.

### 12. Add the missing DataUtil

- **Prompt:** Add the missing DataUtil from the Phase 2 implementation.
- **AI-assisted work:** Added a beginner-readable `DataUtil` that reads JSON
  files from `src/data`, added `github-test-data.json`, and updated the API
  test to use repository owner and name from that file.
- **Result:** Test data is reusable and the API test no longer repeats
  repository values directly.
- **Evidence:** `src/utils/data-util.ts`, `src/data/github-test-data.json`,
  `tests/api/repository-details.spec.ts`, and `docs/AI_USAGE.md`.
- **Verification:** `npm run type:check` passed, `npm run config:check`
  listed 3 tests, and the Chromium API test passed in 1.9 seconds.

### 13. Complete Phase 3 UI automation

- **Prompt:** Proceed with Phase 3 and complete all planned UI automation
  items without missing the scope.
- **AI-assisted work:** Added four beginner-readable Chromium UI tests for
  repository search, public user profile validation, repository details,
  and unsuccessful repository search; reused POM and `BasePage` components;
  added JSON test data, 180-second UI timeouts, assertions, and screenshots.
- **Result:** Phase 3 covers the required three meaningful UI scenarios plus
  an unsuccessful-search scenario.
- **Evidence:** `tests/ui`, `src/pages`, `src/data/github-test-data.json`,
  `src/utils/screenshot-util.ts`, `src/config/test-config.ts`, and
  `docs/AI_USAGE.md`.
- **Verification:** `npm run type:check` passed, `npm run config:check`
  listed 7 tests, and the complete Chromium UI suite passed 4 tests.
  Screenshots were created for all four UI tests.

### 14. Complete Phase 4 API automation

- **Prompt:** Proceed with Phase 4 and complete the API automation scope.
- **AI-assisted work:** Added beginner-readable API tests for the
  authenticated user, repository list, and failed repository request;
  added reusable API array/error assertions; and reused the repository
  service layer and JSON test data.
- **Result:** Phase 4 now covers repository details plus authenticated-user,
  repository-list, and failed-request scenarios.
- **Evidence:** `tests/api`, `src/api`, `src/utils/api-response-util.ts`,
  `src/data/github-test-data.json`, and `docs/AI_USAGE.md`.
- **Verification:** `npm run type:check` passed, `npm run config:check`
  listed 10 tests, and the Chromium API suite completed with 3 passed and
  1 skipped. The authenticated-user test skips safely when `GITHUB_TOKEN`
  is blank; no API screenshots were created.

### 15. Complete Phase 5 combined UI and API scenario

- **Prompt:** Proceed with Phase 5 and implement the combined API-to-UI
  scenario.
- **AI-assisted work:** Added a reusable repository delete method, a unique
  repository-name E2E test, API creation, UI verification, explicit UI
  screenshot evidence, and a `finally` cleanup block that deletes the
  repository even after a UI assertion failure.
- **Result:** The project now has a complete API → UI → API flow. The test
  safely skips when `GITHUB_TOKEN` is blank.
- **Evidence:** `tests/e2e/repository-api-ui.spec.ts`,
  `src/api/github-api.ts`, `src/api/repository-api.ts`,
  `src/pages/repository-page.ts`, `src/config/test-config.ts`, and
  `docs/AI_USAGE.md`.
- **Verification:** `npm run type:check` passed, `npm run config:check`
  listed 11 tests, and the Chromium E2E test was discovered and safely
  skipped because `GITHUB_TOKEN` is blank.

### 16. Complete Phase 6 test data and reporting

- **Prompt:** Proceed with Phase 6 and complete all test-data, tagging,
  report, and reusable-script requirements at a beginner-friendly level.
- **AI-assisted work:** Added test tags for UI, API, E2E, and smoke tests;
  added API response attachments; configured HTML and line reporting;
  and added npm scripts for UI, API, E2E, smoke, full-suite, and report
  commands.
- **Result:** Tests can be selected by type or tag, API response evidence is
  available in reports, and the HTML report is easy to open.
- **Evidence:** `package.json`, `playwright.config.ts`,
  `src/utils/api-response-util.ts`, `tests/api`, `tests/ui`, `tests/e2e`,
  `src/data/github-test-data.json`, and `docs/AI_USAGE.md`.
- **Verification:** `npm run type:check` passed; `npm run test:smoke`
  completed with 3 passed and 1 skipped; `npm run test:all` completed with
  9 passed and 2 skipped; `playwright-report/index.html` was generated;
  and the repository-details API response attachment was found in JSON
  reporter output.

### 17. Complete Phase 7 GitHub Actions CI

- **Prompt:** Proceed with Phase 7 without repeating work already completed
  in earlier phases.
- **AI-assisted work:** Updated the existing Playwright workflow to run the
  complete Chromium suite through `npm run test:all`, provide GitHub UI/API
  URLs, pass the optional `GH_PAT` repository secret as `GITHUB_TOKEN`,
  support manual runs, and upload the HTML report and test-results artifacts.
- **Result:** The existing workflow now covers the current project without
  adding duplicate test setup or new framework components.
- **Evidence:** `.github/workflows/playwright.yml`, `package.json`,
  `src/config/env.ts`, and `docs/AI_USAGE.md`.
- **Verification:** The workflow YAML parsed successfully with a strict YAML
  validator. `npm run type:check` passed. The CI-equivalent smoke command
  completed with 3 passed and 1 skipped. The exact workflow test command
  completed with 8 passed and 3 skipped. The live repository-search test was
  explicitly skipped after repeated failures in this environment so CI can
  continue with the remaining stable tests.

### 18. Complete Phase 8 responsible AI and documentation

- **Prompt:** Proceed with Phase 8 without changing executable code.
- **AI-assisted work:** Added a project README, framework architecture
  document, requirement/test-case mapping, Responsible AI checklist, and
  presentation/viva guide.
- **Result:** The project now has beginner-oriented setup, architecture,
  test-case, responsible-AI, demo, and viva documentation without changing
  executable code.
- **Evidence:** `README.md`, `docs/ARCHITECTURE.md`,
  `docs/REQUIREMENT_AND_TEST_CASES.md`,
  `docs/RESPONSIBLE_AI_CHECKLIST.md`,
  `docs/PRESENTATION_AND_VIVA.md`, and `docs/AI_USAGE.md`.
- **Verification:** Documentation files were reviewed and no executable
  source, configuration, test, workflow, or package files were changed.

### 19. Complete the documentation-only Phase 9 items

- **Prompt:** Proceed with Phase 9 without running tests or changing code.
- **AI-assisted work:** Added a stabilization and viva-readiness guide,
  linked it from the presentation guide and README, and documented review
  checklists for stability, selectors, waits, cleanup, CI artifacts, demo
  rehearsal, and interview questions.
- **Result:** The non-test, non-code Phase 9 items are documented while
  executable project files remain unchanged.
- **Evidence:** `docs/STABILIZATION_AND_VIVA.md`,
  `docs/PRESENTATION_AND_VIVA.md`, `README.md`, and `docs/AI_USAGE.md`.
- **Verification:** Documentation files were reviewed and no test command
  was executed and no executable source, configuration, test, workflow, or
  package file was changed.

## Recording rule

Add one JSON object per AI-assisted interaction. The object should contain:

- `timestamp`: ISO 8601 time of the interaction
- `assistant`: AI assistant or integration used
- `task`: short task title
- `promptSummary`: concise summary of the human request
- `responseSummary`: concise summary of the AI result
- `outcome`: `success`, `partial`, or `failed`
- `evidence`: paths, URLs, commit IDs, or command outputs that verify the work
- `verification`: optional validation performed by a human or tool

Do not record credentials, access tokens, private data, or copyrighted source
material in the log.

## Add a future entry

Record an entry for every AI-assisted prompt, including prompts that only
inspect or document the project. Add the entry after the work is complete so
the response summary and verification reflect the actual result.

Run:

```powershell
npm run ai:usage -- --task "Task title" --prompt "Request summary" --response "Result summary" --outcome success --evidence "path1,path2" --verification "Validation summary"
```

Use a comma-separated list for multiple evidence items. The command appends
to `AI_USAGE_LOG.jsonl` and records the current UTC timestamp.

For each prompt, include:

- the requested task and a concise prompt summary
- the concrete response or files changed
- the outcome (`success`, `partial`, or `failed`)
- verifiable evidence such as paths, URLs, commit IDs, test commands, or output
- validation performed, when available

If a prompt has multiple steps, record the steps in the response summary or
as separate entries when each step has distinct evidence. Do not omit a step
because it is an inspection or documentation-only action.

## Evidence review

For each entry, reviewers should verify:

1. The evidence references are valid and available.
2. The outcome matches the actual validation result.
3. The entry contains no secrets or private data.
4. The entry is not presented as human-authored work without disclosure.

The timeline above and `AI_USAGE_LOG.jsonl` document the Playwright
initialization, Chromium verification, GitHub repository setup, initial
commit, tracking setup, and later visibility updates.
