# Interference

A personal creative companion for musicians working in Logic Pro.

## Current state

Checkpoint 2 is implemented with the selected hybrid design: a primary dark Studio workspace and a separate tactile card experience, with 160 prompts across Perspective, Limitation, Technique, Decay and Distance, plus persistent pins. Browser review is pending. Session configuration and AI experiments arrive in later checkpoints. See `SPEC.md` for the MVP and `IMPLEMENTATION.md` for progress.

## Local setup

Use Node.js 26 or newer and npm. The minimum covers the installed build, lint and DOM-test tools. Development currently uses Node 26.15.1 and npm 11.21.3.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Choose Studio, Cards, Library or Studio Setup using the workspace selector in the compact utility strip. You can bookmark each view using its URL hash.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm test` | Run the automated tests once |
| `npm run test:watch` | Run tests while editing |
| `npm run lint` | Check application and configuration code |
| `npm run typecheck` | Check TypeScript without generating files |
| `npm run build` | Type-check and create the production bundle in `dist/` |
| `npm run preview` | Serve the built bundle for local review |

## Studio and Classic cards

Studio is the default workspace. Its dark working surface is reserved for session configuration and actionable experiments; those features are not implemented yet, so it displays a truthful empty state. Library and Studio Setup likewise describe their availability without exposing inactive controls.

Choose **Cards** for the dedicated tactile deck. From any other workspace, **Draw a card** or **Alt + Shift + C** opens a temporary card drawer without replacing the workspace. The drawer uses a native modal dialog: close it before interacting with the background workspace. **Close card** or Escape returns focus to Draw a card. Browser history/navigation dismisses the drawer while preserving the drawn card and pins.

The local deck starts on its actual first card. **Draw** replaces it with another prompt, excluding the current card. The printed index identifies its position in the deck, not the number of draws. **Pin / Unpin** saves or removes the visible card. **Pinned cards** opens a tray within the card experience. Select a saved prompt to bring it back; **Close pinned cards** dismisses the tray. Escape closes the pin tray first, then the outer card drawer. Pin selection focuses the card; removal focuses the remaining tray heading.

With the card itself focused, press **Space** to draw or **P** to pin/unpin. These unmodified keys do nothing outside that surface; buttons, selectors and editable fields retain native keyboard behaviour. **Alt + Shift + C** (Option + Shift + C on Mac) draws anywhere outside editable fields. Shortcuts ignore held/repeated keys and text composition. Use Tab to reach the card and controls.

Pins reuse `interference.classic-favourites`, version 1. Existing favourites carry over without migration. Only card IDs persist; no prompt text is stored. Clearing site data removes pins; profiles/origins have separate collections. Current card/drawers are transient. Cross-tab synchronisation is not included. Failed writes show a status and keep pins usable in memory until reload; drawing remains available. Malformed/unsupported records remain untouched until a deliberate pin change.

Paper grain, card proportions and the reduced-motion-aware deal transition belong only to cards. Studio, instructions, forms and library use content-driven dark surfaces and readable body text. All fonts/textures are locally available or bundled.

## Configuration and limitations

No environment variables, API keys or external services are required. The app makes no AI calls. The deck, styles and system fonts need no external network access while the app is locally served. The local server must remain available; this is not an installed offline PWA. Hosting and desktop packaging are outside this checkpoint.

Contextual cards, technical interpretations, session controls, inventory, AI generation and the personal experiment library are not implemented yet. Their future controls are not exposed.

Future AI credentials will belong to a Node backend. Do not put keys in `VITE_` variables or browser storage. Provider selection and working environment examples arrive with Checkpoint 4.

## Manual review

Automated checks pass: 65 tests across five files, lint, type checking and production build. These are command-line/DOM checks. The dialog test shim only exposes open/close state; it does not verify native focus containment, inertness or browser layout. Real-browser checks remain pending.

After `npm run dev`:

1. Confirm Studio starts with a dark workspace, without a permanent paper card. Use all four workspace choices, refresh deep links and try Back/Forward.
2. From Studio, Library and Setup, draw a card. Confirm the drawer overlays the existing workspace without resetting it or shifting its content. Check Tab/Shift+Tab stay within the native dialog, Close/Escape restores focus and the previous scroll position remains.
3. Pin cards, open the pin tray and select/remove a pin. Escape should close the tray first, then the outer drawer. Reload and verify surviving pins. Switch to Cards and confirm the same current card/pins are available.
4. Test focused Space/P, native Space on Draw, global Alt+Shift+C outside editable fields, and keyboard workspace selection. Navigate Back while the card drawer is open; it should dismiss without clearing card/pin data.
5. Review narrow/short windows, 200% zoom, long prompts and many pins. Text and controls must remain reachable by scrolling. Enable reduced motion and verify deal movement stops; assess fonts/texture/contrast in the real browser.
6. Disconnect external network access while keeping the local server available. Draw, pin and revisit cards. This remains a manual offline check, not an automated result.

## Development workflow

Each new task starts with a tracked brief in `tasks/<task-slug>.md` and a branch from the latest `main`:

- `feat/<task-slug>` — features.
- `fix/<task-slug>` — fixes.
- `chore/<task-slug>` — documentation, tooling and maintenance.

Investigate and approve the plan before implementation, run relevant checks, then commit/push the task branch and open a PR into `main`. Link the task file and record checks/manual limitations in the PR. Review and explicit merge come afterwards; no direct commits or pushes to `main`.

Tracked task briefs remain project records. Private investigation/plans/hand-offs stay in gitignored `.notes/`, with archival only on explicit closure. CLAUDE and Codex both follow the canonical workflow in AGENTS.

A possible `develop` branch and a future production/release workflow are for later. No branch-protection, CI or deployment configuration is implied by these conventions.

## Project documents

- `SPEC.md`: full MVP definition and non-goals.
- `ROADMAP.md`: future phases, requiring separate authorisation.
- `IMPLEMENTATION.md`: checkpoint tasks, acceptance criteria, decisions and results.
- `AGENTS.md`: shared development instructions for Codex and Claude Code.
- `tasks/`: tracked task briefs reviewed with their PRs.
