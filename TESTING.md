# Testing Guide

## Stack

| Layer | Tool | When it runs |
|---|---|---|
| Unit tests | Vitest (Node env) | `npm test` — pure functions, no DOM |
| Component / interaction | Storybook + Vitest + Playwright | `npm test` — real browser (Chromium headless) |
| Visual / smoke | Storybook stories | Every story auto-becomes a smoke test |

## Running tests

```bash
npm test               # run all (unit + storybook)
npm run test:unit      # unit tests only
npm run test:storybook # storybook / interaction tests only
npm run test:watch     # watch mode (unit tests)
```

## Project structure

```
src/
  __tests__/           ← unit tests (pure functions, no DOM)
    table-primitives.test.ts
    avatar-initials.test.ts
  stories/             ← Storybook stories + interaction tests (play functions)
    Toggle.stories.tsx
    TablePrimitives.stories.tsx
    Automation.stories.tsx
    Dashboard.stories.tsx
    ...
```

## Two test tiers

### 1. Unit tests (`src/__tests__/`)

For pure functions: formatters, utilities, logic that doesn't need the DOM.

- Run in Node environment — fast, no browser needed.
- Use `vitest` APIs: `describe`, `it`, `expect`.
- Import with `@/` alias (e.g. `@/components/ui/TablePrimitives`).

Example:
```ts
import { describe, it, expect } from 'vitest'
import { formatRate } from '@/components/ui/TablePrimitives'

describe('formatRate', () => {
    it('formats whole percentages without decimal', () => {
        expect(formatRate(0.20)).toBe('20%')
    })
})
```

### 2. Storybook interaction tests (`src/stories/*.stories.tsx`)

For component behaviour: rendering, clicks, state changes.

- Run in real Chromium via Playwright — no jsdom approximations.
- Add a `play` function to any story; it becomes an automated test.
- Import `expect`, `userEvent`, `within` from `storybook/test`.

Example:
```tsx
import { expect, userEvent, within } from 'storybook/test'

export const ClickToToggle: Story = {
    args: { label: 'Toggle me' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        const checkbox = canvas.getByRole('switch')
        await expect(checkbox).not.toBeChecked()
        await userEvent.click(checkbox)
        await expect(checkbox).toBeChecked()
    },
}
```

## TDD workflow for new features

1. **Write the story first** — define what the component should look like and how it should behave.
2. **Add a `play` function** — codify the expected interactions before the component exists.
3. **Run `npm test`** — tests fail (red).
4. **Build the component** — make the tests pass (green).
5. **Refactor** — keep tests green.

For pure utility functions: write the unit test in `src/__tests__/` first, then implement.

## Naming conventions

| Type | File pattern | Example |
|---|---|---|
| Unit test | `src/__tests__/<topic>.test.ts` | `table-primitives.test.ts` |
| Story smoke | `src/stories/<Component>.stories.tsx` | `Toggle.stories.tsx` |
| Story interaction | Same file, story name starts with `Interaction:` | `Interaction: click toggles state` |

## What to test

**Unit tests** — test these as pure functions:
- Number formatters (`formatRate`)
- Colour threshold logic (badge green/yellow)
- String utilities (initials extraction)
- Sort comparators

**Storybook play tests** — test these in the browser:
- Toggle click behaviour
- Table sort interactions
- Form input/validation
- Navigation state changes

**Do not test** (test via Storybook smoke only):
- Static rendering of design tokens
- CSS/visual output (use Chromatic for that)
- Third-party library behaviour
