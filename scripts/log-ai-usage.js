const { appendFileSync } = require('node:fs');
const { resolve } = require('node:path');

function readOption(name) {
  const index = process.argv.indexOf(`--${name}`);
  if (index === -1 || !process.argv[index + 1]) {
    return undefined;
  }
  return process.argv[index + 1];
}

const task = readOption('task');
const prompt = readOption('prompt');
const response = readOption('response');
const outcome = readOption('outcome');
const evidence = readOption('evidence');
const verification = readOption('verification');

const required = { task, prompt, response, outcome, evidence };
const missing = Object.entries(required)
  .filter(([, value]) => !value)
  .map(([name]) => `--${name}`);

if (missing.length > 0) {
  console.error(`Missing required option(s): ${missing.join(', ')}`);
  process.exit(1);
}

if (!['success', 'partial', 'failed'].includes(outcome)) {
  console.error('--outcome must be success, partial, or failed');
  process.exit(1);
}

const entry = {
  timestamp: new Date().toISOString(),
  assistant: 'Copilot SDK in VS Code',
  task,
  promptSummary: prompt,
  responseSummary: response,
  outcome,
  evidence: evidence.split(',').map((item) => item.trim()).filter(Boolean),
};

if (verification) {
  entry.verification = verification;
}

const logPath = resolve(__dirname, '..', 'AI_USAGE_LOG.jsonl');
appendFileSync(logPath, `${JSON.stringify(entry)}\n`, 'utf8');
console.log(`Recorded AI usage in ${logPath}`);
