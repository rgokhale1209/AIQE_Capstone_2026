# Responsible AI Checklist

## Before using AI

- [ ] Do not include access tokens or passwords in AI prompts.
- [ ] Do not include private repository content or personal data.
- [ ] Clearly describe the task and expected result.
- [ ] Ask for beginner-readable output when the audience is a novice.

## During AI-assisted development

- [ ] Review every AI-generated file.
- [ ] Check that generated code follows the existing project structure.
- [ ] Verify selectors, endpoints, and configuration values.
- [ ] Confirm that secrets are not written into source files.
- [ ] Avoid accepting output that has not been validated.

## Before using generated output

- [ ] Run TypeScript type checking.
- [ ] Run the smallest relevant test.
- [ ] Run the complete Chromium suite when changes are broad.
- [ ] Check screenshots and reports for evidence.
- [ ] Confirm cleanup logic for created resources.
- [ ] Apply human judgment before using the result.

## Evidence and disclosure

- [ ] Record the AI-assisted task in `AI_USAGE_LOG.jsonl`.
- [ ] Record the prompt summary and response summary.
- [ ] Record the outcome and verification.
- [ ] Reference valid evidence paths, URLs, or commit IDs.
- [ ] Never present AI-generated work as human-authored without disclosure.

## Human-in-the-loop decision

AI supports requirement review, test design, code generation, debugging,
framework advice, and review. Human review remains required for:

- Security decisions
- Authentication and token handling
- Test scenario correctness
- Selector and API endpoint validation
- Cleanup behavior
- Final project use
