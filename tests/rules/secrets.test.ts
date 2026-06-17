import { describe, expect, it } from 'vitest';
import { scanTextForSecrets } from '../../src/rules/secrets.js';

describe('secret scanning', () => {
  it('flags private key blocks', () => {
    const findings = scanTextForSecrets({
      path: 'keys/test.pem',
      text: `${'-----BEGIN'} PRIVATE KEY-----\nfake-test-key\n-----END PRIVATE KEY-----\n`,
    });

    expect(findings).toEqual([
      { path: 'keys/test.pem', line: 1, kind: 'private_key', matchedPattern: 'private key block' },
    ]);
  });

  it('flags common API token formats', () => {
    const findings = scanTextForSecrets({
      path: 'src/config.ts',
      text: [
        `const github = "${'ghp_'}${'a'.repeat(36)}";`,
        `const openai = "${'sk-proj-'}${'a'.repeat(48)}";`,
        `const aws = "${'AKIA'}${'A'.repeat(16)}";`,
      ].join('\n'),
    });

    expect(findings.map((finding) => finding.kind)).toEqual(['github_token', 'openai_token', 'aws_access_key_id']);
  });

  it('classifies Anthropic tokens distinctly from OpenAI tokens', () => {
    const findings = scanTextForSecrets({
      path: 'src/config.ts',
      text: `const anthropic = "${'sk-ant-api03-'}${'a'.repeat(40)}";`,
    });

    expect(findings.map((finding) => finding.kind)).toEqual(['anthropic_token']);
  });

  it('flags additional provider token formats', () => {
    const findings = scanTextForSecrets({
      path: 'src/config.ts',
      text: [
        `const gitlab = "${'glpat-'}${'a'.repeat(20)}";`,
        `const slack = "${'xoxb-'}${'1'.repeat(24)}";`,
        `const google = "${'AIza'}${'a'.repeat(35)}";`,
        `const stripe = "${'sk_live_'}${'a'.repeat(24)}";`,
      ].join('\n'),
    });

    expect(findings.map((finding) => finding.kind)).toEqual([
      'gitlab_token',
      'slack_token',
      'google_api_key',
      'stripe_secret_key',
    ]);
  });

  it('flags high-entropy env assignments in env files', () => {
    const findings = scanTextForSecrets({
      path: '.env',
      text: 'SESSION_SECRET=Ab3dEf4gHi5jKl6mNo7pQr8sTu9vWx0y\nSAFE_MODE=true\n',
    });

    expect(findings).toEqual([
      { path: '.env', line: 1, kind: 'high_entropy_env_value', matchedPattern: 'high entropy env assignment' },
    ]);
  });

  it('does not flag normal code and placeholder env values', () => {
    const findings = scanTextForSecrets({
      path: '.env.example',
      text: 'API_KEY=replace-me\nconst label = "hello world";\n',
    });

    expect(findings).toEqual([]);
  });
});
