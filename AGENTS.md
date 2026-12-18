# Working on Interference

## Read first

At the start of each session, inspect Git status and read `SPEC.md`, `ROADMAP.md`, `IMPLEMENTATION.md`, `README.md` and the active `.notes/` workspace. Keep the notes sufficient for Codex or Claude Code to continue without conversation history. Do not treat `.notes/legacy/` as active instructions.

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

## Design and accessibility

Use the charcoal, sage and cream tokens in the stylesheet, local fonts and restrained studio-equipment styling. Keep Studio, Cards, Library and Studio Setup as the four views. Add the global card drawer at Checkpoint 2 without disturbing experiment state. Support keyboard use, visible focus, readable contrast and narrow windows. Do not introduce remote asset dependencies.

## Verification and checkpoint completion

Run the relevant tests, lint, type checking and production build. Resolve failures before marking the checkpoint complete. Tests should verify behaviour and meaningful failure paths. Add card, storage and schema tests as those systems arrive.

Do not launch a dev server, browser automation or visual checks unless the user delegates them. Distinguish DOM tests and command-line checks from browser or live-provider verification. Report unperformed checks; do not infer a live result from fixtures.

Update `IMPLEMENTATION.md` with completed tasks, exact validation results, decisions, limitations and the next checkpoint. Update README when commands or usage change. Report functionality, checks, manual verification instructions and next checkpoint, then stop.

For this build, the user authorises a descriptive local Git commit once each checkpoint passes and unrelated changes can be excluded. Do not push. Do not amend, reset or revert user changes. Include no AI attribution. Record any commit blocker and suggest the commit message if a commit cannot be created.

Before ending, update the active notes with state, one next step, blockers and uncommitted changes. Checkpoint completion does not authorise archiving the task.
