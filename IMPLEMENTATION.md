# Interference implementation

## Current application

The app runs on the Next.js App Router with React, TypeScript and Tailwind. The compact workspace selector switches between Studio (`/`) and Cards (`/cards`). The root layout supplies page metadata and keeps the interactive workspace shell mounted across both routes. Studio opens by default with the companion transcript and composer.

The bundled Classic deck contains 160 original prompts across Perspective, Limitation, Technique, Decay and Distance. The first card is deterministic and each draw excludes the current card. Cards are available in their own view and through a native modal drawer in Studio. The app shares the current card and pins across workspace changes. Dismissing the drawer restores focus, and navigation closes it. The dark Studio surface and tactile card styling use local fonts and assets.

## Card storage and limitations

Pins are stored per browser profile and origin in LocalStorage under `interference.classic-favourites`. The client reads the existing version 1 record after hydration. The development and production commands both use `127.0.0.1:5173`, the previous Vite development address. Draws and drawer state are transient. Invalid IDs are skipped, and malformed or unsupported records are left in place until the musician changes a pin. Failed storage writes show a status and keep pins usable in memory until reload. Clearing site data clears pins. Cross-tab synchronisation is outside the current implementation.

The local card experience needs no credentials or external services. It remains available without internet access while the local server is running.

## Studio conversation

The workspace shell owns the draft, transcript and active request in React.
Requests can finish while Cards or the Studio drawer is open. If a reply
fails, retry the same request or edit the pending message in the composer.
New conversation clears the local transcript and aborts the browser request.
Late replies cannot enter a newer conversation.

The local Node.js route at `POST /api/chat` checks the loopback host and
browser origin, reads a bounded JSON body and validates the message roles
and lengths with Zod. Each request includes the latest user message and
up to five complete recent turns within 16,000 characters and 64 KiB of
JSON. The composer accepts up to 4,000 characters. Studio shows when earlier
messages have been omitted and keeps the transcript available locally.

The route uses the OpenAI SDK and Responses API with separate companion
instructions, `store: false`, a 45-second timeout and explicit retries from
the composer. The app does not persist or log conversation content. See the
[Studio setup](README.md#enable-studio-replies) for the model and credentials.

## Verification

The automated checks cover request validation, context limits, model requests with a mocked provider, missing credentials, retries, resets, workspace changes, card behaviour and pin hydration. Routing and dialogs are exercised with DOM test doubles. Browser history, focus containment, layout, OS shortcuts and offline behaviour require manual review.

Run the app using the [README setup](README.md#local-setup) to check:

1. Switch between Studio and Cards, refresh `/cards` and use Back and Forward. Check the title, selector and skip link on both routes. Visit `/library` and `/studio-setup` and check for a 404. From Studio, draw a card and check that the drawer keeps the workspace in place. Check Tab and Shift+Tab containment, then verify Close or Escape restores focus and leaves the scroll position intact. Navigate via browser history with the drawer or pin tray open and check that it closes.
2. Pin, reopen and remove cards. Escape should close the pin tray before the card drawer. Switch views and reload to check pin persistence.
3. Press Space or P with the card focused. Try Alt+Shift+C (Option+Shift+C on Mac) outside editable controls and check that buttons and selectors retain native keyboard behaviour.
4. Check narrow windows, 200% zoom, long prompts and a long pin list. Enable reduced motion and check that the deal animation stops.
5. Disconnect external internet access while keeping the local server available. Draw, pin and revisit cards.


For Studio, first verify that the composer shows the setup error when you
send without credentials and that Cards still draws, pins and reopens cards.
Check the transcript, composer and status text in a narrow window and at
200% zoom. With an authorised API key and a non-sensitive prompt, check
multiline entry and Cmd/Ctrl + Enter, then switch to Cards while awaiting a
reply. Return to Studio and open and dismiss the drawer. Check transcript
order, focus, retry and New conversation. A live evaluation uses the
separately approved scenarios in the local task workspace.
