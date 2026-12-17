import 'dotenv/config';

function readRequired(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(
      `Missing ${name}. Add it to the .env file in the project root.`,
    );
  }

  return value;
}

function readRequiredUrl(name: string): string {
  const value = readRequired(name);

  try {
    new URL(value);
  } catch {
    throw new Error(`${name} must be a valid URL. Current value: ${value}`);
  }

  return value;
}

function readOptional(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}

export const env = {
  githubUiUrl: readRequiredUrl('GITHUB_UI_URL'),
  githubApiUrl: readRequiredUrl('GITHUB_API_URL'),
  githubToken: readOptional('GITHUB_TOKEN'),
};

export function requireGithubToken(): string {
  if (!env.githubToken) {
    throw new Error(
      'GITHUB_TOKEN is required for this test. Add it to the .env file.',
    );
  }

  return env.githubToken;
}
