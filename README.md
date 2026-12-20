# Interference

A personal creative companion for musicians working alongside Logic Pro. The app opens in Studio, and Cards contains a deck of 160 original creative constraints with persistent pins. Studio Companion conversation is part of the planned MVP.

## Local setup

Use Node.js 26 or newer and npm.

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). Choose **Cards** for the deck or use **Draw a card** from Studio. Use **Pin** to save a card and **Pinned cards** to revisit it. The local app needs no API keys or environment variables.

Use the same address and browser profile you used with Vite to access existing pins. Browsers keep separate storage for `localhost` and `127.0.0.1`, and for each port.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm test` | Run the automated tests once |
| `npm run test:watch` | Run tests while editing |
| `npm run lint` | Check application and configuration code |
| `npm run typecheck` | Generate Next.js route types and check TypeScript |
| `npm run build` | Type-check and create the Next.js production build in `.next/` |
| `npm start` | Serve the production build at `127.0.0.1:5173` after stopping the dev server |

## Project documents

- [MVP specification](SPEC.md)
- [Implementation status and manual checks](IMPLEMENTATION.md)
- [Optional roadmap ideas](ROADMAP.md)
- [Development and design guidance](AGENTS.md)
