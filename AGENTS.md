# Working on Interference

[SPEC.md](SPEC.md) defines the MVP. [IMPLEMENTATION.md](IMPLEMENTATION.md) records the working app and the next agreed development task. Discuss feature ideas from [ROADMAP.md](ROADMAP.md) before turning them into work.

## Product and engineering

- Interference helps musicians make their own music alongside Logic Pro. Prioritise practical suggestions, original creative constraints and short interactions. Acknowledge uncertainty about specific DAW or plugin behaviour.
- Discuss meaningful architecture and product choices with the owner before implementing them. Keep increments small, leave a runnable app and expose only working controls. Keep the framework migration and conversational integration in separate tasks.
- Write readable TypeScript with plain object types, named intermediate values and straightforward checks. Reuse existing code and native browser behaviour where practical.
- Preserve stable card IDs and compatibility with the versioned pin record. Keep browser storage free of secrets. OpenAI calls and credentials belong on the server. Discuss conversation retention before persisting or logging studio content.
- Keep audio processing or analysis, music and MIDI generation, DAW automation and speculative infrastructure outside the product scope. Use original card prompts and avoid reproducing published Oblique Strategies cards.

## Design and accessibility

- Make Studio the primary workspace. Use compact workspace controls and a single working column suitable for a narrow window beside Logic. Let conversations and instructions scroll naturally. Use a canvas of `#161615`, studio surfaces of `#202321`, primary text of `#F4F1EA` and muted text or dividers of `#D8D3C8`.
- Reserve the paper treatment for cards in the dedicated view or on-demand drawer. Use `#F4F1EA` paper, `#141413` ink, a `1px` `#D8D3C8` edge, `4px` corners and subtle bundled grain. Aim for a landscape ratio of `5 / 3.5` that can grow for long prompts, narrow windows or zoom.
- Use `#D94E28` for the primary trigger or card index marker. Use local sans-serif for studio text, local serif for card prompts and small monospace for short labels. Keep targets practical and focus visible. Avoid decorative dashboards, fake audio displays, remote assets and ambient animation.
- Keep card and pin state independent of Studio. Opening the temporary drawer preserves the workspace and scroll position. Dismissal restores focus. Keep pins in a dismissible tray.
- Scope unmodified card shortcuts to the focused card and preserve native controls and typing. Animate only deliberate draws and respect reduced motion.

## Git workflow

Branch from `main` using `feat/`, `fix/` or `chore/`. Keep changes focused and use the [PR template](.github/pull_request_template.md) for a pull request targeting `main`. Leave merging to the repository owner.
