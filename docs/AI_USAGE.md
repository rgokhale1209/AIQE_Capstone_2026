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
