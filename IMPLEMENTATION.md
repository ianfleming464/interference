# Interference implementation

## Current application

The app runs on the Next.js App Router with React, TypeScript and Tailwind. A compact workspace selector opens Studio (`/`), Cards (`/cards`), Library (`/library`) and Studio Setup (`/studio-setup`). The root layout supplies page metadata and keeps the interactive workspace shell mounted across these routes. The path-based URLs supersede the old hash links. Studio, Library and Studio Setup show empty states.

The bundled Classic deck contains 160 original prompts across Perspective, Limitation, Technique, Decay and Distance. The first card is deterministic and each draw excludes the current card. Cards are available in their own view and through a native modal drawer on the other workspaces. The app shares the current card and pins across workspace changes. Dismissing the drawer restores focus, and navigation closes it. The dark Studio surface and tactile card styling use local fonts and assets.

## Card storage and limitations

Pins are stored per browser profile and origin in LocalStorage under `interference.classic-favourites`. The client reads the existing version 1 record after hydration. The development and production commands both use `127.0.0.1:5173`, the previous Vite development address. Draws and drawer state are transient. Invalid IDs are skipped, and malformed or unsupported records are left in place until the musician changes a pin. Failed storage writes show a status and keep pins usable in memory until reload. Clearing site data clears pins. Cross-tab synchronisation is outside the current implementation.

The local card experience needs no credentials or external services. It remains available without internet access while the local server is running.

## Next agreed development work

Build the conversational Studio Companion and integrate OpenAI on the server. Decide conversation lifetime and retention as part of that task.

## Verification

The automated checks cover card behaviour, hydration with existing pins and workspace rendering. The routing mock covers selector requests and pathname changes. The DOM dialog shim covers open and close state. Browser history, focus containment, layout, OS shortcuts and offline behaviour still await manual review.

Run the app using the [README setup](README.md#local-setup) to check:

1. Open each workspace, refresh a deep link and use Back and Forward. Check the title, selector and skip link on each route. From Studio, Library and Studio Setup, draw a card and check that the drawer keeps the workspace in place. Check Tab and Shift+Tab containment, then verify Close or Escape restores focus and leaves the scroll position intact. Navigate via browser history with the drawer or pin tray open and check that it closes.
2. Pin, reopen and remove cards. Escape should close the pin tray before the card drawer. Switch views and reload to check pin persistence.
3. Press Space or P with the card focused. Try Alt+Shift+C (Option+Shift+C on Mac) outside editable controls and check that buttons and selectors retain native keyboard behaviour.
4. Check narrow windows, 200% zoom, long prompts and a long pin list. Enable reduced motion and check that the deal animation stops.
5. Disconnect external internet access while keeping the local server available. Draw, pin and revisit cards.
