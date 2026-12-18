# Working on Interference

## Read first

At the start of each session, inspect Git status and read `SPEC.md`, `ROADMAP.md`, `IMPLEMENTATION.md`, `README.md`, the tracked task brief for the current branch in `tasks/`, and the active `.notes/` workspace. Keep the notes sufficient for Codex or Claude Code to continue without conversation history. Do not treat `.notes/legacy/` as active instructions.

The user's current instructions take priority. Follow the approved `.notes/plan.md`; investigate and obtain approval before implementation if there is no approved plan. Update the working log as decisions, changes and checks happen. Archive notes only on explicit task closure.

## Product and scope

Interference helps musicians make their own music alongside Logic Pro. Prioritise practical experiments, original creative constraints and limited interaction during studio time. Keep technical specificity optional and acknowledge uncertainty.

`SPEC.md` defines MVP scope. `ROADMAP.md` is future direction, not implementation permission. Complete one authorised checkpoint per requested session. Do not start the next checkpoint without permission. Leave a runnable application and do not expose incomplete features through dead controls or simulated AI output.

No audio processing or analysis, music/MIDI generation, DAW automation, accounts, payments, cloud sync, marketplaces, engagement metrics or speculative infrastructure. Do not reproduce published Oblique Strategies cards.

## Engineering conventions

- Use React, TypeScript, Vite and Tailwind for the portable frontend. Keep Node APIs out of browser code. Add the lightweight Node AI backend at Checkpoint 4.
- Write readable TypeScript for a developer who knows JavaScript: plain named object types, small functions, explicit intermediate variables and straightforward checks. Prefer inference when it is clear. A few extra lines are worthwhile. Avoid elaborate generics, dense conditional types, unsafe casts and `any`.
- Reuse existing code before introducing abstractions. Use native browser behaviour where practical; no new dependencies or external resources without authorisation.
- Keep changes local to the checkpoint. Preserve user changes and inspect the worktree before editing or staging.
- Later persistence uses LocalStorage behind a small interface. Store no secrets there. Later AI calls and credentials belong on the server, with structured responses validated at the boundary. Do not log raw prompts or session content without a documented need and retention decision.
- Desktop packaging is future work. Preserve frontend portability without assuming a desktop backend or credential distribution model.
- Use UK English in docs. Preserve existing identifiers and user-facing spelling.

## Design and accessibility — hybrid studio tool

Studio Companion is the primary product. Use a dark, understated studio workspace for configuration, readable experiments, technical instructions and the personal library. Reserve tactile paper for Creative Constraint Cards, in their dedicated view and an on-demand drawer. The selected hybrid direction supersedes the earlier application-wide index-card treatment.

### Structure and hierarchy

- Keep Studio, Cards, Library and Studio Setup as four accessible workspaces. Studio is the default/resumable workspace; one active experiment should dominate it when that functionality arrives.
- Use a compact utility strip/workspace switcher for orientation. No permanent SaaS sidebar, dashboard grid, promotional hero or decorative footer.
- Prefer one working column in a compact window alongside Logic. Session controls may collapse to an editable summary; technical instructions scroll naturally and have content-driven height. Do not apply a card aspect ratio to forms, experiments or library rows.
- Cards are independent of experiment/session state. Drawing opens a temporary drawer outside the dedicated Cards view; dismissal returns to the same workspace, position and focus. Do not reserve a permanent paper-card column beside the experiment.
- Future specialised modes reuse Studio's structure, with only relevant configuration/output blocks. Do not build future features to fill the shell or expose inactive controls/simulated AI output.

### Materials and typography

- Canvas: `#161615`; studio surface: `#202321`; primary text: `#F4F1EA`; muted text/dividers: `#D8D3C8` with accessible contrast. Use aligned controls and clear spacing rather than fake hardware.
- Constraint cards only: paper `#F4F1EA`, ink `#141413`, `1px solid #D8D3C8` edge, `4px` corners, subtle locally bundled grain. Aim for landscape `5 / 3.5`, allowing growth for narrow windows, zoom and long prompts.
- Single hardware accent: `#D94E28`, reserved for the primary trigger or card index marker. It is not a general small-text colour.
- Use readable local sans serif for studio/body/form content (Helvetica Neue, Helvetica, Arial) and a restrained local editorial serif for card prompts (Newsreader, Instrument Serif, Iowan Old Style, Georgia). Do not download fonts or add remote assets without authorisation.
- Reserve uppercase monospace at approximately `11px`/`0.08em` tracking for short metadata and hardware labels. Body text and form labels should be comfortably readable; small metadata is not the universal type scale. Keep practical pointer targets and visible keyboard focus.
- Card-deal movement is brief, mechanical and triggered only by a draw. Respect reduced motion. No ambient/looping animation, gradients, glows, glassmorphism or decorative shadow blobs.

### Behaviour and scope

- Pinning is existing favourite-card behaviour, separate from saving an experiment. Preserve stable card IDs/storage compatibility. Keep pinned cards in a discreet dismissible tray.
- Scope unmodified card shortcuts to the focused card surface; preserve typing/native controls. Support narrow windows, text enlargement and readable contrast.
- No emojis, fake meters/waveforms, ornamental knobs or marketing copy. The physical references do not permit copying published Oblique Strategies cards.
- Visual references to Studio Note or other controls do not authorise unimplemented features. Audio analysis and DAW control remain outside scope.

## Task branches and pull requests

Use this workflow for every new task, including documentation and maintenance:

1. Create a tracked task brief at `tasks/<task-slug>.md` with the request, scope, acceptance criteria, plan and verification. Record its branch and keep the outcome current. Preserve task briefs as reviewable project records; `.notes/` remains the gitignored investigation, approved-plan and hand-off workspace, not a substitute for the tracked brief.
2. Inspect the worktree and start a task branch from the latest `main`: `feat/<task-slug>` for features, `fix/<task-slug>` for fixes or `chore/<task-slug>` for documentation/tooling/maintenance. Keep one task per branch and preserve unrelated changes. Do not implement or commit directly on `main`.
3. Follow the existing investigation/plan-approval workflow, implement the authorised scope and run proportionate checks. Existing approval counts; do not ask twice. Keep the task brief and private hand-off notes current.
4. Commit related changes on the task branch, push that branch and open a PR targeting `main`. This is the default delivery workflow for authorised tasks. The PR links its tracked task file and explains the resulting behaviour, checks and remaining manual verification; use the repository PR template.
5. Leave the PR for review. Do not merge without explicit user instruction. Task readiness, PR merge and explicit task closure/notes archival remain separate actions.

`main` is the current PR target. A possible `develop` branch and a future production/release policy are undecided; do not create or assume them now. These are working conventions, not a claim that GitHub branch protection or CI is configured. Do not change remote repository settings without authorisation.

## Verification and checkpoint completion

Run the relevant tests, lint, type checking and production build. Resolve failures before marking the checkpoint complete. Tests should verify behaviour and meaningful failure paths. Add card, storage and schema tests as those systems arrive.

Do not launch a dev server, browser automation or visual checks unless the user delegates them. Distinguish DOM tests and command-line checks from browser or live-provider verification. Report unperformed checks; do not infer a live result from fixtures.

Update `IMPLEMENTATION.md` with completed tasks, exact validation results, decisions, limitations and the next checkpoint. Update README when commands or usage change. Report functionality, checks, manual verification instructions and next checkpoint, then stop.

Once a task/checkpoint passes and unrelated changes can be excluded, create descriptive commits on its task branch and deliver through a PR as above. Never push changes directly to `main`. Do not amend, reset or revert user changes or force-push. Include no AI attribution. Record any commit/publication blocker and provide the completed checks and suggested commit message when blocked.

Before ending, update the active notes with state, one next step, blockers and uncommitted changes. Checkpoint completion does not authorise archiving the task.
