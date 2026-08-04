import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { ReactFlow, Background, BackgroundVariant, ReactFlowProvider } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { SmallNode } from '@/components/builder/nodes/SmallNode'
import { ActionNode } from '@/components/builder/nodes/ActionNode'
import { SenderProfileNode } from '@/components/builder/nodes/SenderProfileNode'
import { ContactListNode } from '@/components/builder/nodes/ContactListNode'
import { RoundedEdge } from '@/components/builder/nodes/RoundedEdge'

// ─── Node & edge type registry ────────────────────────────────────────────────

const nodeTypes = {
    small: SmallNode,
    action: ActionNode,
    'sender-profile': SenderProfileNode,
    'contact-list': ContactListNode,
}

const edgeTypes = { default: RoundedEdge }

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Wraps a single node in a mini ReactFlow canvas so Handles render correctly.
 * `w` / `h` control the canvas container size.
 */
function NodeCanvas({
    node,
    w = 440,
    h = 320,
}: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    node: any
    w?: number
    h?: number
}) {
    return (
        <ReactFlowProvider>
            <div style={{ width: w, height: h, borderRadius: 12, overflow: 'hidden', border: '1px solid #e9e5ff' }}>
                <ReactFlow
                    nodes={[{ ...node, position: { x: w / 2 - 140, y: h / 2 - 80 } }]}
                    edges={[]}
                    nodeTypes={nodeTypes}
                    edgeTypes={edgeTypes}
                    fitView
                    fitViewOptions={{ padding: 0.3 }}
                    nodesDraggable={false}
                    nodesConnectable={false}
                    elementsSelectable={false}
                    panOnDrag={false}
                    zoomOnScroll={false}
                    zoomOnPinch={false}
                    zoomOnDoubleClick={false}
                    style={{ backgroundColor: '#fbfaff' }}
                >
                    <Background variant={BackgroundVariant.Dots} color="#e9e5ff" gap={24} size={1.5} />
                </ReactFlow>
            </div>
        </ReactFlowProvider>
    )
}

// ─── Common data ──────────────────────────────────────────────────────────────

const COMMON_STATS = [
    { label: 'Completed',  value: 0, color: '#41dbb6' },
    { label: 'In progress', value: 0, color: '#7b61ff' },
]

// ─── Meta ─────────────────────────────────────────────────────────────────────

const meta: Meta = {
    title: 'Design System/Builder Nodes',
    parameters: {
        layout: 'centered',
        backgrounds: { default: 'light' },
    },
    decorators: [
        (Story) => (
            <div style={{ fontFamily: '"Google Sans Flex", sans-serif', padding: 24 }}>
                <Story />
            </div>
        ),
    ],
}
export default meta
type Story = StoryObj

// ─── SmallNode ────────────────────────────────────────────────────────────────

/** Entry point of every automation flow. No incoming handle. */
export const StartNode: Story = {
    name: 'Small / Start',
    render: () => (
        <NodeCanvas
            w={280}
            h={160}
            node={{ id: '1', type: 'small', data: { label: 'Start', isStart: true } }}
        />
    ),
}

/** Inline delay step between two action nodes. */
export const DelayNode: Story = {
    name: 'Small / Delay',
    render: () => (
        <NodeCanvas
            w={280}
            h={160}
            node={{ id: '1', type: 'small', data: { label: 'Delay: 12 min' } }}
        />
    ),
}

// ─── ActionNode — Connection request ─────────────────────────────────────────

/** Sends a LinkedIn connection request; branches on connected / not connected. */
export const ConnectionRequest: Story = {
    name: 'Action / Connection request',
    render: () => (
        <NodeCanvas
            w={500}
            h={460}
            node={{
                id: '1',
                type: 'action',
                data: {
                    icon: 'person_add',
                    title: 'Connection request',
                    delay: '1 min',
                    stats: COMMON_STATS,
                    conditions: [
                        { id: 'not-connected', label: 'Not connected', iconName: 'chat_error', iconColor: '#ff6f9a' },
                        { id: 'connected',     label: 'Connected',     iconName: 'check',      iconColor: '#41dbb6' },
                    ],
                },
            }}
        />
    ),
}

// ─── ActionNode — Send message ────────────────────────────────────────────────

/** Sends a LinkedIn message; branches on opened / didn't open. */
export const SendMessage: Story = {
    name: 'Action / Send message',
    render: () => (
        <NodeCanvas
            w={500}
            h={620}
            node={{
                id: '1',
                type: 'action',
                data: {
                    icon: 'mail',
                    title: 'Send message',
                    placeholder: 'Write your message here…',
                    delay: '12 min',
                    stats: [
                        { label: 'Messages sent', value: 0, color: '#2e2a41' },
                        { label: 'Opened',        value: 0, color: '#7b61ff' },
                        { label: 'Replied',       value: 0, color: '#41dbb6' },
                    ],
                    conditions: [
                        { id: 'didnt-open', label: "Didn't open", iconName: 'chat_error', iconColor: '#ff6f9a' },
                        { id: 'opened',     label: 'Opened',      iconName: 'check',      iconColor: '#41dbb6' },
                    ],
                },
            }}
        />
    ),
}

// ─── ActionNode — End automation ──────────────────────────────────────────────

/** Terminates the automation sequence for a contact. */
export const EndAutomation: Story = {
    name: 'Action / End automation',
    render: () => (
        <NodeCanvas
            w={500}
            h={440}
            node={{
                id: '1',
                type: 'action',
                data: {
                    icon: 'block',
                    title: 'End automation',
                    delay: '0 min',
                    stats: COMMON_STATS,
                    conditions: [
                        { id: 'success', label: 'Success', iconName: 'check', iconColor: '#41dbb6' },
                    ],
                },
            }}
        />
    ),
}

// ─── ActionNode — Send notification ──────────────────────────────────────────

/** Sends the campaign owner a Telegram notification. */
export const SendNotification: Story = {
    name: 'Action / Send notification',
    render: () => (
        <NodeCanvas
            w={500}
            h={380}
            node={{
                id: '1',
                type: 'action',
                data: {
                    icon: 'add_alert',
                    title: 'Send me notification',
                    delay: '0 min',
                    stats: COMMON_STATS,
                },
            }}
        />
    ),
}

// ─── SenderProfileNode ────────────────────────────────────────────────────────

/** Single sender with avatar. */
export const ProfileOneSender: Story = {
    name: 'Profile / 1 sender',
    render: () => (
        <NodeCanvas
            w={440}
            h={260}
            node={{
                id: '1',
                type: 'sender-profile',
                data: {
                    senders: [
                        { id: 's1', name: 'Alexandra Johnson', avatarUrl: '/avatars/avatar-round-1.png' },
                    ],
                },
            }}
        />
    ),
}

/** Three senders stacked — representative mid-range case. */
export const ProfileThreeSenders: Story = {
    name: 'Profile / 3 senders',
    render: () => (
        <NodeCanvas
            w={440}
            h={340}
            node={{
                id: '1',
                type: 'sender-profile',
                data: {
                    senders: [
                        { id: 's1', name: 'Alexandra Johnson', avatarUrl: '/avatars/avatar-round-1.png' },
                        { id: 's2', name: 'Marcus Rivera',     avatarUrl: '/avatars/avatar-round.png'   },
                        { id: 's3', name: 'Priya Sharma',      avatarUrl: '/avatars/avatar-round-2.png' },
                    ],
                },
            }}
        />
    ),
}

/** Maximum 5 senders. */
export const ProfileFiveSenders: Story = {
    name: 'Profile / 5 senders (max)',
    render: () => (
        <NodeCanvas
            w={440}
            h={440}
            node={{
                id: '1',
                type: 'sender-profile',
                data: {
                    senders: [
                        { id: 's1', name: 'Alexandra Johnson', avatarUrl: '/avatars/avatar-round-1.png' },
                        { id: 's2', name: 'Marcus Rivera',     avatarUrl: '/avatars/avatar-round.png'   },
                        { id: 's3', name: 'Priya Sharma',      avatarUrl: '/avatars/avatar-round-2.png' },
                        { id: 's4', name: 'Tom Eriksson',      avatarUrl: '/avatars/avatar-round4.png'  },
                        { id: 's5', name: 'New Sender',        avatarUrl: '/avatars/avatar-round5.png'  },
                    ],
                },
            }}
        />
    ),
}

// ─── ContactListNode ──────────────────────────────────────────────────────────

/** Contact list with name and count. */
export const ContactListWithCount: Story = {
    name: 'Contact list / with count',
    render: () => (
        <NodeCanvas
            w={440}
            h={220}
            node={{
                id: '1',
                type: 'contact-list',
                data: {
                    listName: 'Outbound Q1 2026',
                    contactCount: 1240,
                },
            }}
        />
    ),
}

/** Contact list without count — minimal variant. */
export const ContactListNameOnly: Story = {
    name: 'Contact list / name only',
    render: () => (
        <NodeCanvas
            w={440}
            h={200}
            node={{
                id: '1',
                type: 'contact-list',
                data: {
                    listName: 'New contact list',
                },
            }}
        />
    ),
}

// ─── All nodes together ───────────────────────────────────────────────────────

/** Full overview — all node types side by side for quick visual comparison. */
export const AllNodes: Story = {
    name: 'Overview / All node types',
    parameters: { layout: 'fullscreen' },
    render: () => (
        <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 24,
            padding: 32,
            backgroundColor: '#f7f5ff',
            fontFamily: '"Google Sans Flex", sans-serif',
            minHeight: '100vh',
        }}>
            {[
                { label: 'Start',               w: 260, h: 140, node: { id: 'n1', type: 'small', data: { label: 'Start', isStart: true } } },
                { label: 'Delay',               w: 260, h: 140, node: { id: 'n2', type: 'small', data: { label: 'Delay: 12 min' } } },
                {
                    label: 'Connection request', w: 420, h: 420,
                    node: { id: 'n3', type: 'action', data: { icon: 'person_add', title: 'Connection request', delay: '1 min', stats: COMMON_STATS, conditions: [{ id: 'nc', label: 'Not connected', iconName: 'chat_error', iconColor: '#ff6f9a' }, { id: 'c', label: 'Connected', iconName: 'check', iconColor: '#41dbb6' }] } },
                },
                {
                    label: 'Send message',       w: 420, h: 560,
                    node: { id: 'n4', type: 'action', data: { icon: 'mail', title: 'Send message', placeholder: 'Write your message here…', delay: '12 min', stats: [{ label: 'Messages sent', value: 0, color: '#2e2a41' }, { label: 'Opened', value: 0, color: '#7b61ff' }, { label: 'Replied', value: 0, color: '#41dbb6' }], conditions: [{ id: 'no', label: "Didn't open", iconName: 'chat_error', iconColor: '#ff6f9a' }, { id: 'op', label: 'Opened', iconName: 'check', iconColor: '#41dbb6' }] } },
                },
                {
                    label: 'End automation',     w: 420, h: 420,
                    node: { id: 'n5', type: 'action', data: { icon: 'block', title: 'End automation', delay: '0 min', stats: COMMON_STATS, conditions: [{ id: 's', label: 'Success', iconName: 'check', iconColor: '#41dbb6' }] } },
                },
                {
                    label: 'Send notification',  w: 420, h: 360,
                    node: { id: 'n6', type: 'action', data: { icon: 'add_alert', title: 'Send me notification', delay: '0 min', stats: COMMON_STATS } },
                },
                {
                    label: 'Sender profiles (3)', w: 420, h: 340,
                    node: { id: 'n7', type: 'sender-profile', data: { senders: [{ id: 's1', name: 'Alexandra Johnson', avatarUrl: '/avatars/avatar-round-1.png' }, { id: 's2', name: 'Marcus Rivera', avatarUrl: '/avatars/avatar-round.png' }, { id: 's3', name: 'Priya Sharma', avatarUrl: '/avatars/avatar-round-2.png' }] } },
                },
                {
                    label: 'Contact list',       w: 420, h: 220,
                    node: { id: 'n8', type: 'contact-list', data: { listName: 'Outbound Q1 2026', contactCount: 1240 } },
                },
            ].map(({ label, w, h, node }) => (
                <div key={node.id} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span style={{ fontSize: 12, color: '#7e7c8b', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {label}
                    </span>
                    <NodeCanvas w={w} h={h} node={node} />
                </div>
            ))}
        </div>
    ),
}
