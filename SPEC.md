# Interference MVP

Interference is a personal creative companion for musicians working alongside Logic Pro. It offers practical next steps when a musician wants direction and original constraints when they want a different perspective.

The MVP has two workspaces. Studio opens by default and hosts the conversational companion. Cards is the independent creative constraint deck.

## Creative Constraint Cards

Draw from the existing local deck without repeating the current card. Pin or unpin a card and revisit saved pins after reloading. The deck works without AI credentials or an external connection while the app is served locally.

Cards have a dedicated view and are available on demand from Studio. Use and dismiss the drawer without interrupting the conversation or losing workspace state. Preserve stable card IDs, existing pins and keyboard access.

## Studio Companion

Studio brings creative collaboration, technical guidance and creative provocation into one conversation. The musician can describe what they are making, ask for a practical suggestion and follow up within the active conversation. Subsequent replies use relevant context from that conversation. Suggestions should be actionable in a Logic Pro session, with technical detail where helpful and uncertainty acknowledged.

Use the OpenAI API through a server-side integration with server-only credentials. Show request progress and recoverable errors while preserving the conversation already on screen.

## Studio interface

Keep interaction compact enough to sit alongside Logic Pro. Use a dark working surface with readable conversation text and reserve tactile paper for the cards. Keep keyboard focus visible, respect reduced motion and support narrow windows and text enlargement. See [AGENTS.md](AGENTS.md) for design guidance.

[IMPLEMENTATION.md](IMPLEMENTATION.md) records shipped behaviour and upcoming work. [ROADMAP.md](ROADMAP.md) lists optional additions.
