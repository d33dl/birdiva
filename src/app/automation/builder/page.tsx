'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useState, useEffect, useCallback, Suspense } from 'react'
import {
    ReactFlow,
    Background,
    BackgroundVariant,
    addEdge,
    useNodesState,
    useEdgesState,
    type Connection,
    type Edge,
    type Node,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import { Icon } from '@/components/ui/Icon'
import { SmallNode, type SmallNodeData } from '@/components/builder/nodes/SmallNode'
import { ActionNode, type ActionNodeData } from '@/components/builder/nodes/ActionNode'
import { SenderProfileNode, type SenderProfileNodeData } from '@/components/builder/nodes/SenderProfileNode'
import { ContactListNode, type ContactListNodeData } from '@/components/builder/nodes/ContactListNode'
import { BuilderContext, type BuilderDrawerType } from '@/components/builder/BuilderContext'
import { ContactListDrawer } from '@/components/builder/ContactListDrawer'
import { AssignSendersDrawer } from '@/components/builder/AssignSendersDrawer'
import { NodeSettingsDrawer } from '@/components/builder/NodeSettingsDrawer'
import { RoundedEdge } from '@/components/builder/nodes/RoundedEdge'
import { Toast } from '@/components/ui/Toast'
import type { CampaignTemplateId } from '@/components/automation/NewCampaignDrawer'
import { serializeWorkflow } from '@/lib/builder/workflow'
import type { ContactListItem, SenderProfile } from '@/lib/mock-data/builder'
import { buildCampaignGraph } from '@/lib/builder/campaignGraphs'
import { MOCK_CAMPAIGNS_LIST } from '@/lib/mock-data/campaigns'

// ─── Top bar ──────────────────────────────────────────────────────────────────

/** Floating nameplate card — overlaid inside the canvas at top-left (Figma 14180:10753) */
function BuilderNameplate({ campaignName, onBack, onSave, onNameChange }: {
    campaignName: string
    onBack: () => void
    onSave: () => void
    onNameChange: (name: string) => void
}) {
    const [editing, setEditing] = useState(false)
    const [draft, setDraft] = useState(campaignName)

    useEffect(() => { setDraft(campaignName) }, [campaignName])

    function commit() {
        const trimmed = draft.trim() || campaignName
        onNameChange(trimmed)
        setDraft(trimmed)
        setEditing(false)
    }

    return (
        <div style={{
            width: 374,
            height: 72,
            backgroundColor: '#ffffff',
            borderRadius: 8,
            boxShadow: '0px 4px 12px 0px rgba(0,0,0,0.12)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            paddingLeft: 12,
            paddingRight: 12,
            paddingTop: 8,
            paddingBottom: 8,
            boxSizing: 'border-box',
            fontFamily: '"Google Sans Flex", sans-serif',
        }}>
            {/* Back arrow */}
            <button
                type="button"
                onClick={onBack}
                style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#2e2a41',
                    padding: 0,
                    flexShrink: 0,
                    width: 24,
                    height: 24,
                }}
            >
                <Icon name="arrow_back" size={24} />
            </button>

            {/* Campaign name input field */}
            <div
                style={{
                    width: 240,
                    minHeight: 44,
                    border: '1px solid #c7bfe9',
                    borderRadius: 8,
                    padding: '12px 16px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    flexShrink: 0,
                    cursor: 'text',
                    overflow: 'hidden',
                }}
                onClick={() => !editing && setEditing(true)}
            >
                {editing ? (
                    <input
                        autoFocus
                        value={draft}
                        onChange={e => setDraft(e.target.value)}
                        onBlur={commit}
                        onKeyDown={e => { if (e.key === 'Enter') commit() }}
                        style={{
                            width: '100%',
                            fontSize: 15,
                            color: '#2e2a41',
                            border: 'none',
                            background: 'none',
                            outline: 'none',
                            fontFamily: '"Google Sans Flex", sans-serif',
                            lineHeight: '20px',
                            padding: 0,
                        }}
                    />
                ) : (
                    <span style={{
                        fontSize: 15,
                        color: campaignName ? '#2e2a41' : '#7e7c8b',
                        lineHeight: '20px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        width: '100%',
                        userSelect: 'none',
                    }}>
                        {campaignName || 'New campaign'}
                    </span>
                )}
            </div>

            {/* Save button */}
            <button
                type="button"
                onClick={onSave}
                style={{
                    flex: 1,
                    minHeight: 44,
                    backgroundColor: '#7b61ff',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: 8,
                    padding: '12px 16px',
                    fontSize: 15,
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontFamily: '"Google Sans Flex", sans-serif',
                    lineHeight: '20px',
                    whiteSpace: 'nowrap',
                }}
            >
                Save
            </button>
        </div>
    )
}

// ─── Node & edge types ────────────────────────────────────────────────────────

const nodeTypes = {
    small: SmallNode,
    action: ActionNode,
    'sender-profile': SenderProfileNode,
    'contact-list': ContactListNode,
}

const edgeTypes = { default: RoundedEdge }

// ─── Template definitions ─────────────────────────────────────────────────────

type FlowNode = Node<SmallNodeData | ActionNodeData | ContactListNodeData | SenderProfileNodeData>

const COMMON_STATS = [
    { label: 'Completed', value: 0, color: '#41dbb6' },
    { label: 'In progress', value: 0, color: '#7b61ff' },
]

// All x positions are horizontal centers of each node (matches nodeOrigin={[0.5, 0]}).
// ActionNode is always 288 px wide. SmallNode pill width varies by content.

const CONNECT_FOLLOWUP_NODES: FlowNode[] = [
    {
        id: 'start',
        type: 'small',
        position: { x: 280, y: 40 },
        data: { label: 'Start', isStart: true } satisfies SmallNodeData,
    },
    {
        id: 'conn-req',
        type: 'action',
        position: { x: 280, y: 130 },
        data: {
            icon: 'person_add',
            title: 'Connection request',
            delay: '1 min',
            stats: [
                { label: 'Skipped',     value: 0, color: '#2e2a41' },
                { label: 'Complete',    value: 0, color: '#41dbb6' },
                { label: 'In progress', value: 0, color: '#7b61ff' },
            ],
            bottomHandleSemantic: 'after-connection-request',
        } satisfies ActionNodeData,
    },
    {
        id: 'check-conn',
        type: 'action',
        position: { x: 280, y: 360 },
        data: {
            icon: 'person_check',
            title: 'Check connection',
            stats: COMMON_STATS,
            conditions: [
                { id: 'not-connected', semantic: 'not-connected', label: 'Not connected', iconName: 'chat_error', iconColor: '#ff6f9a' },
                { id: 'connected',     semantic: 'connected',     label: 'Connected',     iconName: 'check',      iconColor: '#41dbb6' },
            ],
        } satisfies ActionNodeData,
    },
    {
        id: 'send-msg',
        type: 'action',
        position: { x: 624, y: 680 },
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
                { id: 'didnt-open', semantic: 'didnt-open', label: "Didn't open", iconName: 'chat_error', iconColor: '#ff6f9a' },
                { id: 'opened',     semantic: 'opened',     label: 'Opened',      iconName: 'check',      iconColor: '#41dbb6' },
            ],
        } satisfies ActionNodeData,
    },
    {
        id: 'end',
        type: 'action',
        position: { x: 280, y: 680 },
        data: {
            icon: 'block',
            title: 'End automation',
            delay: '0 min',
            stats: COMMON_STATS,
            hideOutputButton: true,
        } satisfies ActionNodeData,
    },
    {
        id: 'notify',
        type: 'action',
        position: { x: 624, y: 1080 },
        data: {
            icon: 'add_alert',
            title: 'Send me notification',
            delay: '0 min',
            stats: COMMON_STATS,
            hideOutputButton: true,
        } satisfies ActionNodeData,
    },
]

const CONNECT_FOLLOWUP_EDGES: Edge[] = [
    { id: 'e-start-conn',   source: 'start',      target: 'conn-req',  style: { stroke: '#c7bfe9', strokeWidth: 1.5 } },
    { id: 'e-conn-check',   source: 'conn-req',   target: 'check-conn', sourceHandle: 'after-connection-request', style: { stroke: '#c7bfe9', strokeWidth: 1.5 } },
    { id: 'e-check-end',    source: 'check-conn', target: 'end',        sourceHandle: 'not-connected', style: { stroke: '#c7bfe9', strokeWidth: 1.5 } },
    { id: 'e-check-msg',    source: 'check-conn', target: 'send-msg',   sourceHandle: 'connected',     style: { stroke: '#c7bfe9', strokeWidth: 1.5 } },
    { id: 'e-msg-notify',   source: 'send-msg',   target: 'notify',     sourceHandle: 'opened',        style: { stroke: '#c7bfe9', strokeWidth: 1.5 } },
]

// ── Initial 3-node setup canvas (shown for all new campaigns) ─────────────────
// All centered at x=300; with nodeOrigin={[0.5, 0]} handles align perfectly.

const SETUP_NODES: FlowNode[] = [
    {
        id: 'start',
        type: 'small',
        position: { x: 300, y: 40 },
        data: { label: 'Start', isStart: true, hideAddButton: true } satisfies SmallNodeData,
    },
    {
        id: 'add-contacts',
        type: 'small',
        position: { x: 300, y: 140 },
        data: {
            label: 'Add contact list',
            setupIcon: 'contact_page',
            drawerType: 'contact-list',
            hideAddButton: true,
        } satisfies SmallNodeData,
    },
    {
        id: 'assign-senders',
        type: 'small',
        position: { x: 300, y: 256 },
        data: {
            label: 'Assign senders',
            setupIcon: 'group',
            drawerType: 'assign-senders',
        } satisfies SmallNodeData,
    },
]

const SETUP_EDGES: Edge[] = [
    { id: 'e-start-contacts',   source: 'start',        target: 'add-contacts',   style: { stroke: '#c7bfe9', strokeWidth: 1.5 } },
    { id: 'e-contacts-senders', source: 'add-contacts', target: 'assign-senders', style: { stroke: '#c7bfe9', strokeWidth: 1.5 } },
]

const MANUAL_NODES = SETUP_NODES
const MANUAL_EDGES = SETUP_EDGES

function getInitialGraph(
    template: string | null,
    campaignId: string | null,
): { nodes: FlowNode[]; edges: Edge[] } {
    if (campaignId) {
        const campaign = MOCK_CAMPAIGNS_LIST.find(c => c.id === campaignId)
        if (campaign) return buildCampaignGraph(campaign) as { nodes: FlowNode[]; edges: Edge[] }
    }
    if (template === 'connect-followup') {
        return { nodes: CONNECT_FOLLOWUP_NODES, edges: CONNECT_FOLLOWUP_EDGES }
    }
    return { nodes: MANUAL_NODES, edges: MANUAL_EDGES }
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BuilderPage() {
    return (
        <Suspense fallback={<div style={{ flex: 1, background: '#fbfaff' }} />}>
            <BuilderCanvas />
        </Suspense>
    )
}

function BuilderCanvas() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const template = searchParams.get('template') as CampaignTemplateId | null
    const campaignId = searchParams.get('campaign')

    const [activeDrawer, setActiveDrawer] = useState<BuilderDrawerType | null>(null)
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
    const [addSenderDrawerOpen, setAddSenderDrawerOpen] = useState(false)
    const [addSenderTargetNodeId, setAddSenderTargetNodeId] = useState<string | null>(null)
    const [saved, setSaved] = useState(false)

    const initialCampaignName = (campaignId ? MOCK_CAMPAIGNS_LIST.find(c => c.id === campaignId)?.name : null)
        ?? (template === 'connect-followup' ? 'Connect and follow-up' : 'New campaign')
    const [campaignName, setCampaignName] = useState(initialCampaignName)

    const { nodes: initNodes, edges: initEdges } = getInitialGraph(template, campaignId)
    const [nodes, setNodes, onNodesChange] = useNodesState(initNodes)
    const [edges, setEdges, onEdgesChange] = useEdgesState(initEdges)

    const onConnect = useCallback(
        (connection: Connection) =>
            setEdges((eds) =>
                addEdge({ ...connection, style: { stroke: '#c7bfe9', strokeWidth: 1.5 } }, eds)
            ),
        [setEdges]
    )

    function handleBack() {
        router.push('/automation/automation')
    }

    function handleSave() {
        const result = serializeWorkflow(nodes, edges)
        console.log('Campaign workflow:', JSON.stringify(result, null, 2))
        setSaved(true)
        setTimeout(() => router.push('/automation/automation'), 2000)
    }

    // ─── Context callbacks ────────────────────────────────────────────────────

    function selectNode(id: string | null) {
        setSelectedNodeId(id)
    }

    function updateNodeData(nodeId: string, patch: Record<string, unknown>) {
        setNodes(nds => nds.map(n => n.id === nodeId ? { ...n, data: { ...n.data, ...patch } } : n))
    }

    function replaceNode(nodeId: string, newType: string, newData: Record<string, unknown>) {
        setNodes(nds => nds.map(n => n.id === nodeId ? ({ ...n, type: newType, data: newData } as unknown as FlowNode) : n))
        setSelectedNodeId(null)
    }

    function removeSenderFromNode(nodeId: string, senderId: string) {
        setNodes(nds => nds.map(n => {
            if (n.id !== nodeId) return n
            const senders = (n.data as unknown as { senders: { id: string }[] }).senders.filter(s => s.id !== senderId)
            return { ...n, data: { ...n.data, senders } } as unknown as FlowNode
        }))
    }

    function deleteNode(nodeId: string) {
        setNodes(nds => nds.filter(n => n.id !== nodeId))
        setEdges(eds => eds.filter(e => e.source !== nodeId && e.target !== nodeId))
        setSelectedNodeId(null)
    }

    function addSendersToNode(nodeId: string, newSenders: SenderProfile[]) {
        setNodes(nds => nds.map(n => {
            if (n.id !== nodeId) return n
            const existing = (n.data as unknown as { senders: { id: string }[] }).senders
            const toAdd = newSenders.filter(s => !existing.some(e => e.id === s.id))
            return { ...n, data: { ...n.data, senders: [...existing, ...toAdd] } } as unknown as FlowNode
        }))
    }

    // ─── Drawer confirm handlers ──────────────────────────────────────────────

    function handleContactListConfirm(list: ContactListItem) {
        // ContactListNode card ~160px tall vs SmallNode pill ~38px → push nodes below down
        const CONTACT_LIST_HEIGHT = 160
        const SMALL_NODE_HEIGHT = 38
        const delta = CONTACT_LIST_HEIGHT - SMALL_NODE_HEIGHT

        setNodes(nds => {
            const target = nds.find(n => n.id === 'add-contacts')
            const targetY = target?.position.y ?? 0
            return nds.map(n => {
                if (n.id === 'add-contacts') {
                    return { ...n, type: 'contact-list', data: {
                        listName: list.name,
                        linkedInContacts: list.linkedInContacts,
                        companies: list.companies,
                        completed: 0,
                        inProgress: list.linkedInContacts,
                        delayValue: 4,
                        delayUnit: 'min',
                    } as ContactListNodeData } as unknown as FlowNode
                }
                if (n.position.y > targetY) {
                    return { ...n, position: { ...n.position, y: n.position.y + delta } }
                }
                return n
            })
        })
        setActiveDrawer(null)
    }

    function handleSendersConfirm(senders: SenderProfile[]) {
        // SenderProfileNode height grows with sender count: base 120px + 50px per extra sender
        const SMALL_NODE_HEIGHT = 38
        const senderNodeHeight = 120 + Math.max(0, senders.length - 1) * 50
        const delta = senderNodeHeight - SMALL_NODE_HEIGHT

        setNodes(nds => {
            const target = nds.find(n => n.id === 'assign-senders')
            const targetY = target?.position.y ?? 0
            return nds.map(n => {
                if (n.id === 'assign-senders') {
                    return { ...n, type: 'sender-profile', data: {
                        senders,
                        delayValue: 0,
                        delayUnit: 'min',
                    } as SenderProfileNodeData } as unknown as FlowNode
                }
                if (n.position.y > targetY) {
                    return { ...n, position: { ...n.position, y: n.position.y + delta } }
                }
                return n
            })
        })
        setActiveDrawer(null)
    }

    function handleAddMoreSenders(newSenders: SenderProfile[]) {
        if (addSenderTargetNodeId) addSendersToNode(addSenderTargetNodeId, newSenders)
        setAddSenderDrawerOpen(false)
    }

    // ─── Node click handler ───────────────────────────────────────────────────

    function handleNodeClick(_: React.MouseEvent, node: Node) {
        const data = node.data as Record<string, unknown>
        // Skip SmallNodes with setupIcon (those open drawers via their own click handler)
        if (node.type === 'small' && data.setupIcon) return
        // Skip Start node
        if (node.type === 'small' && data.isStart) return
        setSelectedNodeId(node.id)
    }

    const campaign = campaignId ? MOCK_CAMPAIGNS_LIST.find(c => c.id === campaignId) : null

    // Compute existingSenderIds for the "add more" drawer
    const existingSenderIds = addSenderTargetNodeId
        ? ((nodes.find(n => n.id === addSenderTargetNodeId)?.data as { senders?: { id: string }[] })?.senders ?? []).map(s => s.id)
        : []

    return (
        <BuilderContext.Provider value={{
            openDrawer: setActiveDrawer,
            selectedNodeId,
            selectNode,
            updateNodeData,
            replaceNode,
            removeSenderFromNode,
            addSendersToNode,
            deleteNode,
        }}>
            <div style={{ height: '100%', backgroundColor: '#fbfaff', overflow: 'hidden', padding: 20, boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
                {/* Canvas with border + nameplate overlay */}
                <div style={{ flex: 1, position: 'relative', border: '1px solid #c7bfe9', borderRadius: 20, overflow: 'hidden' }}>
                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        onNodesChange={onNodesChange}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        onNodeClick={handleNodeClick}
                        onPaneClick={() => setSelectedNodeId(null)}
                        nodeTypes={nodeTypes}
                        edgeTypes={edgeTypes}
                        nodeOrigin={[0.5, 0]}
                        fitView
                        fitViewOptions={{ padding: 0.3, maxZoom: 0.85 }}
                        nodesConnectable={false}
                        connectOnClick={false}
                        style={{ backgroundColor: '#fbfaff' }}
                    >
                        <Background
                            variant={BackgroundVariant.Dots}
                            color="#e9e5ff"
                            gap={24}
                            size={1.5}
                        />
                    </ReactFlow>

                    {/* Nameplate overlay — top-left corner of canvas */}
                    <div style={{ position: 'absolute', top: 23, left: 23, zIndex: 10 }}>
                        <BuilderNameplate
                            campaignName={campaignName}
                            onBack={handleBack}
                            onSave={handleSave}
                            onNameChange={setCampaignName}
                        />
                    </div>
                </div>
            </div>

            {/* Save toast */}
            {saved && (
                <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}>
                    <Toast state="success" title="Campaign saved" description={campaignName} />
                </div>
            )}

            {/* Drawers */}
            <ContactListDrawer
                open={activeDrawer === 'contact-list'}
                onClose={() => setActiveDrawer(null)}
                onConfirm={handleContactListConfirm}
            />
            <AssignSendersDrawer
                open={activeDrawer === 'assign-senders'}
                onClose={() => setActiveDrawer(null)}
                onConfirm={handleSendersConfirm}
            />
            <AssignSendersDrawer
                mode="add-more"
                open={addSenderDrawerOpen}
                onClose={() => setAddSenderDrawerOpen(false)}
                onConfirm={handleAddMoreSenders}
                existingSenderIds={existingSenderIds}
            />
            <NodeSettingsDrawer
                open={selectedNodeId !== null}
                onClose={() => setSelectedNodeId(null)}
                node={nodes.find(n => n.id === selectedNodeId) ?? null}
                onOpenAddSender={() => { setAddSenderTargetNodeId(selectedNodeId); setAddSenderDrawerOpen(true) }}
            />
        </BuilderContext.Provider>
    )
}
