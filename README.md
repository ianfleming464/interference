# Interference

A personal creative companion for musicians working in Logic Pro.

## Current state

Checkpoint 1 is implemented: a four-view application shell and shared visual system. Browser review is pending. Creative tools arrive in later checkpoints. See `SPEC.md` for the MVP and `IMPLEMENTATION.md` for progress.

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

## Configuration and limitations

The foundation requires no environment variables, API keys or external services. It does not call an AI provider or store user data. The local shell uses bundled styles and system fonts; it needs no remote assets once served. Hosting a production build, installing an offline PWA and desktop packaging are outside this checkpoint.

The card deck and drawer, session controls, inventory, AI generation and personal library are not implemented yet. The four views describe their purpose without presenting sample output as generated music advice.

Future AI credentials will belong to a Node backend. Do not put keys in `VITE_` variables or browser storage. Provider selection and working environment examples arrive with Checkpoint 4.

## Manual review

After starting the app, visit all four views, refresh a deep link and try browser Back/Forward. Use Tab and Enter to navigate, check the skip link and inspect the layout in a narrow window alongside Logic. Automated DOM tests do not verify real-browser appearance.

## Project documents

- `SPEC.md`: full MVP definition and non-goals.
- `ROADMAP.md`: future phases, requiring separate authorisation.
- `IMPLEMENTATION.md`: checkpoint tasks, acceptance criteria, decisions and results.
- `AGENTS.md`: shared development instructions for Codex and Claude Code.
