# /check-ui-kit — Audit for reusable components before creating new ones

Before writing any new UI component or inline style block, search the existing UI kit and shared primitives for a reusable equivalent.

## Step 1 — Search existing components

Run these searches before writing anything new:

```bash
# Find all exported UI primitives
grep -r "^export function\|^export const" src/components/ui/ --include="*.tsx" -l

# Find all exported automation/dashboard components
grep -r "^export function\|^export const" src/components/automation/ src/components/dashboard/ --include="*.tsx" -l
```

## Step 2 — Known reusable primitives (always check these first)

### `src/components/ui/TablePrimitives.tsx`
| Export | Use for |
|---|---|
| `TABLE_ROW_HEIGHT` | All table row heights (56px) |
| `TABLE_BORDER` | All table borders (`1px solid #e9e5ff`) |
| `TableNum` | Numeric cells in tables |
| `TableTagPill` | Tag/label pills in any table |
| `TableScoreBadge` | Green tint score badges — same `rgba(65,219,182,0.1)` style as `TableRateBadge` |
| `TableRateBadge` | Green/yellow percentage rate badges |
| `formatRate` | Format a 0–1 rate as percentage string |

### `src/components/ui/`
Scan all files. Key ones:
- `Button.tsx` — primary / secondary / tertiary / ghost variants
- `Input.tsx` — labeled text input with size variants
- `Icon.tsx` — Material Symbols icon wrapper
- `Avatar.tsx` — initials or image avatar, sm/md/lg sizes
- `Drawer.tsx` — right-side slide-in drawer (464px wide)
- `Toggle.tsx` — on/off toggle
- `Tooltip.tsx` — hover tooltip
- `Toast.tsx` — success/error/info notifications
- `Select.tsx` / `ListItem.tsx` — dropdown selects
- `Sidebar.tsx` — main app navigation sidebar

## Step 3 — Design tokens (use CSS vars, not hardcoded values)

| Token | Value |
|---|---|
| `var(--text-caption-lg-size/lh)` | Body/cell text size and line-height |
| `var(--text-caption-sm-size)` | Small label text |
| `var(--text-body-default-size/lh)` | Standard body text |
| `var(--text-h3-size/weight/lh)` | Page/section headings |
| `#2e2a41` | Primary text |
| `#7e7c8b` | Muted/secondary text |
| `#7b61ff` | Primary accent (purple) |
| `#41dbb6` | Success/complete (green) |
| `#e9e5ff` | Table borders |
| `#fbfaff` | Tag/pill background |
| `#f4f2ff` | Score badge / light purple background |

## Step 4 — If no match found

Only then define a new component. Add it to `TablePrimitives.tsx` (table-related) or a new file in `src/components/ui/` so it can be reused project-wide.

## Step 5 — Update existing callers

When a new shared primitive is extracted, update all existing inline duplicates to use it (grep for the old style and replace).
