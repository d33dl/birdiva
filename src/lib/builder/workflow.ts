import type { Node, Edge } from '@xyflow/react'
import type { ActionNodeData } from '@/components/builder/nodes/ActionNode'

// ─── Public types ─────────────────────────────────────────────────────────────

export type ActionType =
    | 'connection_request'
    | 'send_message'
    | 'send_notification'
    | 'end_automation'
    | 'delay'

export interface WorkflowStep {
    id: string
    type: ActionType
    /** Minutes to wait before executing this step (0 = immediate). */
    delayMinutes: number
    /** Populated only for send_message steps. */
    message?: string
}

export interface WorkflowEdge {
    source: string
    /** The condition handle id on the source node (e.g. 'connected', 'not-connected'). */
    sourceHandle: string | null | undefined
    target: string
}

export interface CampaignWorkflow {
    /** Serialized action steps (Start/setup nodes are excluded). */
    steps: WorkflowStep[]
    /** Directed edges between steps, including condition branches. */
    edges: WorkflowEdge[]
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const ICON_TO_ACTION: Record<string, ActionType> = {
    person_add: 'connection_request',
    mail:       'send_message',
    add_alert:  'send_notification',
    block:      'end_automation',
}

function parseDelayMinutes(delay?: string): number {
    if (!delay) return 0
    const m = delay.match(/^(\d+)/)
    return m ? parseInt(m[1], 10) : 0
}

// ─── Serializer ───────────────────────────────────────────────────────────────

/**
 * Converts the React Flow graph into a backend-executable workflow definition.
 *
 * Only `action` nodes become workflow steps. SmallNodes (Start, Delay, setup
 * nodes) are excluded from steps but Delay SmallNodes are mapped to a synthetic
 * `delay` step so the backend knows to pause before the next step.
 *
 * Edges between non-action nodes (e.g. Start → Add contact list) are excluded.
 */
export function serializeWorkflow(nodes: Node[], edges: Edge[]): CampaignWorkflow {
    const steps: WorkflowStep[] = []

    for (const node of nodes) {
        if (node.type === 'action') {
            const d = node.data as ActionNodeData
            const type = ICON_TO_ACTION[d.icon as string]
            if (!type) continue
            steps.push({
                id: node.id,
                type,
                delayMinutes: parseDelayMinutes(d.delay as string | undefined),
                ...(type === 'send_message' && d.placeholder
                    ? { message: d.placeholder as string }
                    : {}),
            })
        } else if (node.type === 'small') {
            const label = (node.data as { label?: string }).label ?? ''
            if (label.startsWith('Delay:')) {
                const mins = parseDelayMinutes(label.replace('Delay:', '').trim())
                steps.push({ id: node.id, type: 'delay', delayMinutes: mins })
            }
            // Start / setup nodes → excluded
        }
    }

    const stepIds = new Set(steps.map((s) => s.id))

    const workflowEdges: WorkflowEdge[] = edges
        .filter((e) => stepIds.has(e.source) && stepIds.has(e.target))
        .map((e) => ({
            source: e.source,
            sourceHandle: e.sourceHandle,
            target: e.target,
        }))

    return { steps, edges: workflowEdges }
}
