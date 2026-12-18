# Interference implementation

## Current state

Authorised work: Checkpoint 2 only. Status: implemented and automated checks passed; user browser review pending. Next checkpoint after review: Studio configuration; do not start automatically.

Each checkpoint requires automated checks, updated documentation, a runnable app and a descriptive local commit. The user runs browser checks unless they delegate them. Never mark failed or incomplete work complete.

## Checkpoint 1: Foundation

**Dependency:** approved build brief and implementation plan. **Status:** implementation complete; automated checks passed; browser review pending.

Tasks:
- Establish SPEC, ROADMAP, IMPLEMENTATION, AGENTS, CLAUDE and README.
- Set up React, TypeScript, Vite, Tailwind and an npm lockfile.
- Create the four-view shell with accessible navigation, shared visual tokens and narrow-window styles.
- Add behaviour tests, lint, type checking and production build commands.
- Run checks, record limitations, review the diff and create the authorised local commit.

Acceptance: a runnable local shell; working Studio, Cards, Library and Studio Setup navigation; baseline automated checks pass. Future features have no dead controls or simulated results.

Manual review: run `npm ci` and `npm run dev`; visit all four views; refresh `#library`; use browser history; tab through links; inspect a narrow window. Browser review remains user-run unless delegated.

## Checkpoint 2: Classic card engine

**Dependency:** Foundation. **Status:** implementation complete; automated checks passed; browser review pending.

Tasks: write at least 60 original Perspective/Limitation/Technique prompts; implement drawing without immediate repeats, global drawer, favourites and an input-safe keyboard shortcut; persist favourites through a small storage interface.

Acceptance: useful local card experience without provider credentials or external network access while the app runs locally. Drawing/dismissing/favouriting preserves the active workspace. Tests cover deck validity, selection, favourites and keyboard behaviour.

Manual review: draw repeatedly in each view; favourite then refresh; reopen/remove favourites in Cards; use Alt+Shift+C outside editable fields and Escape to dismiss; check focus return and narrow-window stacking; disconnect external network access while the local server remains available and draw cards. README contains the full checklist.

## Checkpoint 3: Studio configuration

**Dependency:** Foundation and storage conventions from Checkpoint 2. **Status:** not started.

Tasks: four modes, territory/custom entry, duration, independent parameters, optional context; editable seeded inventory and stock/all/physical restrictions; validate session payloads; persist preferences and active session with defensive storage handling.

Acceptance: configure and restore a session and represent it as a validated model-request payload. Tests cover independent controls, inventory restrictions, storage round trips and invalid stored data.

Manual review: configure 30-minute ambient sound design; change parameters independently; edit equipment; change restrictions; refresh and confirm restoration without AI requests.

## Checkpoint 4: Real AI generation

**Dependency:** validated session/inventory payload. **Status:** not started.

Tasks: lightweight Node backend; one configured real provider; server-only credentials; shared request/response validation and prompts; experiment rendering; loading, retry, missing-key and provider error handling preserving existing work; environment examples.

Acceptance: real configured provider returns a relevant structured experiment. Without credentials, fixture and error-path tests pass and live verification is explicitly pending. Suggested values and uncertain technical details are labelled honestly.

Manual review: configure the documented server environment; generate a restricted session experiment; inspect relevance, timing and specificity; test absent credentials and retry after failure; ensure the current experiment survives errors.

## Checkpoint 5: Interactive experiments and contextual cards

**Dependency:** AI service and classic drawer. **Status:** not started.

Tasks: alternative, simplify, more experimental and follow-up actions; contextual provocations using shared context/inventory; optional Reveal Technique request, including generic interpretation without a session; independent card state.

Acceptance: an iterative session retains configuration, relevant follow-up context and current experiment through card actions and recoverable errors. Contextual cards appear alone before interpretation. Automated tests cover these transitions and failures.

Manual review: generate, simplify and follow up; draw/dismiss contextual and classic cards; request an interpretation; verify experiment state and test the generic path without a session.

## Checkpoint 6: Personal library

**Dependency:** validated experiments and storage interface. **Status:** not started.

Tasks: save/revisit experiments; completion status; short user notes; search, mode and territory filters; local persistence and continuity. Keep browser secrets out and document local data limitations.

Acceptance: saved work, favourite cards, active session, notes and completion survive refresh/restart. Tests cover persistence, invalid data, filtering and the main workflow.

Manual review: save and complete an experiment, write a note, refresh/restart, reopen it and search/filter. Confirm classic cards, existing library and inventory work without AI calls or external network access while served locally.

## Checkpoint 7: Integration and usability

**Dependency:** Checkpoints 1–6. **Status:** not started.

Tasks: full workflow tests; accessibility and narrow-window review; offline classic-deck verification; error recovery; documentation and production build; credential-dependent results recorded separately.

Acceptance: automated checks pass, manual results and remaining live-provider tests are explicit, no incomplete features enter the primary UI, and the app is ready for real studio evaluation.

Manual review: perform all MVP acceptance scenarios in SPEC, with keyboard and narrow window; exercise provider/storage failures; verify external-network independence for local features. Run live-provider checks only with available credentials.

## Architecture and decisions

- React/TypeScript/Vite/Tailwind, with native hash navigation; no router or global state dependency for the shell.
- Readable TypeScript: named object shapes, normal functions and inference; strict compiler checks remain enabled.
- Local fonts and assets; charcoal/sage/cream tokens. No remote font requests.
- Favourite card IDs persist behind a small validated, versioned LocalStorage module; current draws remain transient. Later AI integration lives on the server with runtime schemas and one provider first.
- Do not choose a desktop runtime or assume how its backend/keys will be distributed during the MVP.

## Checkpoint 1 validation results

Agent-run checks on 2026-12-18, using Node 26.15.1 and npm 11.21.3:

- `npm test` — passed: 1 file, 9 tests. Covers default/direct/unknown hashes, view navigation, current-page markers, document titles, native jsdom Back/Forward history and keyboard skip-link focus preserving the URL.
- `npm run lint` — passed with zero warnings.
- `npm run build` — passed, including `npm run typecheck`; Vite emitted the production bundle in `dist/` (16 modules transformed).
- Dependency installation — succeeded after network escalation; npm reported zero vulnerabilities. The lockfile records the installed versions.

Implemented: four native hash-linked workspaces, accessible landmarks/current-view indication, skip navigation, document titles, wrapping navigation, shared charcoal/sage/cream tokens and system fonts. No simulated AI output or inactive feature controls. No data persistence or external runtime requests.

The installed DOM-test tools determine the documented Node 26+ project minimum. This is a tooling requirement, not a browser runtime dependency. The frontend remains free of Node APIs.

Browser appearance, real-browser interaction, narrow-window usability and live provider behaviour are unverified. No dev server or browser automation was launched. No credentials are needed for Checkpoint 1. User review follows the checklist above; live provider work starts at Checkpoint 4.

## Checkpoint 2 implementation and validation

Implemented on 2026-12-18:

- Bundled 60 newly authored prompts: 20 each in Perspective, Limitation and Technique. Categories remain internal; permanent IDs support saved favourites.
- Uniform draw selection excludes the current card. A non-modal cream drawer is available from every view and preserves the workspace node and hash. Close/Escape restores focus to the opener or global fallback.
- Cards view shares the current card and lists favourites with open/remove actions. Draws reset on reload; favourite IDs persist in a version-1 namespaced record. Invalid records/IDs and inaccessible/full storage have explicit recovery and user-facing status; failed writes retain in-memory favourites. Reads do not overwrite malformed/unsupported data.
- Alt+Shift+C draws in-app, excluding editable targets, composition, repeats, handled events and Ctrl/Meta modifiers. No new dependencies, remote assets, provider requests or cross-tab synchronisation.

Agent-run checks (Node 26.15.1, npm 11.21.3):

- `npm test` — passed: 5 files, 46 tests. Includes existing navigation coverage, deck integrity/equal selection intervals/no repeats, invalid/unsupported/unavailable/quota storage paths, persistence and removal, drawer focus/dismissal, shared state and workspace preservation, shortcut exclusions and StrictMode listener cleanup.
- `npm run lint` — passed with zero warnings.
- `npm run typecheck` — passed.
- `npm run build` — passed, including type checking; 23 modules transformed and the production bundle emitted in `dist/`.

Initial lint/type failures were resolved before these results: separated the fallback button ref from returned state, and removed unsupported role-query options in tests. No browser, dev-server, visual or live-provider check was performed. Real shortcut behaviour, focus appearance, layout and external-network independence remain user checks. No actual experiment exists yet; its preservation will be verified when experiment functionality arrives.

Next checkpoint: Studio configuration, requiring separate authorisation. Task notes remain active until explicit closure.
