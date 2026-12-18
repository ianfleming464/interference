# Interference

A personal creative companion for musicians working in Logic Pro.

## Current state

Checkpoint 2 is implemented: the four-view shell now includes 60 original Classic cards, a global drawer and persistent favourites. Browser review is pending. Session tools arrive in later checkpoints. See `SPEC.md` for the MVP and `IMPLEMENTATION.md` for progress.

## Local setup

Use Node.js 26 or newer and npm. The minimum covers the installed build, lint and DOM-test tools. Development currently uses Node 26.15.1 and npm 11.21.3.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Choose Studio, Cards, Library or Studio Setup in the navigation. You can bookmark each view using its URL hash.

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

## Classic cards

Choose **Draw a card** in any view, or press **Alt + Shift + C** (Option + Shift + C on Mac) while the app has focus outside an editable field. The shortcut ignores held/repeated keys and text composition. Each draw excludes the current card.

The non-modal drawer keeps navigation available. Use **Draw another**, **Favourite / Unfavourite**, or **Close card**; Escape also closes it and returns focus to the opener where possible. In **Cards**, reopen the current card or revisit/remove favourites. Closing the drawer retains the current card until reload; the global draw button always draws afresh.

Favourites persist in this browser under `interference.classic-favourites`, as a versioned list of card IDs. No prompt text is stored. Clearing site data removes favourites; different browser profiles or origins have separate collections. The current draw and drawer visibility reset on reload. Cross-tab synchronisation is not included. If browser storage is blocked, full or unreadable, a status explains the limitation and drawing remains available. Failed writes leave favourites usable in memory until reload. Malformed/unsupported records are left untouched until you deliberately change a favourite.

## Configuration and limitations

No environment variables, API keys or external services are required. The app makes no AI calls. The deck, styles and system fonts need no external network access while the app is locally served. The local server must remain available; this is not an installed offline PWA. Hosting and desktop packaging are outside this checkpoint.

Contextual cards, technical interpretations, session controls, inventory, AI generation and the personal experiment library are not implemented yet. Their future controls are not exposed.

Future AI credentials will belong to a Node backend. Do not put keys in `VITE_` variables or browser storage. Provider selection and working environment examples arrive with Checkpoint 4.

## Manual review

Automated checks pass: 46 tests across five files, lint, type checking and production build. These are command-line/DOM checks; real-browser appearance, OS shortcut handling and external-network independence remain unverified.

After `npm run dev`:

1. Visit all four views, refresh a deep link and try browser Back/Forward.
2. Draw and favourite cards from each view. Confirm card actions keep the view/URL unchanged, and opening another view retains the drawn card.
3. Close/reopen the current card from Cards. Remove a favourite, reload and confirm the remaining favourites return.
4. Use Tab, Enter, the skip link, Alt + Shift + C and Escape. Check focus returns sensibly and the shortcut does not interfere with typing when editable fields are present.
5. Inspect a narrow window alongside Logic; the drawer should stack above the workspace without covering controls.
6. Disconnect external network access while keeping the local server available. Draw, favourite and revisit cards. This is a manual offline check, not an automated result.

## Project documents

- `SPEC.md`: full MVP definition and non-goals.
- `ROADMAP.md`: future phases, requiring separate authorisation.
- `IMPLEMENTATION.md`: checkpoint tasks, acceptance criteria, decisions and results.
- `AGENTS.md`: shared development instructions for Codex and Claude Code.
