# Interference implementation

## Current state

Authorised maintenance: expanded Classic deck category compatibility for Decay and Distance. Status: implemented and automated checks passed; user browser review pending. Next checkpoint after review: Studio configuration; do not start automatically.

Each checkpoint requires a tracked task brief, automated checks, updated documentation, a runnable app and descriptive commits on a feat/fix/chore task branch, delivered through a PR into main. Follow AGENTS for the current workflow; earlier direct-main publication entries below are historical. The user runs browser checks unless they delegate them. Never mark failed or incomplete work complete.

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

Manual review (updated for the approved tactile revision): use the workspace selector; draw/pin in each workspace; open/select/remove pins; refresh; test focused Space/P, global Alt+Shift+C and Escape; check narrow windows, zoom, focus and reduced motion. Disconnect external network access while the local server remains available. README contains the full checklist.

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
- Local fonts/assets and canonical hybrid rules from AGENTS: dark Studio content, tactile paper only for cards. No remote font requests.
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


## Earlier tactile design revision (superseded by hybrid)

The user approved this revision separately from the sequential feature checkpoints. It applies the new AGENTS design source of truth; Checkpoint 3 remains unstarted and unauthorised. Earlier result sections describe their original checkpoint implementations.

Changes:

- Removed the branded header, navbar, footer and promotional empty states. One shared paper card remains visible across all four workspaces, accessed by a native selector without losing hash/deep-link/history support.
- Exact matte desk/paper/ink/edge/orange tokens, local type, subtle inline SVG grain, 4px card corners and a responsive 5:3.5 paper ratio. Orange marks the real card index and Draw trigger. No remote assets or new packages.
- Draw excludes the current card. Pin/Unpin uses the unchanged favourite IDs/record; existing favourites remain available in the pinned tray. Selecting a pin focuses the card; Escape/Close returns focus to the tray trigger. Removing a pin focuses the tray heading.
- Space/P are scoped to the focused card surface; Alt+Shift+C remains input-safe and global. Buttons/selectors keep native key behaviour. The first card is shown deterministically at startup; only explicit draws trigger the 160ms deal movement. Reduced motion disables movement.
- User-facing favourites are now labelled pins, intentionally. Code identifiers and the storage format remain unchanged. Current card/tray state remain transient; no session, Studio Note or AI features added.

Agent-run validation (Node 26.15.1, npm 11.21.3):

- `npm test` — passed: 5 files, 59 tests. Covers selector/deep links/history, stable card/workspace nodes, real indices, inherited favourites, tray focus/dismissal, persistence/failure recovery, scoped Space/P, native controls, global shortcut exclusions and StrictMode cleanup; retains deck and storage coverage.
- `npm run lint` — passed with zero warnings.
- `npm run typecheck` — passed.
- `npm run build` — passed, including type checking and production bundling.
- Foreground/background token calculations: ink/paper 16.34:1, paper/desk 16.05:1, paper-edge/desk 12.13:1. Orange is reserved for non-text markers (4.37:1 against desk, 3.67:1 against paper). These are colour calculations, not a browser accessibility audit.

Unperformed: browser/visual review, narrow-window and zoom behaviour, actual grain/type/motion appearance, OS shortcut handling and external-network verification. No dev server or browser automation launched. Use the current README checklist.

No commit or push made for this separate design revision; leave the reviewed changes for the user. Suggested commit summary: `Apply tactile studio card design`.


## Selected hybrid revision — 2026-12-19

The user selected and requested implementation of the hybrid recommendation after the full-product review. Studio Companion is primary; tactile cards are complementary. This revises the existing shell/card experience and does not authorise Checkpoint 3.

- Dark Studio/Library/Setup workspaces now have distinct, truthful empty states. Their future functionality is not simulated. Compact workspace access retains hash/deep links/Back/Forward.
- Paper cards appear in Cards or a temporary native dialog drawer. Shared controls and pin tray reuse the unchanged original deck, selection and versioned favourites record. Current card/pins survive workspace changes; navigation dismisses transient drawers.
- Native showModal/close provide browser modality; initial drawer focus goes to the card. Close/Escape returns focus to Draw, with a stable workspace fallback on navigation. Nested Escape closes pins before the outer drawer. There is only one rendered card surface.
- Existing focused Space/P and global input-safe Alt+Shift+C remain. Paper texture/aspect ratio/motion remain scoped to cards, with reduced-motion support. Body/form typography and dark surfaces are separate from small card metadata.
- AGENTS and SPEC now state the selected hybrid direction. README documents controls, persistence and manual checks. No new packages, provider calls, session features or storage migration.

Agent-run checks (Node 26.15.1, npm 11.21.3):

- `npm test` — passed: 5 files, 61 tests. Includes primary Studio/no-card hierarchy, dedicated Cards, drawer opening from three workspaces without remounting/replacing their content, native cancel handling, nested Escape/focus, navigation dismissal, persisted/error-recovered pins and keyboard/StrictMode regression coverage.
- `npm run lint` — passed with zero warnings after capturing a stable fallback ref for dialog cleanup.
- `npm run typecheck` — passed separately; also passed within build.
- `npm run build` — passed; 25 modules transformed, production output emitted in `dist/`.
- `git diff --check` — passed before commit review.

jsdom lacks showModal/close, so the test setup supplies an explicit open/close-only shim. No automated browser focus-trap/inertness/layout claim is made. Agent did not start a dev server or browser. Real modality, focus/scroll restoration, narrow windows/zoom, texture/motion, OS shortcuts and offline behaviour remain manual checks. User expressed positive design feedback without reporting a full manual checklist result.

User subsequently authorised a summary, description, local commit and normal push after verification. The working notes record the resulting publication status. No amendment, force push or archival. Next checkpoint remains Studio configuration, requiring separate authorisation.


## Expanded Classic deck — 2026-12-19

User supplied 100 additional prompts: the deck now has 160 entries (Perspective 40, Limitation 40, Technique 40, Decay 20, Distance 20). Extended the existing category union and integrity assertions for Decay/Distance. All user prompts, IDs and order are preserved; the original 60 published entries are unchanged. Only inconsistent indentation on three appended boundary rows was tidied.

Drawing, real-index display, pin validation and UI already consume the full deck without category branches. No UI, storage schema or dependency changes were needed. Added storage round-trip and saved-pin reopening regressions for IDs from both new categories; whole-deck selection coverage exercises all 160 cards and excludes immediate repeats.

Agent-run checks:

- Targeted card/selection/storage/UI tests — 34 tests passed in 3 files.
- `npm test` — all 65 tests passed across 5 files.
- `npm run lint` — passed with zero warnings.
- `npm run typecheck` — passed separately and within build.
- `npm run build` — passed, 25 modules transformed.
- Compared original 60 deck entries with HEAD — contents/order unchanged.

No browser/dev-server/visual/live-provider checks run for this metadata/data compatibility change. User authorised a descriptive commit and normal push. No new checkpoint or category filtering UI implemented.


## PR workflow documentation closure — 2026-12-20

The task/branch/PR workflow documentation is complete and the task is explicitly closed. See `tasks/pr-development-workflow.md`. PR #1 remains open for review; closure does not authorise merge. Task-specific private notes are archived while mixed build history and shared context stay in place. Documentation consistency/path/whitespace review passed; no app tests/build/browser checks were run for this documentation-only task. No product checkpoint or remote settings changed.
