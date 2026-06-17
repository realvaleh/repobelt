# Changelog

All notable changes to RepoBelt will be documented in this file.

RepoBelt follows semantic versioning before `1.0.0` with the usual early-preview caveat: minor versions may still include breaking policy or CLI changes while the project is stabilizing.

## [Unreleased]

### Added

- Secret scanning for GitLab personal access tokens (`glpat-`), Slack tokens (`xoxb-`/`xoxp-`/...), Google API keys (`AIza...`), and Stripe live secret keys (`sk_live_`/`rk_live_`).

### Fixed

- Anthropic tokens (`sk-ant-...`) are no longer misclassified as `openai_token`; the more specific Anthropic pattern is now evaluated before the broader OpenAI one.

## [0.1.1] - 2026-05-15

### Added

- `release:manifest` for printing a read-only JSON release-candidate manifest with package version, git/tag state, latest CI, release notes, package dry-run, preflight status, and publish-approval reminder.
- `release:preflight` for one-command read-only release readiness checks that combine release notes extraction, npm package dry-run summary, and tag alignment diagnostics without release side effects.
- `release:notes` for generating GitHub-ready release notes from the current package version's `CHANGELOG.md` section without creating tags, editing releases, or publishing packages.
- `prepublishOnly` guard for npm publishing, requiring version-scoped maintainer approval plus clean working tree and `v<version>` tag alignment before `npm publish` can proceed.
- `release:check` for safe local release diagnostics that report package version, expected tag, tag target, HEAD alignment, and working-tree cleanliness without tagging or publishing.
- `init --help` for command-specific init usage, including discoverable `--dry-run`, strict budget, preset, and PR-comment options.
- `doctor --output <path>` for writing setup health reports to CI artifacts or bot handoff files.
- `doctor --format json` for machine-readable setup health reports in CI, bots, and editor integrations.
- `init --strict --max-files <n> --max-risky <n> --max-secrets <n>` for tuning generated strict policy limits and workflow budget flags during init without manual YAML editing.
- `check --since-default` for comparing against `origin/HEAD` with an `origin/main` fallback, useful for repositories whose default branch is not `main`.
- `doctor` for validating local RepoBelt setup and policy health, including git repository status, policy parsing, `.repobeltignore` loading, CODEOWNERS diagnostics, and suggested next commands.
- `init --strict` for generating stronger first-day CI defaults: policy limits plus workflow flags for `--since-default`, `--fail-on-warn`, `--codeowners-diagnostics-fail`, and explicit file/risky/secret budgets.
- `check --against <branch>` and `check --since-main` for common local branch comparisons without spelling out full git diff ranges.
- `check --diff <base...head>` for running RepoBelt against an explicit git diff range such as `origin/main...HEAD` without separate `--base` and `--head` flags.
- `check --codeowners-diagnostics-fail` for teams that want CODEOWNERS diagnostics to fail CI instead of remaining non-failing warnings.
- `init --pr-comment` for generating a GitHub Actions workflow with persistent PR comments enabled (`issues: write`, `GH_TOKEN`, and `--pr-comment auto`).
- `check --pr-comment <number|auto>` for posting or updating one persistent Markdown RepoBelt report comment on a GitHub PR via `gh api`, including GitHub Actions PR-number auto-detection.
- `check --explain-stdin` for piping newline-delimited path lists directly into batch path explanations without creating a temporary file.
- `check --explain-from <path>` for batch path explanations from newline-delimited file lists, with text output or JSON arrays.
- `check --explain <path> --format json` for machine-readable path classification explanations in bots and editor integrations.
- `check --explain <path>` for explaining one path's `.repobeltignore`, protected-path, allowlist, risky-path, and CODEOWNERS matches without running git diff discovery.
- `check --baseline <path>` for ignoring findings already present in a prior JSON report so teams can adopt RepoBelt incrementally while still failing on new findings.
- `.repobeltignore` support for filtering generated, vendored, build-output, snapshot, or fixture paths before policy checks, secret scanning, CODEOWNERS hints, reports, and count guardrails run, including ordered `!` negation patterns for re-including important files.
- `check --print-config` for debugging resolved policy/config, CODEOWNERS source, CLI overrides, and effective limits without scanning a diff.
- Policy `limits` for storing `max_files`, `max_risky`, and `max_secrets` guardrails in `.repobelt.yml`.
- `check --summary <path>` for writing a Markdown sidecar report while preserving the primary output format.
- `check --max-secrets <n>` for failing PRs that exceed a secret-finding budget.
- `check --format github` for emitting GitHub Actions annotations (`error`, `warning`, and `notice`) from RepoBelt findings.
- `check --max-risky <n>` for failing PRs that exceed a risky-file warning budget.
- `check --max-files <n>` for failing oversized PRs by changed-file count.
- `check --stdin-changed-files` for reading an explicit newline-delimited changed-file list from stdin.
- `check --changed-files <path>` for checking an explicit newline-delimited file list instead of discovering changes with git.
- `check --config <path>` for running checks with a non-default policy file.
- `check --fail-on-warn` for stricter CI that exits 1 when risky paths produce warnings.
- `init --list-presets` for discovering built-in policy presets and descriptions from the CLI.
- CODEOWNERS reviewer hints in check results, text output, Markdown reports, and JSON reports, with JSON/Markdown including every matched CODEOWNERS rule for each hinted path.
- CODEOWNERS diagnostics for owner-less rules, unsupported `[`/`]` or `!` patterns, and duplicate patterns that override earlier owner routing.
- `init --preset web` for web-app policies covering API routes, middleware, build config, package manifests, lockfiles, and a `build` required-check reminder.
- `init --preset node` for Node.js package and CLI policies covering package metadata, lockfiles, TypeScript config, CLI/bin entrypoints, automation scripts, and a `build` required-check reminder.
- `init --preset python` for Python package and service policies covering package metadata, dependency lockfiles, migrations, Alembic config, automation scripts, and a `build` required-check reminder.
- `init --preset infra` for infrastructure policies covering Terraform, tfvars, Kubernetes, Helm, Docker, Compose, workflow changes, and a `plan` required-check reminder.
- `init --preset monorepo` for workspace policies covering pnpm/Turborepo/Nx/Lerna/Rush config, package boundary manifests, shared tooling, shared config, and an `affected` required-check reminder.
- Required check reminders from policy in check results, text output, Markdown reports, and JSON reports.
- SARIF report output for blocked paths, risky paths, and secret findings.
- `check --output <path>` for writing text, Markdown, JSON, or SARIF reports to files.
- Generated and project GitHub workflows now use Node 24-ready action majors (`actions/checkout@v6`, `actions/setup-node@v6`, and `pnpm/action-setup@v6` where applicable).

### Changed

- `doctor` next-command guidance now suggests `check --since-default` so setup diagnostics match non-`main` default branch support.
- Generated GitHub Actions workflows now run `npx --yes repobelt check` so CI installs non-interactively instead of risking an npm prompt.
- `init --strict` now generates workflows with `--since-default` so strict first-day CI follows the repository's remote default branch instead of assuming `origin/main`.
- Generated GitHub Actions workflows now render the `npx repobelt check` command as clean continued shell lines instead of collapsed template output.
- Generated GitHub Actions workflows now emit inline annotations with `--format github` while writing readable Markdown step summaries with `--summary "$GITHUB_STEP_SUMMARY"`.
- Explicit changed-file inputs now deduplicate paths before count and risky-file guardrails run.
- Init presets are now backed by a data-driven registry that also powers CLI validation and help text.

## [0.1.0] - 2026-05-10

### Added

- Initial `repobelt` CLI with `init` and `check` commands.
- Starter `.repobelt.yml` policy generation.
- Starter GitHub Actions workflow generation.
- Git changed-file detection for tracked modifications and untracked files.
- Protected path checks for files such as `.env`, `secrets/**`, `**/*.pem`, and `**/*.key`.
- Risky path classification for paths such as `auth/**`, `payments/**`, `migrations/**`, infrastructure, and workflow files.
- Secret scanning for private key blocks, GitHub token-shaped strings, OpenAI-style token-shaped strings, Anthropic-style token-shaped strings, AWS access key IDs, and high-entropy `.env` assignments.
- Text, Markdown, and JSON report formats.
- GitHub Actions step-summary friendly Markdown output.
- Policy documentation, example reports, and a basic example project.
- README launch demo asset, rendered MP4 launch demo, and early-preview badges.
- Node 24 GitHub Actions runtime opt-in for generated and project workflows.
- Packaged CLI smoke test that installs the npm tarball into a clean temporary project and verifies `repobelt` commands through `npx`.
- GitHub CI step that runs the packaged CLI smoke test on every push and pull request.
- Issue templates, `SECURITY.md`, release process docs, branch protection plan, public launch checklist, and launch announcement kit.

### Notes

- `FAIL` exits with status code `1` when blocked files or secret findings are detected.
- `WARN` exits with status code `0` when only risky files are detected.
- `PASS` exits with status code `0` when no findings are detected.
- Secret values are intentionally not printed in reports.

[0.1.1]: https://github.com/realvaleh/repobelt/releases/tag/v0.1.1
[0.1.0]: https://github.com/realvaleh/repobelt/releases/tag/v0.1.0
