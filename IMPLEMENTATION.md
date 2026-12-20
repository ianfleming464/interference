# Interference implementation

## Current application

The app runs on React, TypeScript, Vite and Tailwind. A compact workspace selector uses native URL hashes for Studio, Cards, Library and Studio Setup, preserving deep links and browser history without a router dependency. Studio is the default. Studio, Library and Studio Setup currently show empty states. Studio conversation and OpenAI integration are pending.

The bundled Classic deck contains 160 original prompts across Perspective, Limitation, Technique, Decay and Distance. The first card is deterministic and each draw excludes the current card. Cards are available in their own view and through a native modal drawer on the other workspaces. The app shares the current card and pins across workspace changes. Dismissing the drawer restores focus, and navigation closes it. The dark Studio surface and tactile card styling use local fonts and assets.

## Card storage and limitations

Pins are stored per browser profile and origin in LocalStorage under `interference.classic-favourites`. The version 1 record contains card IDs, preserving existing favourites. Draws and drawer state are transient. Invalid IDs are skipped, and malformed or unsupported records are left in place until the musician changes a pin. Failed storage writes show a status and keep pins usable in memory until reload. Clearing site data clears pins. Cross-tab synchronisation is outside the current implementation.

The local card experience needs no credentials or external services. It remains available without internet access while the local server is running.

## Next agreed development work

**Next task:** Migrate the current Vite app to Next.js while preserving existing behaviour, including workspace navigation, card draws, shortcuts, drawer and pin interactions, and storage compatibility. Discuss routing and browser-only state boundaries before implementation. Consider origin changes when verifying whether existing pins carry over. The migration adds no product features.

**Separate follow-up:** Build the conversational Studio Companion and integrate OpenAI on the server. Decide conversation lifetime and retention as part of that task. The current scope requires no database, RAG, vector storage, authentication or additional infrastructure.

## Verification

The 19 December 2026 expanded-deck change recorded 65 passing tests across five files, plus passing lint, type checking and production build. These are historical command-line results. The DOM dialog shim covers open and close state. Browser focus containment, layout, OS shortcuts and offline behaviour still await manual review.

Run the app using the [README setup](README.md#local-setup) to check:

1. Open each workspace, refresh a deep link and use Back and Forward. From Studio, Library and Studio Setup, draw a card and check that the drawer keeps the workspace in place. Check Tab and Shift+Tab containment, then verify Close or Escape restores focus and leaves the scroll position intact.
2. Pin, reopen and remove cards. Escape should close the pin tray before the card drawer. Switch views and reload to check pin persistence.
3. Press Space or P with the card focused. Try Alt+Shift+C (Option+Shift+C on Mac) outside editable controls and check that buttons and selectors retain native keyboard behaviour.
4. Check narrow windows, 200% zoom, long prompts and a long pin list. Enable reduced motion and check that the deal animation stops.
5. Disconnect external internet access while keeping the local server available. Draw, pin and revisit cards.
