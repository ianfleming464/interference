# Interference

A personal creative companion for musicians working alongside Logic Pro. The current app includes a deck of 160 original creative constraints with persistent pins. Studio Companion conversation is part of the planned MVP.

## Local setup

Use Node.js 26 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Choose **Cards** for the deck or use **Draw a card** from any other workspace. Use **Pin** to save a card and **Pinned cards** to revisit it. The local app needs no API keys or environment variables.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm test` | Run the automated tests once |
| `npm run test:watch` | Run tests while editing |
| `npm run lint` | Check application and configuration code |
| `npm run typecheck` | Check TypeScript |
| `npm run build` | Type-check and create the production bundle in `dist/` |
| `npm run preview` | Serve the built bundle for local review |

## Project documents

- [MVP specification](SPEC.md)
- [Implementation status and manual checks](IMPLEMENTATION.md)
- [Optional roadmap ideas](ROADMAP.md)
- [Development and design guidance](AGENTS.md)
