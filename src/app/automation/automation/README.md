# Campaign List — Backend Integration Guide

This page lives at `/automation/automation` and lists all automation campaigns for the user.
All data is currently mocked. Replace the mock imports with real API calls as described below.

---

## Endpoints needed

### 1. `GET /api/automation/campaigns/list`

Returns all campaigns for the authenticated user.

**Auth:** bearer token (user session)
**Query params:** none
**Response:** `CampaignRow[]`

```ts
[
  {
    id: "c1",
    name: "Q1 SaaS Outreach",
    active: true,
    senders: [
      { id: "s1", name: "Alexandra Johnson", avatarUrl: "https://..." }
    ],
    tags: [
      { id: "t1", label: "US" },
      { id: "t2", label: "SaaS" }
    ],
    connectionStats: {
      sent: 412,
      connected: 198,
      conversionRate: 0.48    // fraction 0–1, e.g. 0.48 → "48%"
    },
    messagingStats: {
      sent: 198,
      replied: 82,
      conversionRate: 0.41
    },
    contactStats: {
      inProgress: 120,
      done: 198,
      failed: 14
    }
  }
]
```

---

### 2. `PATCH /api/automation/campaigns/:id`

Toggles a campaign on or off. Called immediately when the user flips the toggle in the table (optimistic update — the UI updates instantly, then syncs).

**Auth:** bearer token (user session)
**URL param:** `id` — the campaign's `id`
**Body:** `{ active: boolean }`
**Response:** `204 No Content` (or updated `CampaignRow`)

---

## Field reference

### `conversionRate`

Must be a **fraction between 0 and 1**, not a percentage.
- The UI multiplies by 100 and formats it (e.g. `0.48` → `"48%"`).
- Badge colour: green (`rgba(65,219,182,0.1)`) if `conversionRate ≥ 0.20`, yellow (`rgba(255,206,111,0.1)`) if `< 0.20`.

### `senders`

- `avatarUrl` should be the sender's LinkedIn profile photo URL.
- Send `null` if unavailable — the UI falls back to initials.
- Multiple senders are displayed as overlapping avatar circles.

### `tags`

- Displayed as small pill badges in the Tags column.
- `label` is shown as-is; `id` is used as the React key.

### `active`

- `true` = toggle ON (green), campaign is running.
- `false` = toggle OFF, campaign is paused.

---

## Where to plug in the API calls

**File:** `src/app/automation/automation/page.tsx`

Find the `// API:` comment and replace the mock import:

```ts
// Replace this:
import { MOCK_CAMPAIGNS_LIST } from '@/lib/mock-data/campaigns'
// ...
<CampaignTable campaigns={MOCK_CAMPAIGNS_LIST} />

// With:
const { data: campaigns = [] } = useSWR('/api/automation/campaigns/list', fetcher)
// ...
<CampaignTable campaigns={campaigns} />
```

**File:** `src/components/automation/CampaignTable.tsx`

Find the `toggleActive` function and add the API call alongside the optimistic update:

```ts
async function toggleActive(id: string) {
    // Optimistic update
    setRows(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r))
    // API sync
    await fetch(`/api/automation/campaigns/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ active: !rows.find(r => r.id === id)?.active }),
        headers: { 'Content-Type': 'application/json' },
    })
}
```

---

## TypeScript types

All types are defined in `src/types/campaigns.ts`:

- `CampaignRow` — one row in the campaign list
- `CampaignSender` — sender with avatar
- `CampaignTag` — tag pill
- `ConnectionStats` — sent / connected / conversionRate
- `MessagingStats` — sent / replied / conversionRate
- `ContactStats` — inProgress / done / failed
