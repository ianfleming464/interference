# Interference

A personal creative companion for musicians working alongside Logic Pro. The app opens in Studio, and Cards contains a deck of 160 original creative constraints with persistent pins. Studio offers conversational creative collaboration, practical Logic Pro guidance and original constraints.

## Local setup

Use Node.js 26 or newer and npm.

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). Choose **Cards** for the deck or use **Draw a card** from Studio. Use **Pin** to save a card and **Pinned cards** to revisit it. The app and Cards open without API credentials.

Use the same address and browser profile you used with Vite to access existing pins. Browsers keep separate storage for `localhost` and `127.0.0.1`, and for each port.

## Enable Studio replies

Copy `.env.example` to `.env.local` and set `OPENAI_API_KEY` there. Restart
the local server after changing the file. `OPENAI_MODEL` is optional and
defaults to `gpt-6.2-sol`. Studio sends requests through the local server.
Keep both serving commands on loopback and use the documented address.
The chat endpoint is for local use and has no authentication for public
deployment.

Use **Send** or **Cmd/Ctrl + Enter** to send a message. The active transcript
stays available while you switch workspaces or draw a card. It clears with
**New conversation**, a refresh or closing the app. Older turns remain
visible if the request runs out of context space.

Interference keeps the conversation in memory and does not log the content.
The selected messages go to OpenAI with response-object storage disabled.
OpenAI’s default abuse-monitoring retention can still apply.
[OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data)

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
