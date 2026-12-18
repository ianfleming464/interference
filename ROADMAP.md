# Interference roadmap

Source: the approved build brief. Future phases require separate authorisation. `SPEC.md` defines the MVP and `IMPLEMENTATION.md` records progress.

## 9. Product roadmap — after the MVP

The following phases are the intended direction, not additional MVP requirements.

### Phase 1 — Creative Companion MVP (essential)

Deliver the functionality specified above. The result should be useful in a genuine Logic session.

### Phase 2 — Specialised creative modes (essential)

Extend the shared AI generation engine through mode-specific prompt configurations and only the input fields or output schemas needed for each:

- Patch Lab: synthesis patches, modulation, plugin settings and effects chains.
- Resampling Lab: sequences of successive audio transformations.
- Virtual Band: limited collections of instruments with distinct musical roles.
- Improvisation Director: performance experiments and optional user-triggered or explicitly enabled timed prompts.
- Constraint Composer: musical, rhythmic and technical limitations.
- The Finisher: arrangement and editing using existing material.

These are not six separate applications or six different AI services. Reuse shared session state, inventory, generation logic and library. Add one mode at a time and validate its usefulness in real studio sessions.

### Phase 3 — Desktop companion (essential)

Package Interference for macOS once the core workflow is proven. Investigate Tauri or another appropriate lightweight approach and choose an architecture that handles credentials and the AI backend safely.

Priorities: compact window, optional always-on-top, global card-drawing shortcut, persistent local sessions and offline card access. Preserve the web application's functionality.

Consider local database migration only if the existing storage approach becomes insufficient. Menu bar access and alternative runtime choices are optional, not mandatory.

### Phase 4 — Personal creative memory (essential)

Develop the basic session library into a useful personal creative reference:

- Project-level session context and history.
- Creative preferences and production aesthetics.
- Successful techniques, saved recipes and past experiments worth revisiting.
- Simple feedback on usefulness.
- Retrieval of relevant earlier experiences when generating new experiments.
- Connections between related creative ideas across projects.

Begin with explicit user-authored notes, tags and simple metadata filtering. Introduce more sophisticated retrieval only if it demonstrably improves relevance. The user must remain in control of their history.

### Phase 5 — Personal creative knowledge and customisation (optional)

Consider adding:

- Imported tutorial transcripts, production notes and plugin manuals.
- Searchable, attributed technique library.
- Translation of techniques between DAWs, particularly Ableton and Logic.
- Custom card decks, genre collections and user-authored cards.
- Import/export of decks, experiment recipes and effects chain descriptions.
- Personal preset or recipe organisation.

Start with lightweight local document retrieval. Consider RAG or embeddings only if simpler approaches prove inadequate. Sharing files or decks is optional; do not build a community platform unless separately requested.
