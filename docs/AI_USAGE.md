# AI Usage Evidence

This project records AI-assisted work in `AI_USAGE_LOG.jsonl` so that
capstone evidence is reproducible and reviewable.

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

The existing entries document the Playwright initialization, Chromium
verification, GitHub repository creation, tracking setup, and the current
prompt's tracking work.
