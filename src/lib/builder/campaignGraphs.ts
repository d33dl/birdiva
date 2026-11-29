import type { Node, Edge } from '@xyflow/react'
import type { CampaignRow } from '@/types/campaigns'
import type { SmallNodeData } from '@/components/builder/nodes/SmallNode'
import type { ActionNodeData } from '@/components/builder/nodes/ActionNode'
import type { ContactListNodeData } from '@/components/builder/nodes/ContactListNode'
import type { SenderProfileNodeData } from '@/components/builder/nodes/SenderProfileNode'

type FlowNode = Node<SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData>

const ES = { stroke: '#c7bfe9', strokeWidth: 1.5 } // edge style

const STATS = [
    { label: 'Completed', value: 0, color: '#41dbb6' },
    { label: 'In progress', value: 0, color: '#7b61ff' },
]

const MSG_STATS = [
    { label: 'Messages sent', value: 0, color: '#2e2a41' },
    { label: 'Opened', value: 0, color: '#7b61ff' },
    { label: 'Replied', value: 0, color: '#41dbb6' },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function endNode(): ActionNodeData {
    return {
        icon: 'block',
        title: 'End automation',
        delay: '0 min',
        stats: STATS,
        hideOutputButton: true,
    }
}

function connReqNode(): ActionNodeData {
    return {
        icon: 'person_add',
        title: 'Connection request',
        delay: '1 min',
        stats: [
            { label: 'Skipped',     value: 0, color: '#2e2a41' },
            { label: 'Complete',    value: 0, color: '#41dbb6' },
            { label: 'In progress', value: 0, color: '#7b61ff' },
        ],
        bottomHandleSemantic: 'after-connection-request',
    }
}

function checkConnNode(prefix: string): ActionNodeData {
    return {
        icon: 'person_check',
        title: 'Check connection',
        stats: STATS,
        conditions: [
            { id: `${prefix}-not-connected`, semantic: 'not-connected', label: 'Not connected', iconName: 'chat_error', iconColor: '#ff6f9a' },
            { id: `${prefix}-connected`,     semantic: 'connected',     label: 'Connected',     iconName: 'check',      iconColor: '#41dbb6' },
        ],
    }
}

// ─── Per-campaign builders ─────────────────────────────────────────────────────

function buildC1(y: number): { nodes: FlowNode[]; edges: Edge[] } {
    const nodes: FlowNode[] = [
        {
            id: 'c1-conn-req',
            type: 'action',
            position: { x: 300, y },
            data: connReqNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c1-check-conn',
            type: 'action',
            position: { x: 300, y: y + 220 },
            data: checkConnNode('c1') as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c1-end-nc',
            type: 'action',
            position: { x: 120, y: y + 560 },
            data: endNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c1-send-msg',
            type: 'action',
            position: { x: 480, y: y + 560 },
            data: {
                icon: 'mail',
                title: 'Send message',
                placeholder: 'Write your message here…',
                delay: '12 min',
                stats: MSG_STATS,
                conditions: [
                    { id: 'c1-didnt-open', semantic: 'didnt-open', label: "Didn't open", iconName: 'chat_error', iconColor: '#ff6f9a' },
                    { id: 'c1-opened', semantic: 'opened', label: 'Opened', iconName: 'check', iconColor: '#41dbb6' },
                ],
            } as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c1-end-do',
            type: 'action',
            position: { x: 300, y: y + 940 },
            data: endNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c1-notify',
            type: 'action',
            position: { x: 640, y: y + 940 },
            data: {
                icon: 'add_alert',
                title: 'Send me notification',
                delay: '0 min',
                stats: STATS,
                hideOutputButton: true,
            } as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
    ]

    const edges: Edge[] = [
        { id: 'e-senders-c1', source: 'assign-senders', target: 'c1-conn-req', style: ES },
        { id: 'e-c1-connreq-check', source: 'c1-conn-req', target: 'c1-check-conn', sourceHandle: 'after-connection-request', style: ES },
        { id: 'e-c1-check-endnc', source: 'c1-check-conn', target: 'c1-end-nc', sourceHandle: 'c1-not-connected', style: ES },
        { id: 'e-c1-check-sendmsg', source: 'c1-check-conn', target: 'c1-send-msg', sourceHandle: 'c1-connected', style: ES },
        { id: 'e-c1-sendmsg-enddo', source: 'c1-send-msg', target: 'c1-end-do', sourceHandle: 'c1-didnt-open', style: ES },
        { id: 'e-c1-sendmsg-notify', source: 'c1-send-msg', target: 'c1-notify', sourceHandle: 'c1-opened', style: ES },
    ]

    return { nodes, edges }
}

function buildC2(y: number): { nodes: FlowNode[]; edges: Edge[] } {
    const nodes: FlowNode[] = [
        {
            id: 'c2-send-msg',
            type: 'action',
            position: { x: 300, y },
            data: {
                icon: 'mail',
                title: 'Send message',
                placeholder: 'Write your message here…',
                delay: '5 min',
                stats: MSG_STATS,
                conditions: [
                    { id: 'c2-didnt-open', semantic: 'didnt-open', label: "Didn't open", iconName: 'chat_error', iconColor: '#ff6f9a' },
                    { id: 'c2-opened', semantic: 'opened', label: 'Opened', iconName: 'check', iconColor: '#41dbb6' },
                ],
            } as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c2-end-do',
            type: 'action',
            position: { x: 120, y: y + 380 },
            data: endNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c2-notify',
            type: 'action',
            position: { x: 480, y: y + 380 },
            data: {
                icon: 'add_alert',
                title: 'Send me notification',
                delay: '0 min',
                stats: STATS,
                hideOutputButton: true,
            } as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
    ]

    const edges: Edge[] = [
        { id: 'e-senders-c2', source: 'assign-senders', target: 'c2-send-msg', style: ES },
        { id: 'e-c2-sendmsg-enddo', source: 'c2-send-msg', target: 'c2-end-do', sourceHandle: 'c2-didnt-open', style: ES },
        { id: 'e-c2-sendmsg-notify', source: 'c2-send-msg', target: 'c2-notify', sourceHandle: 'c2-opened', style: ES },
    ]

    return { nodes, edges }
}

function buildC3(y: number): { nodes: FlowNode[]; edges: Edge[] } {
    const nodes: FlowNode[] = [
        {
            id: 'c3-conn-req',
            type: 'action',
            position: { x: 300, y },
            data: connReqNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c3-check-conn',
            type: 'action',
            position: { x: 300, y: y + 220 },
            data: checkConnNode('c3') as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c3-delay-nc',
            type: 'small',
            position: { x: 120, y: y + 560 },
            data: { label: 'Delay: 3 days' } as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c3-end-nc',
            type: 'action',
            position: { x: 120, y: y + 720 },
            data: endNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c3-send-msg',
            type: 'action',
            position: { x: 480, y: y + 560 },
            data: {
                icon: 'mail',
                title: 'Send message',
                placeholder: 'Write your message here…',
                delay: '12 min',
                stats: MSG_STATS,
                conditions: [
                    { id: 'c3-opened', semantic: 'opened', label: 'Opened', iconName: 'check', iconColor: '#41dbb6' },
                    { id: 'c3-didnt-open', semantic: 'didnt-open', label: "Didn't open", iconName: 'chat_error', iconColor: '#ff6f9a' },
                ],
            } as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c3-end-o',
            type: 'action',
            position: { x: 480, y: y + 940 },
            data: endNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c3-end-do',
            type: 'action',
            position: { x: 300, y: y + 940 },
            data: endNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
    ]

    const edges: Edge[] = [
        { id: 'e-senders-c3', source: 'assign-senders', target: 'c3-conn-req', style: ES },
        { id: 'e-c3-connreq-check', source: 'c3-conn-req', target: 'c3-check-conn', sourceHandle: 'after-connection-request', style: ES },
        { id: 'e-c3-check-delay', source: 'c3-check-conn', target: 'c3-delay-nc', sourceHandle: 'c3-not-connected', style: ES },
        { id: 'e-c3-delay-endnc', source: 'c3-delay-nc', target: 'c3-end-nc', style: ES },
        { id: 'e-c3-check-sendmsg', source: 'c3-check-conn', target: 'c3-send-msg', sourceHandle: 'c3-connected', style: ES },
        { id: 'e-c3-sendmsg-endo', source: 'c3-send-msg', target: 'c3-end-o', sourceHandle: 'c3-opened', style: ES },
        { id: 'e-c3-sendmsg-enddo', source: 'c3-send-msg', target: 'c3-end-do', sourceHandle: 'c3-didnt-open', style: ES },
    ]

    return { nodes, edges }
}

function buildC4(y: number): { nodes: FlowNode[]; edges: Edge[] } {
    const nodes: FlowNode[] = [
        {
            id: 'c4-conn-req',
            type: 'action',
            position: { x: 300, y },
            data: connReqNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c4-check-conn',
            type: 'action',
            position: { x: 300, y: y + 220 },
            data: checkConnNode('c4') as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c4-end-nc',
            type: 'action',
            position: { x: 120, y: y + 560 },
            data: endNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c4-end-c',
            type: 'action',
            position: { x: 480, y: y + 560 },
            data: endNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
    ]

    const edges: Edge[] = [
        { id: 'e-senders-c4', source: 'assign-senders', target: 'c4-conn-req', style: ES },
        { id: 'e-c4-connreq-check', source: 'c4-conn-req', target: 'c4-check-conn', sourceHandle: 'after-connection-request', style: ES },
        { id: 'e-c4-check-endnc', source: 'c4-check-conn', target: 'c4-end-nc', sourceHandle: 'c4-not-connected', style: ES },
        { id: 'e-c4-check-endc', source: 'c4-check-conn', target: 'c4-end-c', sourceHandle: 'c4-connected', style: ES },
    ]

    return { nodes, edges }
}

function buildC5(y: number): { nodes: FlowNode[]; edges: Edge[] } {
    const nodes: FlowNode[] = [
        {
            id: 'c5-conn-req',
            type: 'action',
            position: { x: 300, y },
            data: connReqNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c5-check-conn',
            type: 'action',
            position: { x: 300, y: y + 220 },
            data: checkConnNode('c5') as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c5-delay-nc',
            type: 'small',
            position: { x: 80, y: y + 560 },
            data: { label: 'Delay: 5 days' } as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c5-end-nc',
            type: 'action',
            position: { x: 80, y: y + 740 },
            data: endNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c5-send-msg',
            type: 'action',
            position: { x: 520, y: y + 560 },
            data: {
                icon: 'mail',
                title: 'Send message',
                placeholder: 'Write your message here…',
                delay: '12 min',
                stats: MSG_STATS,
                conditions: [
                    { id: 'c5-didnt-open', semantic: 'didnt-open', label: "Didn't open", iconName: 'chat_error', iconColor: '#ff6f9a' },
                    { id: 'c5-opened', semantic: 'opened', label: 'Opened', iconName: 'check', iconColor: '#41dbb6' },
                ],
            } as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c5-end-do',
            type: 'action',
            position: { x: 360, y: y + 940 },
            data: endNode() as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
        {
            id: 'c5-notify',
            type: 'action',
            position: { x: 680, y: y + 940 },
            data: {
                icon: 'add_alert',
                title: 'Send me notification',
                delay: '0 min',
                stats: STATS,
                hideOutputButton: true,
            } as unknown as SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData,
        },
    ]

    const edges: Edge[] = [
        { id: 'e-senders-c5', source: 'assign-senders', target: 'c5-conn-req', style: ES },
        { id: 'e-c5-connreq-check', source: 'c5-conn-req', target: 'c5-check-conn', sourceHandle: 'after-connection-request', style: ES },
        { id: 'e-c5-check-delay', source: 'c5-check-conn', target: 'c5-delay-nc', sourceHandle: 'c5-not-connected', style: ES },
        { id: 'e-c5-delay-endnc', source: 'c5-delay-nc', target: 'c5-end-nc', style: ES },
        { id: 'e-c5-check-sendmsg', source: 'c5-check-conn', target: 'c5-send-msg', sourceHandle: 'c5-connected', style: ES },
        { id: 'e-c5-sendmsg-enddo', source: 'c5-send-msg', target: 'c5-end-do', sourceHandle: 'c5-didnt-open', style: ES },
        { id: 'e-c5-sendmsg-notify', source: 'c5-send-msg', target: 'c5-notify', sourceHandle: 'c5-opened', style: ES },
    ]

    return { nodes, edges }
}

// ─── Main export ──────────────────────────────────────────────────────────────

/**
 * `template` gives campaigns without a hand-built graph (auto-campaigns from the
 * GTM report) the standard connect → message sequence.
 */
export function buildCampaignGraph(
    campaign: CampaignRow,
    template?: 'connect-followup'
): { nodes: FlowNode[]; edges: Edge[] } {
    const senderCount = campaign.senders.length
    const senderNodeHeight = 120 + Math.max(0, senderCount - 1) * 50
    const firstActionY = 318 + senderNodeHeight + 80

    const setupNodes: FlowNode[] = [
        {
            id: 'start',
            type: 'small',
            position: { x: 300, y: 40 },
            data: { label: 'Start', isStart: true, hideAddButton: true } as SmallNodeData,
        },
        {
            id: 'add-contacts',
            type: 'contact-list',
            position: { x: 300, y: 140 },
            data: {
                listName: campaign.contactList?.name ?? campaign.name,
                linkedInContacts: campaign.contactList?.linkedInContacts ?? (campaign.contactStats.inProgress + campaign.contactStats.done),
                companies: campaign.contactList?.companies ?? 0,
                completed: campaign.contactStats.done,
                inProgress: campaign.contactStats.inProgress,
                delayValue: 4,
                delayUnit: 'min',
            } as ContactListNodeData,
        },
        {
            id: 'assign-senders',
            type: 'sender-profile',
            position: { x: 300, y: 318 },
            data: {
                senders: campaign.senders.map(s => ({
                    id: s.id,
                    name: s.name,
                    avatarUrl: s.avatarUrl,
                    company: s.company ?? '',
                })),
                delayValue: 0,
                delayUnit: 'min',
            } as SenderProfileNodeData,
        },
    ]

    const setupEdges: Edge[] = [
        { id: 'e-start-contacts', source: 'start', target: 'add-contacts', style: ES },
        { id: 'e-contacts-senders', source: 'add-contacts', target: 'assign-senders', style: ES },
    ]

    const automationFns: Record<string, (y: number) => { nodes: FlowNode[]; edges: Edge[] }> = {
        c1: buildC1,
        c2: buildC2,
        c3: buildC3,
        c4: buildC4,
        c5: buildC5,
    }

    const buildFn = automationFns[campaign.id] ?? (template === 'connect-followup' ? buildC1 : undefined)
    if (!buildFn) {
        return { nodes: setupNodes, edges: setupEdges }
    }

    const { nodes: autoNodes, edges: autoEdges } = buildFn(firstActionY)
    return {
        nodes: [...setupNodes, ...autoNodes],
        edges: [...setupEdges, ...autoEdges],
    }
}
