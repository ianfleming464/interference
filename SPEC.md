# Interference MVP specification

Source: the approved build brief. This document defines the full MVP; `IMPLEMENTATION.md` records which parts currently exist.

## 1. Product vision

Build Interference, a personal AI creative companion for musicians and electronic music producers, initially focused on Apple Logic Pro.

Interference does not make music for the musician. It helps the musician make their own music through practical production experiments, creative constraints, unexpected approaches and assistance when an idea becomes stuck.

The product combines two complementary experiences:

- Studio Companion: the primary interface, generating relevant, actionable experiments for the user's current creative session.
- Creative Constraint Cards: an independent, always-accessible deck of original provocations inspired by the philosophy of Oblique Strategies. A musician can draw a card whenever they want a different perspective, without interrupting or replacing the current experiment.

Product philosophy: Structure when you need direction. Randomness when you need inspiration. Silence when you're making music.

The primary user is an experienced musician and developer who makes ambient, drone, experimental, techno, electro and industrial music in Logic Pro. They have limited studio time and want to spend that time making music, rather than configuring software, browsing possibilities or interacting with an AI.

The goal is a small, genuinely useful personal application with creative depth, not a comprehensive music production platform.

## 3. MVP scope — Studio Companion

### Session configuration

The Studio view is the main workspace.

Provide four initial creative modes:

- Sound Design: synthesis, sampling, resampling, modulation and effects.
- Improvise: live performance, generative processes and spontaneous recording.
- Compose: arrangement, harmony, rhythm and musical development.
- Finish: editing, subtraction and completing an existing piece.

Allow selecting musical territory: Ambient, Drone, Experimental, Techno, Electro, EBM / Industrial, Experimental Guitar, or a custom entry.

Allow selecting available time: 15, 30 or 60 minutes, or unrestricted.

Provide three independent creative parameters, each 0–100:

- Disruption: familiar refinement through to radical transformation.
- Complexity: one simple action through to multistage experimentation.
- Specificity: abstract direction through to detailed technical instructions.

Give these sensible defaults and keep them unobtrusive. High disruption must not automatically imply high technical complexity.

Include an optional free-text session context field. Examples:

- I have four audio recordings from a live CineScapes improvisation.
- I want to turn a sustained minor 7 chord into a rompler-style instrument.
- My track sounds too dense.
- I have 30 minutes and want to experiment with ambient guitar.
- I have an unfinished electro track and cannot decide how to arrange it.

The musician should be able to begin with little or no typing.

### AI experiment generation

Generate one practical experiment at a time based on session configuration, current context and studio inventory.

Use validated, structured model responses, with the following fields where relevant:

- Title and short creative concept.
- Estimated duration.
- Instruments and effects required.
- Ordered implementation steps.
- Suggested settings, signal chains or routing when appropriate to the specificity setting.
- A creative constraint.
- A simple completion condition.
- Optional working title for the resulting music.

Experiments should be actionable, technically credible, proportional to the time available and appropriate for the equipment the musician actually has. Distinguish suggested starting values from verified technical facts. If uncertain about exact DAW or plugin functionality, acknowledge uncertainty rather than inventing controls.

Provide actions to generate an experiment, suggest an alternative, simplify, make more experimental, save and mark as completed. Offer a short follow-up field so the musician can describe what happened and request the next useful action without losing the session context.

Keep the interface centred on the experiment rather than a conventional chat feed. Do not automatically produce multiple competing suggestions or interrupt an ongoing session.

Handle loading, validation failures, missing credentials, provider errors and retries without losing the current experiment. Never label simulated responses as real AI output.

## 4. MVP scope — Creative Constraint Cards

The card drawer must be accessible throughout the application and independent of the current experiment.

Implement two modes:

### Classic

Ship a local deck of at least 60 original creative prompts, internally categorised as Perspective, Limitation, Technique, Decay or Distance. Do not reproduce the published Oblique Strategies deck.

Examples of the desired approach:

- Give the least interesting element the greatest responsibility.
- Create a sense of distance without using reverb.
- Preserve the accident.
- Remove something that has been present from the beginning.
- Allow the consequence to outlive its cause.
- Make the next section using only existing material.

Support drawing another card without immediate repetition, and favouriting cards. The classic deck must function without an internet connection or AI credentials when the application is running locally.

### Contextual

Use the shared AI service to generate a short provocation based on the session's mode, context, creative parameters and inventory.

Show the card alone first. Provide an optional Reveal Technique action to request practical ways to interpret it within Logic Pro. Where no session exists, allow a generic card or interpretation.

Do not force an explanation. Ambiguity is part of the creative experience.

Provide an in-app keyboard shortcut to draw a card, without interfering with text inputs. System-wide shortcuts belong to the desktop phase.

Drawing, dismissing or saving a card must not reset or replace the active experiment.

## 5. MVP scope — Studio inventory

Provide a basic editable local inventory of the DAW, software instruments, effects and hardware.

Seed it with an editable example reflecting the initial user's setup:

- DAW: Logic Pro.
- Stock instruments: Alchemy, Retro Synth, Sampler, Quick Sampler, Sample Alchemy.
- Additional instrument: CineScapes.
- Effects: Logic Pro stock effects and Sol granular delay.
- Hardware: Fender Stratocaster, MIDI keyboard, audio interface.

Allow selecting stock-only recommendations or all available plugins, with an independent option for physical instruments.

Include the inventory and its restrictions in model requests. Do not recommend buying new plugins as the default solution to a creative problem.

Keep the inventory simple; do not build a plugin scanner, automated catalogue or plugin manual database.

## 6. MVP scope — Personal library and session continuity

Persist user preferences, the active session, saved experiments, favourite cards, completion status and short user-authored session notes locally.

Provide a small searchable library, with basic filtering by creative mode and musical territory. Do not build a sophisticated knowledge management system.

The user must be able to close or refresh the app, return to their session and revisit previously useful experiments.

This is the foundation for future personal creative memory, not a requirement for intelligent recommendation algorithms today. Avoid storing secrets in browser storage.

## 7. Design direction

The selected direction is a hybrid of understated studio equipment and tactile paper cards. Studio Companion is the primary product. AGENTS.md holds the canonical visual rules; the earlier application-wide paper-card treatment is superseded.

- Use a dark canvas (`#161615`) and studio surface (`#202321`), warm primary text (`#F4F1EA`) and readable secondary text (`#D8D3C8`) for session configuration, structured experiments, technical detail, inventory and library.
- Reserve paper (`#F4F1EA`), ink (`#141413`), subtle bundled grain, `#D8D3C8` edges and 4px corners for Creative Constraint Cards. Their landscape `5 / 3.5` proportions may grow for content, narrow windows and zoom; these proportions never constrain experiments/forms.
- Keep four accessible workspaces: Studio, Cards, Library and Studio Setup. Studio is the default/resumable workspace. Use compact utility/workspace controls without a permanent sidebar, dashboard grid, promotional hero or decorative footer.
- Prioritise one working column alongside Logic. Future session controls can collapse into an editable summary; instructions have readable body text and natural scrolling, with technical details near the relevant steps.
- Cards have a dedicated view and an on-demand drawer, independent of the current experiment. Drawing/dismissing must preserve the workspace and its state. Keep pins/favourite cards distinct from saved experiments.
- Use readable local sans-serif body/form text, restrained local serif card prompts and small monospace metadata. Keep pointer targets, focus indication and text enlargement usable; 11px metadata is not the universal text scale.
- International orange (`#D94E28`) marks primary triggers or card indices. No small orange text, remote assets, gradients, glows, fake audio displays or ornamental controls.
- Mechanical card-deal movement occurs only on deliberate draws and respects reduced motion. Scope unmodified card shortcuts to the focused card surface, preserving typing and native keyboard behaviour.
- Specialised creative modes reuse Studio's structure. Future feature controls appear only when functional; no simulated AI content fills the shell.

No notifications, streaks, productivity scores, social feeds or unsolicited AI commentary. Visual references to Studio Note or other controls do not authorise implementing them before their checkpoint.

## 8. MVP acceptance criteria

A real user can:

- Configure a 30-minute ambient sound-design session with equipment restrictions.
- Generate an actionable experiment through a real LLM integration when credentials are configured.
- Change creative mode or parameters and receive appropriately different suggestions.
- Request alternatives, simplify an experiment and continue using session context.
- Draw a classic or contextual card without interrupting the experiment.
- Request a technical interpretation when desired.
- Save and revisit experiments, favourite cards and session notes after refresh.
- Edit the studio inventory.
- Use the classic deck, inventory and existing library without any AI API calls or external network access while the local app is available.

Automated tests cover card selection, storage, response validation, error paths and the main workflow. Test the live provider manually when credentials are available; report it as unverified when they are not. Provide environment variable examples and clear setup instructions.

## 10. Explicit non-goals

Do not implement:

- Audio upload, stem analysis, waveform analysis or automated mix assessment.
- Automatic generation, editing or processing of music or audio.
- MIDI generation or direct DAW integration, control surfaces, Audio Units or fragile automation.
- A plugin marketplace or automated plugin discovery.
- Accounts, authentication, payment systems, cloud synchronisation or community infrastructure.
- Automated creative scores, engagement metrics or productivity tracking.
- Unrequested feature expansion or speculative infrastructure.

Interference sits alongside Logic rather than attempting to control it.

## 12. Product principles

The musician makes the music. AI provides direction, not replacement.
Constraints are invitations, not rules that must be obeyed.
Technical specificity is optional. Uncertainty must be acknowledged.
New features must reduce friction or demonstrate creative value in actual use.
The application should encourage the user to return to their DAW as soon as possible.

Start by inspecting the repository, establishing the required documentation, and completing Checkpoint 1. Do not implement future phases until explicitly requested.
