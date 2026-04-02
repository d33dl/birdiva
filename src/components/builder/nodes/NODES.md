# Builder Node System

## 1. Overview

The campaign builder uses a React Flow canvas to let users visually assemble a LinkedIn automation workflow. Each node on the canvas represents either a setup step (configuring who to message and from which accounts) or an action step (what the automation actually does per contact). When the user finishes and clicks "Finish", the canvas graph is serialised into a `CampaignWorkflow` object (see `src/lib/builder/workflow.ts`) and sent to the backend for execution.

The backend processes the workflow contact-by-contact: for each contact in the campaign's list it walks the graph starting from the first action step, executing each step in order, branching on condition outcomes, and pausing for configured delays.

---

## 2. Node Types Reference

### `small` — SmallNode

**Purpose:** Lightweight single-line pill nodes used for Start, Delay, and setup actions (Add contact list, Assign senders).

**Data shape (`SmallNodeData`):**
```ts
interface SmallNodeData {
  label: string
  isStart?: boolean       // true → no incoming target handle
  setupIcon?: string      // Material Symbols icon; renders node in "setup" style
  drawerType?: BuilderDrawerType  // which drawer to open on click
  hideAddButton?: boolean // true → suppresses the + button below the node
}
```

**Canvas behaviour:**
- Has one outgoing source handle at the bottom.
- Has one incoming target handle at the top (unless `isStart: true`).
- The `+` button below opens a `NodePicker` filtered to `fromSmallNode` rules.
- Clicking a setup-style node (with `setupIcon` + `drawerType`) opens a side drawer.

**When to use:** Start node, Delay steps, and the two setup nodes (Add contact list, Assign senders) that configure campaign-level settings rather than per-contact actions.

---

### `action` — ActionNode

**Purpose:** Large card node representing a per-contact automation action (Connection request, Send message, Send me notification, End automation).

**Data shape (`ActionNodeData`):**
```ts
interface ActionNodeData {
  icon: string              // Material Symbols icon name
  title: string
  delay?: string            // e.g. "1 min", "12 min" — delay before this action runs
  placeholder?: string      // for Send message: the message body
  stats?: ActionNodeStat[]  // runtime stats shown in the card
  conditions?: ActionNodeCondition[]  // outgoing condition handles
  isFirst?: boolean         // true → no incoming target handle
}

interface ActionNodeCondition {
  id: string          // used as the React Flow Handle id
  semantic?: string   // used for picker filtering (e.g. 'connected', 'not-connected')
  label: string
  iconName: string    // icon shown in the condition pill
  iconColor: string   // colour of that icon
}
```

**Canvas behaviour:**
- Renders a title row, optional message area, delay line, and stats table.
- Each condition in `conditions` renders as a labelled pill at the bottom with its own outgoing handle and `+` button.
- The `+` button is hidden when `getFilteredOptions({ conditionSemantic })` returns an empty list (terminal conditions).
- When `+` is clicked the picker is filtered by the condition's semantic key.

**When to use:** Any step that the automation executes against a contact.

---

### `sender-profile` — SenderProfileNode

**Purpose:** Setup node for assigning LinkedIn sender accounts to the campaign. Canvas-only; not serialised into workflow steps.

---

### `contact-list` — ContactListNode

**Purpose:** Setup node for linking a contact list to the campaign. Canvas-only; not serialised into workflow steps.

---

## 3. Connection Rules

The picker that appears when the user clicks `+` enforces which node types can follow which condition. Below is the full allowed-list table.

| Source condition semantic | Allowed next nodes |
|---|---|
| `connected` | Send message, Add delay, Send notification, End automation |
| `not-connected` | Add delay, Send notification, End automation |
| `opened` | Send message, Add delay, Send notification, End automation |
| `didnt-open` | Send message, Add delay, Send notification, End automation |
| `success` | *(none — terminal)* |
| From a SmallNode (`fromSmallNode`) | Connection request, Send message, Add delay, Send notification, End automation |
| No context (unknown) | All options |

---

## 4. Why Certain Connections Are Blocked

- **`not-connected` cannot lead to Send message or Connection request.** If the prospect is not a 1st-degree connection, sending a LinkedIn message is impossible. Sending another connection request is redundant and would be ignored.
- **`success` (End automation) has no outgoing nodes.** End automation is a terminal step by design — once reached the contact's journey through this campaign is complete.
- **`connected` cannot lead to Connection request.** The contact is already connected; a second invite makes no sense.
- **Setup nodes (SenderProfile, ContactList) never appear in the picker.** They are campaign-level configuration and are not per-contact steps.

---

## 5. Workflow Serialisation

When the user clicks "Finish" (step 4), `serializeWorkflow(nodes, edges)` is called. It:

1. Iterates all nodes, keeping only `action` nodes and `small` nodes whose label starts with `"Delay:"`.
2. Maps each kept node to a `WorkflowStep` using its icon (for action nodes) or label (for delay nodes).
3. Filters edges to only those connecting two serialised step ids.

**Example output:**
```json
{
  "steps": [
    { "id": "conn-req", "type": "connection_request", "delayMinutes": 1 },
    { "id": "send-msg", "type": "send_message", "delayMinutes": 12, "message": "Write your message here…" },
    { "id": "end",      "type": "end_automation",     "delayMinutes": 0 }
  ],
  "edges": [
    { "source": "conn-req", "sourceHandle": "connected",     "target": "send-msg" },
    { "source": "conn-req", "sourceHandle": "not-connected", "target": "end" }
  ]
}
```

---

## 6. Backend Execution Model

For each contact in the campaign list the backend:

1. Starts at the first workflow step (the step with no incoming edges).
2. Executes the step after waiting `delayMinutes`.
3. Evaluates the outcome (e.g. did the connection request succeed?).
4. Follows the matching outgoing edge (by `sourceHandle`) to the next step.
5. Repeats until an `end_automation` step is reached or no outgoing edge matches.

`delay` steps simply pause execution for `delayMinutes` without taking any LinkedIn action.

---

## 7. Extending the System

To add a new node type:

1. **Create `NewNode.tsx`** in this directory. Export `NewNodeData` interface and `NewNode` component.
2. **Register the node type** in `src/app/automation/builder/page.tsx` — add it to the `nodeTypes` map.
3. **Add a picker option** in `nodePicker.tsx` — add an entry to `PICKER_OPTIONS` with the correct `type`, `icon`, `label`, and `data`.
4. **Update filter rules** — if the new node should only appear after certain conditions, add its label to the relevant arrays in `CONDITION_ALLOW` and/or `SMALL_NODE_ALLOW`.
5. **Update the serialiser** in `src/lib/builder/workflow.ts` — handle the new `node.type` in `serializeWorkflow` and map it to an `ActionType`.
6. **Add a backend handler** — implement the corresponding execution logic server-side using the new `ActionType` value.
