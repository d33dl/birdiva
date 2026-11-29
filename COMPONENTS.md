# Birdiva Component Library — Developer Handoff

All components live in `src/components/ui/`. They are **pure display** — no API calls, no DB access.
Pass data in via props; handle mutations in `src/actions/` or `src/features/`.

Storybook: `npm run storybook` → http://localhost:6006

---

## Table of Contents

- [Button](#button)
- [Input](#input)
- [Checkbox](#checkbox)
- [Avatar](#avatar)
- [Attachment](#attachment)
- [FolderNavItem](#foldernavitem)
- [MessageBubble / ChatMessage](#messagebubble--chatmessage)
- [ChatComposer](#chatcomposer)
- [LowerMenu](#lowermenu)
- [Sidebar](#sidebar)
- [NavHeader](#navheader)

---

## Button

`src/components/ui/Button.tsx`

General-purpose button. Extends native `<button>` — all standard HTML button props work.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'inverted' \| 'success'` | `'primary'` | Visual style |
| `size` | `'md' \| 'sm'` | `'md'` | `md` = 44px min-height, `sm` = 36px min-height |
| `loading` | `boolean` | `false` | Replaces content with spinner, disables the button |
| `disabled` | `boolean` | — | Native disabled |
| `onClick` | `() => void` | — | Click handler |

### Variants

| Variant | Background | Text | Use for |
|---|---|---|---|
| `primary` | `#7b61ff` | white | Main CTA |
| `secondary` | `#e9e5ff` + border | `#7b61ff` | Secondary actions |
| `tertiary` | `#f4f2ff` | `#7b61ff` | Subtle actions |
| `inverted` | white + shadow | `#7b61ff` | On coloured backgrounds |
| `success` | green | white | Confirmation actions |

### Usage

```tsx
<Button onClick={handleSave}>Save</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button loading={isPending}>Sending…</Button>
<Button disabled>Unavailable</Button>
```

---

## Input

`src/components/ui/Input.tsx`

Text input with optional label, hint, and leading/trailing icons.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `inputSize` | `'lg' \| 'md'` | `'lg'` | `lg` = 52px height, `md` = 44px height |
| `state` | `'default' \| 'error' \| 'success' \| 'disabled'` | `'default'` | Visual/validation state |
| `label` | `string` | — | Label rendered above the input, tied to it with `htmlFor` (an `id` is generated if you don't pass one) |
| `hint` | `string` | — | Helper/error text below the input. Linked to the field with `aria-describedby`; `state="error"` also sets `aria-invalid` |
| `leadingIcon` | `ReactNode` | — | Icon inside the left edge |
| `trailingIcon` | `ReactNode` | — | Icon inside the right edge |
| `...rest` | `InputHTMLAttributes` | — | All native input props (`value`, `onChange`, `placeholder`, etc.) |

### Usage

```tsx
// Controlled with validation
<Input
  label="Email"
  value={email}
  onChange={e => setEmail(e.target.value)}
  state={emailError ? 'error' : 'default'}
  hint={emailError ?? 'We'll never share your email'}
  placeholder="you@company.com"
/>

// With icons
<Input
  leadingIcon={<Icon name="search" size={20} />}
  placeholder="Search…"
/>
```

### Backend notes

- Validation state (`error` / `success`) should be driven by server response or client-side validation
- `hint` is the natural place to display field-level API error messages

---

## Checkbox

`src/components/ui/Checkbox.tsx`

Styled checkbox. Supports both controlled and uncontrolled usage.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | — | Text label next to the checkbox |
| `inline` | `boolean` | `false` | Tighter padding for inline use |
| `checked` | `boolean` | — | Controlled checked state |
| `defaultChecked` | `boolean` | `false` | Uncontrolled initial state |
| `disabled` | `boolean` | — | Disables interaction, 50% opacity |
| `onChange` | `ChangeEventHandler` | — | Called on toggle |

### Usage

```tsx
// Uncontrolled
<Checkbox label="Remember me" defaultChecked />

// Controlled
<Checkbox
  label="Accept terms"
  checked={accepted}
  onChange={e => setAccepted(e.target.checked)}
/>

// In a form
<Checkbox label="Send email notifications" name="notifications" />
```

---

## Avatar

`src/components/ui/Avatar.tsx`

User/company/AI avatar. Falls back gracefully when no image is available.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `'birdiva' \| 'client' \| 'company' \| 'no-picture'` | `'no-picture'` | Controls shape and fallback icon |
| `src` | `string` | — | Image URL — when provided, renders `<img>` |
| `initials` | `string` | — | 1–2 letter initials fallback |
| `alt` | `string` | `''` | Alt text for the image |
| `size` | `'sm' \| 'md'` | `'sm'` | `sm` = 32px, `md` = 40px |

### Type behaviour

| Type | Shape | Fallback when no `src`/`initials` |
|---|---|---|
| `birdiva` | Circle | Purple circle with "bd" text — always shown |
| `client` | Circle | Grey circle with person icon |
| `company` | Rounded square (8px) | Purple square with briefcase icon |
| `no-picture` | Circle | Grey circle with person icon |

### Usage

```tsx
// AI assistant
<Avatar type="birdiva" size="sm" />

// User with photo from DB
<Avatar type="client" src={user.avatarUrl} alt={user.name} />

// User with initials (when no photo)
<Avatar type="client" initials="JD" alt="Jane Doe" />

// Company
<Avatar type="company" src={company.logoUrl} alt={company.name} />
```

### Backend notes

- `src` expects a full URL (e.g. from S3 or Cloudinary)
- When `src` is undefined/null, fall back to `initials`, then to icon — chain these in your feature component

---

## Attachment

`src/components/ui/Attachment.tsx`

Pill chip showing an attached file with a remove button.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `filename` | `string` | `'filename.pdf'` | The file name to display |
| `state` | `'default' \| 'hover' \| 'disabled'` | `'default'` | Visual state |
| `focus` | `boolean` | `false` | Shows focus ring (4px purple border) |
| `onRemove` | `() => void` | — | Called when the × button is clicked. Not called when `disabled` |

### Usage

```tsx
{attachments.map(file => (
  <Attachment
    key={file.id}
    filename={file.name}
    onRemove={() => removeAttachment(file.id)}
  />
))}
```

### Backend notes

- `onRemove` should delete the file from storage (S3 etc.) and remove it from local state
- `state="disabled"` prevents removal — use while upload is in progress

---

## FolderNavItem

`src/components/ui/FolderNavItem.tsx`

Single row in the sidebar folder tree. Handles folders, subfolders, and leaf files.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | — | Display name |
| `icon` | `string` | `'work'` | Material Symbols icon name |
| `active` | `boolean` | `false` | Highlighted active state (`#f4f2ff` bg) |
| `collapsed` | `boolean` | `true` | Whether folder is collapsed (shows chevron direction) |
| `isFile` | `boolean` | `false` | File item — no icon, smaller text (12px), fixed `pl-52` indent |
| `hasChildren` | `boolean` | `true` | `false` hides the chevron (for folders with no subfolders) |
| `depth` | `0 \| 1` | `0` | `0` = top-level folder (pl-0), `1` = subfolder (pl-12) |
| `onClick` | `() => void` | — | Click handler |

### Width by variant

| Type | Width |
|---|---|
| Folder (depth 0 or 1) | 226px |
| File item | 222px |

### Usage

```tsx
// Top-level folder with children
<FolderNavItem
  label="Company folder"
  icon="work"
  collapsed={!isOpen}
  active={activeId === 'company'}
  onClick={() => toggle('company')}
/>

// Subfolder
<FolderNavItem label="Target" icon="my_location" depth={1} collapsed={!isOpen} />

// Leaf folder (no chevron)
<FolderNavItem label="Leads" icon="group" hasChildren={false} active={activeId === 'leads'} />

// File item
<FolderNavItem label="ICP" isFile depth={1} active={activeId === 'icp'} />
```

### Backend notes

- The tree structure maps directly to a `folders` / `documents` DB schema
- `id` from the DB becomes the key to track `activeId` and `expanded` state
- Use the `Sidebar` component (below) instead of building the tree manually

---

## MessageBubble / ChatMessage

`src/components/ui/MessageBubble.tsx`

Chat message display. Two exports: `MessageBubble` (bubble only) and `ChatMessage` (bubble + avatar, handles layout).

### MessageBubble props

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `'received' \| 'sent'` | `'received'` | `received` = white bg, left-aligned; `sent` = dark bg, right-aligned |
| `children` | `ReactNode` | — | Message text content |
| `fluid` | `boolean` | `false` | Size to the text (max 75% of the row) instead of the fixed 178 / 614 px widths — for narrow panes like the campaign inbox |

### ChatMessage props

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `'received' \| 'sent'` | `'received'` | Controls layout direction and bubble style |
| `avatarType` | `'birdiva' \| 'client'` | auto | Override avatar type. Defaults to `birdiva` for received, `client` for sent |
| `avatarSrc` | `string` | — | User photo URL |
| `avatarInitials` | `string` | — | Fallback initials |
| `children` | `ReactNode` | — | Message content |
| `fluid` | `boolean` | `false` | Passed to the bubble — see MessageBubble |

### Usage

```tsx
// Render a list of messages from the DB
{messages.map(msg => (
  <ChatMessage
    key={msg.id}
    type={msg.role === 'assistant' ? 'received' : 'sent'}
    avatarSrc={msg.role === 'user' ? currentUser.avatarUrl : undefined}
    avatarInitials={msg.role === 'user' ? currentUser.initials : undefined}
  >
    {msg.content}
  </ChatMessage>
))}
```

### Backend notes

Expected message shape from the DB:

```ts
type Message = {
  id: string
  content: string
  role: 'user' | 'assistant'
  sessionId: string
  createdAt: Date
}
```

- `role === 'assistant'` → `type="received"` (Birdiva)
- `role === 'user'` → `type="sent"` (human)

---

## ChatComposer

`src/components/ui/ChatComposer.tsx`

Chat input with send button, file attachment chips, and error state.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `placeholder` | `string` | `'Type your message'` | Textarea placeholder |
| `error` | `string` | — | Error text shown in the actions bar (e.g. "Lost connection") |
| `onSend` | `(message: string, files: FileChip[]) => void` | — | Called when send button is clicked or Enter is pressed |
| `fluid` | `boolean` | `false` | Fill the container instead of the fixed 434 px width |

```ts
type FileChip = { name: string; id: string }
```

### Behaviour

- **Enter** sends the message. **Shift+Enter** inserts a newline.
- Send button is 50% opacity until there is text or a file attachment.
- Clicking `+` adds a placeholder file chip (replace `handleAddFile` with a real file picker in production).
- After `onSend` is called the text and files are cleared automatically.

### Usage

```tsx
async function handleSend(text: string, files: FileChip[]) {
  await sendMessage({ sessionId, content: text })
}

<ChatComposer
  onSend={handleSend}
  error={connectionError ? 'Lost connection' : undefined}
/>
```

### Backend notes

- Replace `handleAddFile` stub with `<input type="file">` + upload-to-S3 flow
- `onSend` receives the current text + attached file chips — you control persisting these
- Pass `error="Lost connection"` when the WebSocket/API is unreachable

---

## LowerMenu

`src/components/ui/LowerMenu.tsx`

Bottom section of the sidebar. Shows account type, upsell (free), and user row with logout.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `accountType` | `'free' \| 'pro'` | `'free'` | Controls upsell visibility and PRO badge |
| `userName` | `string` | `'Fura'` | Displayed in the user row |
| `onLogout` | `() => void` | — | Called when logout icon is clicked |
| `onUpgrade` | `() => void` | — | Called when "Get Birdiva Pro" is clicked (free only) |

Also exports `ProBadge` — the gradient PRO pill, usable standalone.

### Usage

```tsx
<LowerMenu
  accountType={user.plan === 'pro' ? 'pro' : 'free'}
  userName={user.name}
  onLogout={() => signOut()}
  onUpgrade={() => router.push('/upgrade')}
/>
```

### Backend notes

- `accountType` should come from `user.plan` or `user.subscription.status` in the DB
- `onLogout` should call your auth provider's `signOut()` and redirect to `/login`

---

## Sidebar

`src/components/ui/Sidebar.tsx`

Full sidebar — logo, model selector, folder tree, lower menu. Composes `FolderNavItem` + `LowerMenu`.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `model` | `string` | `'SMB Strategist'` | Active AI model name shown in the selector |
| `accountType` | `'free' \| 'pro'` | `'free'` | Passed to LowerMenu |
| `userName` | `string` | `'Fura'` | Passed to LowerMenu |
| `folders` | `NavFolder[]` | (see below) | Tree of folders to render |
| `activeId` | `string` | — | ID of the currently selected item — highlighted in purple |
| `onSelect` | `(id: string) => void` | — | Called when any item is clicked |
| `onLogout` | `() => void` | — | Passed to LowerMenu |
| `onUpgrade` | `() => void` | — | Passed to LowerMenu |

### NavFolder / NavItem types

```ts
interface NavFolder {
  id: string
  label: string
  icon?: string       // Material Symbols name, defaults to 'work'
  children?: NavItem[]
}

interface NavItem {
  id: string
  label: string
  icon?: string
  isFile?: boolean    // true = file row (no icon, smaller text, fixed indent)
  children?: NavItem[]
}
```

### Usage

```tsx
// In a server component — fetch folders from DB, pass to client
const folders = await getFoldersForUser(userId)

<Sidebar
  model={user.activeModel}
  accountType={user.plan}
  userName={user.name}
  folders={folders}
  activeId={currentDocumentId}
  onSelect={id => router.push(`/doc/${id}`)}
  onLogout={() => signOut()}
  onUpgrade={() => router.push('/upgrade')}
/>
```

### Backend notes

Map your DB schema to `NavFolder[]`:

```ts
// Example mapping from Prisma result
function mapFolders(dbFolders: DbFolder[]): NavFolder[] {
  return dbFolders.map(f => ({
    id: f.id,
    label: f.name,
    icon: f.iconName ?? 'work',
    children: f.documents.map(d => ({
      id: d.id,
      label: d.title,
      isFile: true,
    }))
  }))
}
```

---

## NavHeader

`src/components/ui/NavHeader.tsx`

Marketing site navigation. Two exports: `DeskHeader` and `MobHeader`.

### DeskHeader props

| Prop | Type | Default | Description |
|---|---|---|---|
| `state` | `'guest' \| 'logged'` | `'guest'` | `guest` = single primary CTA; `logged` = two secondary CTAs |
| `onGetStarted` | `() => void` | — | Primary CTA click |
| `onLogin` | `() => void` | — | Login/secondary CTA click |

**Dimensions:** 1040 × 72px, frosted glass `rgba(255,255,255,0.7) blur(10px)`, `border-[#f4f2ff]`, `rounded-[16px]`

### MobHeader props

Same props as DeskHeader.

**Dimensions:**
- Guest: 344 × 105px (shows nav links below fold)
- Logged: 360 × 64px (solid white, bottom shadow)

### Usage

```tsx
<DeskHeader
  state={session ? 'logged' : 'guest'}
  onGetStarted={() => router.push('/signup')}
  onLogin={() => router.push('/login')}
/>
```

### Backend notes

- `state` should be derived from session/auth status — check `session` from your auth provider
- The "logged" state shows "Upgrade" + "Log in" buttons — wire `onGetStarted` to the upgrade flow
