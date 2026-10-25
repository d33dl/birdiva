<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# UI kit rules

**Build the UI from the Storybook kit. Do not hand-roll components.**

The kit is `src/components/ui/`. A component is part of the kit only if it has a
story in `src/stories/`. If it is not in Storybook, it is not in the kit.

## Before writing any UI

1. Look in `src/components/ui/` and in Storybook (`npm run storybook`) for an
   existing component. `COMPONENTS.md` documents props for most of them.
2. Reuse it. Compose kit components rather than restyling or copying them.
3. Only if nothing fits, add a new component **to `src/components/ui/`**, with a
   story in `src/stories/<Name>.stories.tsx` covering its states. Never define a
   reusable control inside a feature folder.

## Hard rules

- **No raw interactive elements in feature code.** `<button>`, `<input>`,
  `<textarea>` and `<select>` belong in `src/components/ui/` only. Feature code
  uses `<Button>`, `<GoogleButton>`, `<Input>`, `<Textarea>`, `<Select>`,
  `<Checkbox>`, `<Radio>`, `<Dropzone>`.
- **Every kit component has a story.** No story, no kit membership.
- **Design tokens, not literals.** Use the CSS variables and the documented
  palette (`#2e2a41` text, `#7e7c8b` muted, `#7b61ff` accent, `#e9e5ff` borders,
  `#fbfaff` / `#f4f2ff` surfaces). Shared visual CSS lives in the UI kit block of
  `globals.css`; feature CSS composes, it does not restyle.

## Enforcement

- `npm run check:ui-kit` — fails on a kit component without a story, or a raw
  control in feature code. **`npm run build` runs this first**, so violations
  cannot ship.
- ESLint warns on raw `<button>` / `<input>` / `<textarea>` / `<select>` in
  `src/app/**` and `src/components/**` outside the kit.
- Existing pre-kit code still trips these warnings. Fix files as you touch them;
  do not add to the backlog.
