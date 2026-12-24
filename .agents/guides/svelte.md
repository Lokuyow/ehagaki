# Svelte and UI conventions

Read when changing Svelte components, hooks, stores, UI, styles, or localization. Repository-wide responsibility, safety, and compatibility rules remain in [AGENTS.md](../../AGENTS.md).

## Components and presentation

- Use runes, `interface Props` with `$props()`, and `Snippet` for new or modified child-content APIs.
- Reuse shared components and bits-ui primitives. Standard dialogs use `DialogWrapper.svelte`; confirmation/nested dialogs retain their appropriate bits-ui pattern. App-level visibility belongs in `dialogStore.svelte.ts`, local interaction state with its component.
- Preserve accessibility, keyboard behavior, and focus management. Do not suppress focus to conceal a viewport/focus defect.
- Localize user-visible text with svelte-i18n (`{$_('translation_key')}` in templates).
- Keep the angular visual style: avoid large rounding and curved decorations, use `--radius` from `src/app.css` for corners, and keep accent lines straight rather than bending them around a rounded corner. Avatars and the reaction, repost, and zap chips that contain them use it too. Circular icon buttons and small count badges are the exceptions. Do not restyle existing UI outside the task's scope only to apply this.
- The composer is drawn as one flat Japanese postcard: the mascot stamp, the red postal-code frames, and the writing area sit on the same `--surface-editor` paper. Do not give the header its own background or add shadows and glows to it.
- Use the motion tokens in `src/app.css` (`--motion-enter` / `--motion-fast` / `--motion-base` / `--motion-slow`, `--ease-enter` / `--ease-out` / `--ease-spring`). They become 0ms under `prefers-reduced-motion`; add an explicit reduced-motion rule for a fixed duration or a hover offset. Tie motion to a state change or an operation instead of looping it while idle.
- Show a dialog, panel, page, or menu opaque and readable from its first frame, and move only its position or clip with `--motion-enter`; do not fade its content in. Run the pressed control's own feedback (`--motion-base`) at the same time instead of before it. Panels above the footer slide as one sheet, and the history and notification lists are measured while that slide runs: compare positions within the panel (against the list container or `.dialog`), never screen coordinates kept from an earlier moment.
- In a confirmation, put the subject first in the visible `ConfirmDialog` title and name the action on the confirm button ("削除して保存", not "OK"). State what will happen instead of asking "しますか？". Put cancel on the left and the confirming action on the right, in forms too. Separate floating surfaces with a border instead of a shadow.
- Reusable icons belong in `public/icons/` and use the existing CSS mask pattern. Document runtime URLs use `import.meta.env.BASE_URL`; preserve GitHub Pages/Vercel base paths. For runtime-specific asset resolution, use the [embed runtime Skill](../skills/ehagaki-embed-runtime/SKILL.md).

## Reactive state and lifecycle

- Stores use `.svelte.ts`, direct module imports, and runes. Do not restore barrel compatibility layers such as `appStore.svelte.ts`; use `svelte/store` for new state only for a justified external API requirement.
- Expose explicit store transitions. Start reactive coordination in the owning component/hook and I/O, auth restoration, subscriptions, and service initialization in the owning controller/bootstrap/service. Avoid `$effect` in stores; calling a service from a store does not justify moving lifecycle orchestration there.
- Follow neighboring state shapes, keep service references non-reactive where that is the existing pattern, and preserve out-of-scope store behavior without turning exceptions into new defaults.
