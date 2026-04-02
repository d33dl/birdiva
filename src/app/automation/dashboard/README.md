# Dashboard — Backend Integration Guide

This page lives at `/automation/dashboard` and shows a user's automation campaign performance.
All data is currently mocked. Replace the mock imports with real API calls as described below.

---

## Endpoints needed

### 1. `GET /api/automation/campaigns`

Populates the campaign selector dropdown.

**Auth:** bearer token (user session)
**Query params:** none
**Response:** `Campaign[]`

```ts
[
  { id: "c1", name: "Q1 SaaS Outreach" },
  { id: "c2", name: "Enterprise Decision Makers" }
]
```

| Field | Type | Notes |
|---|---|---|
| `id` | `string` | Used as the value sent in the dashboard query param |
| `name` | `string` | Displayed in the dropdown |

---

### 2. `GET /api/automation/dashboard`

Main data endpoint. Called whenever the user changes the campaign or date range.

**Auth:** bearer token (user session)
**Query params:**

| Param | Type | Required | Notes |
|---|---|---|---|
| `campaignId` | `string` | No | Omit to aggregate across all campaigns |
| `from` | `string` | Yes | ISO 8601 date — e.g. `"2026-02-23"` |
| `to` | `string` | Yes | ISO 8601 date — e.g. `"2026-03-25"` |

**Response:** `DashboardData`

```ts
{
  totalStats: {
    connectionsSent: 4569,
    connectionsAccepted: 1994,
    connectionsAcceptedRate: 0.437,   // fraction, not percent — 0.437 renders as "43.7%"
    messagesSent: 5986,
    messagesReplied: 2434,
    messagesRepliedRate: 0.406
  },
  chartData: [
    {
      week: "Jan 6",            // x-axis label, displayed as-is
      connectionsSent: 480,
      connectionsAccepted: 198,
      messagesSent: 620,
      messagesReplied: 241
    }
    // ... one entry per week, ordered oldest → newest
  ],
  senders: [
    {
      id: "s1",
      name: "Alexandra Johnson",        // LinkedIn first + last name
      avatarUrl: "https://...",         // LinkedIn profile photo URL — null if unavailable
      campaignName: "Q1 SaaS Outreach", // name of the campaign this sender runs
      health: "healthy",                // see health values below
      stats: {
        connectionsSent: 1376,
        connectionsAccepted: 602,
        connectionsAcceptedRate: 0.437,
        messagesSent: 1580,
        messagesReplied: 641,
        messagesRepliedRate: 0.406
      }
    }
  ]
}
```

---

## Field reference

### `health` values

Set by Birdiva's account health detection engine. The UI renders a colour-coded badge.

| Value | Badge colour | Meaning |
|---|---|---|
| `"healthy"` | Green | Account operating normally |
| `"shadow-ban"` | Yellow | LinkedIn is suppressing the account's reach |
| `"restricted"` | Pink/red | Account has been temporarily restricted |
| `"banned"` | Dark / black | Account has been permanently banned |

### Rate fields

`connectionsAcceptedRate` and `messagesRepliedRate` must be **fractions between 0 and 1**, not percentages.
The UI multiplies by 100 and formats them (e.g. `0.437` → `"43.7%"`).

### `chartData`

- One entry per week, **ordered oldest → newest**.
- The `week` string is used directly as the x-axis label — format it server-side (e.g. `"Jan 6"`, `"Jan 13"`).
- Number of data points should match the selected date range (8 points for 60 days, etc.).
- When `campaignId` is provided, return data scoped to that campaign only.

### `avatarUrl`

- Should be the user's LinkedIn profile photo URL.
- Send `null` if unavailable — the UI falls back to initials.

---

## Where to plug in the API calls

**File:** `src/app/automation/dashboard/page.tsx`

Find the two `// API:` comments and replace the mock imports with `useSWR` / `react-query` calls:

```ts
// Replace this:
import { MOCK_CAMPAIGNS, MOCK_DASHBOARD_DATA, getMockDataForCampaign } from '@/lib/mock-data/dashboard'

// With real fetches, e.g.:
const { data: campaigns } = useSWR('/api/automation/campaigns', fetcher)
const { data } = useSWR(
  `/api/automation/dashboard?campaignId=${selectedCampaignId}&from=${from}&to=${to}`,
  fetcher
)
```

The `isEmpty` flag on line ~95 should be derived from the response:
```ts
const isEmpty = !data || data.senders.length === 0
```

---

## TypeScript types

All types are defined in `src/types/dashboard.ts`:

- `Campaign` — campaign selector item
- `DashboardData` — full dashboard response
- `SenderRow` — one row in the sender table
- `SenderStats` — shared stats shape (used for both totals and per-sender rows)
- `WeeklyChartPoint` — one data point on the area chart
- `HealthStatus` — union type for the four health values
