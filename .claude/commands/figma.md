# /figma — Pull from Figma and iterate to pixel-perfect

Fetch design context from the local Figma MCP server, extract exact specs,
implement/update the component, screenshot it, compare, and fix until it matches.

## Usage

```
/figma <node-id-or-component-name> [target-file]
```

Examples:
- `/figma 1368:245` — fetch by node ID
- `/figma sidebar` — search for frame named "sidebar"
- `/figma 1376:439 src/components/ui/NavHeader.tsx` — fetch + update specific file

---

## Step 1 — Initialize MCP session

The Figma Local MCP server runs at `http://127.0.0.1:3845/mcp` and uses JSON-RPC 2.0 over HTTP+SSE.

```bash
# Initialize — grab mcp-session-id from response header
curl -s -D - -X POST http://127.0.0.1:3845/mcp \
  -H "Accept: application/json, text/event-stream" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"claude","version":"1.0"}}}'
```

Save the `mcp-session-id` header value. All subsequent calls must include it.

---

## Step 2 — Discover node IDs (if unknown)

```bash
# Get file metadata — lists pages and top-level frames
curl -s -X POST http://127.0.0.1:3845/mcp \
  -H "Accept: application/json, text/event-stream" \
  -H "Content-Type: application/json" \
  -H "mcp-session-id: <SESSION_ID>" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"get_metadata","arguments":{}}}'

# Get children of a specific frame
# ... same but with "nodeId": "<id>" in arguments
```

Key pages in this project:
- `"tier 1 components"` — basic UI primitives (buttons, inputs, selectors, checkboxes…)
- `"tier 2 components"` — complex components (sidebar, chat, folder nav…)

Known node IDs:
| Component | Node ID |
|---|---|
| folder-navigation-items | 1368:245 |
| message-with-avatar | 1368:296 |
| message-bubble | 1368:304 |
| chat-composer | 1375:1217 |
| sidebar-navigation | 1376:471 |
| lower-menu | 1376:1039 |
| selectors/dropdown | 1376:768 |
| desk-header | 1376:439 |
| mob-header | 1376:457 |

---

## Step 3 — Fetch full design context

Always use `forceCode: true`. This returns the full React + Tailwind JSX regardless of output size.

```bash
curl -s -X POST http://127.0.0.1:3845/mcp \
  -H "Accept: application/json, text/event-stream" \
  -H "Content-Type: application/json" \
  -H "mcp-session-id: <SESSION_ID>" \
  -d '{
    "jsonrpc": "2.0",
    "id": 3,
    "method": "tools/call",
    "params": {
      "name": "get_design_context",
      "arguments": {
        "nodeId": "<NODE_ID>",
        "forceCode": true
      }
    }
  }'
```

**Output is often 50–100KB.** Save it to a file, then read in 150-line chunks:

```
Read file at offset 0 limit 150
Read file at offset 150 limit 150
... etc
```

---

## Step 4 — Extract specs from Tailwind bracket notation

The output is JSX with all values embedded in Tailwind classes. CSS values live inside brackets and `var()` fallbacks:

```jsx
// Padding, size, radius
className="h-[36px] w-[226px] pl-0 pr-[var(--spacing-l,16px)]"
//          ↑ height   ↑ width  ↑ 0px (--spacing/no-spacing = 0)   ↑ 16px

// Color — Figma outputs slash-named vars like --ui-colors/button/primary
// Extract the fallback hex value and use it directly in the component:
className="bg-[#7b61ff] text-[#2e2a41]"
//          ↑ #7b61ff (from var fallback)  ↑ literal

// Typography
className="text-[13px] leading-[20px] font-['Commissioner:Regular',sans-serif] font-normal"
//          ↑ 13px      ↑ 20px         ↑ font family                             ↑ weight

// Shadow
className="shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
```

**Design tokens used in this project:**

| Token | Value |
|---|---|
| `--ui-colors/button/primary` | `#7b61ff` |
| `--ui-colors/button/secondary` | `#e9e5ff` |
| `--ui-colors/button/tertiary` | `#f4f2ff` |
| `--ui-colors/button/inverted` | `white` |
| `--ui-colors/button/inverted-hover` | `#fbfaff` |
| `--ui-colors/text/primary` | `#2e2a41` |
| `--ui-colors/text/placeholder` | `#7e7c8b` |
| `--ui-colors/text/link` | `#7b61ff` |
| `--ui-colors/text/inverted` | `white` |
| `--ui-colors/text/error` | `#ff6f9a` |
| `--ui-colors/border/divider` | `#f4f2ff` |
| `--ui-colors/border/secondary` | `#e9e5ff` |
| `--ui-colors/border/focus` | `#7b61ff` |
| `--spacing/xs` | `4px` |
| `--spacing/s` | `8px` |
| `--spacing/m` | `12px` |
| `--spacing/l` | `16px` |
| `--spacing/xl` | `20px` |
| `--spacing/xxl` | `24px` |
| `--spacing/xxxl` | `32px` |
| `--spacing/no-spacing` | `0px` |

---

## Step 5 — Implement the component

Rules for translating Figma JSX → project component:

1. **Use inline `style={}` for dynamic or unusual values** — Tailwind JIT may not compile arbitrary bracket classes from new files on the fly. Safe to use for one-off values.
2. **Replace SVG `<img>` assets with Material Symbols icons** — Figma renders icons as SVG files; in this project use `<Icon name="..." size={N} />` instead. Map icon names from the Figma `data-name` attribute.
3. **`rounded-[16777200px]` = fully round** — Figma's way of writing `border-radius: 50%` / `rounded-full`.
4. **`content-stretch` is a Figma-generated class** — ignore it, it has no effect.
5. **`font-['Commissioner:Bold',sans-serif]`** — use `fontWeight: 700` / `font-bold` instead.
6. **Fixed widths from Figma are intentional** — do not replace `w-[226px]` with `w-full`.

---

## Step 6 — Screenshot and compare

```bash
# Screenshot Storybook story
node -e "
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('http://localhost:6006/iframe.html?id=<STORY_ID>&viewMode=story');
  await p.waitForTimeout(4000);
  await p.screenshot({ path: '/tmp/<name>.png' });
  await b.close();
})();
"

# Screenshot Figma node
curl -s -X POST http://127.0.0.1:3845/mcp \
  -H "Accept: application/json, text/event-stream" \
  -H "Content-Type: application/json" \
  -H "mcp-session-id: <SESSION_ID>" \
  -d '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_screenshot","arguments":{"nodeId":"<NODE_ID>"}}}'
```

Storybook story ID format: `design-system-<componentname>--<storyname>` (all lowercase, hyphens).

---

## Step 7 — Fix and repeat

Compare screenshots visually. Common mismatches and their fixes:

| Problem | Likely cause | Fix |
|---|---|---|
| Wrong padding | Copied wrong depth/variant from Figma | Re-read the specific variant's className |
| Text too large/small | File item vs folder item text class | Check if `isFile` branch uses different size |
| Icon is wrong shape | Used `expand_more` instead of `arrow_drop_down` etc | Check `data-name` attribute on icon wrapper |
| Gap not rendering | Tailwind JIT didn't compile the class | Use `style={{ gap: N }}` inline |
| Component too wide/narrow | Forgot `shrink-0` or wrong width variant | Check which prop combination gives that width |
| Rounded corners wrong | `rounded-[Npx]` vs `rounded-full` | Check Figma's exact border-radius value |

Repeat Step 6–7 until the screenshot matches Figma.
