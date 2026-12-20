# PR-based development workflow

Status: Closed on 2026-12-20 by explicit user instruction; PR review/merge remains separate.
Branch: `chore/pr-development-workflow`
Target: `main`

## Request

Use a task file and a `feat/`, `fix/` or `chore/` branch for each task, then a pull request into `main`. Consider a `develop` branch and production/release policy later.

## Scope and plan

- Establish tracked `tasks/<task-slug>.md` briefs so scope and verification are reviewable with the change. Keep private working notes in `.notes/`.
- Document the branch/PR workflow in AGENTS and README, and reconcile checkpoint delivery instructions.
- Provide a short PR template linking the task and describing changes, checks and limitations.
- Deliver this documentation change through its own chore branch and PR; leave merging to the user.

## Acceptance criteria

- New tasks have a documented file, branch naming convention and PR target.
- Agent instructions no longer direct checkpoint delivery through commits/pushes on `main`.
- `develop`, deployment policy, branch protection and CI changes remain out of scope.
- Application code, dependencies, product scope and existing Git history remain unchanged.

## Validation

- Documentation consistency and diff/whitespace review; task/template paths checked.
- Application tests, build and browser checks not run: Markdown-only changes.

## Outcome

Workflow documented; review and merge take place through this task's PR into `main`. This does not close or archive the ongoing Interference build task.


## Closure — 2026-12-20

All planned work and acceptance criteria are Done. Delivered in commit `1a692bd` and [PR #1](https://github.com/ianfleming464/interference/pull/1), which remains open and unmerged at closure. The user explicitly requested task closure and notes archival; this does not authorise merging the PR or closing the ongoing product build.

Task-specific notes are archived at `.notes/legacy/2026-12-20-pr-development-workflow/`. Earlier mixed build notes and shared context remain in place. Documentation consistency/path/whitespace checks passed for the implementation; closure updates receive whitespace and archive-content verification. No application tests, build or browser checks were run for these Markdown-only changes, and no new user manual results were supplied.

Follow-up: review PR #1. The possible develop/release policy remains deferred; no remote settings were changed.
