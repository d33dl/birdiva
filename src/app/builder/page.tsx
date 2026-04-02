'use client'

import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    addEdge,
    useNodesState,
    useEdgesState,
    type Connection,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { useCallback } from 'react'
import { TriggerNode } from '@/components/nodes/TriggerNode'
import { ActionNode } from '@/components/nodes/ActionNode'
import { LogicNode } from '@/components/nodes/LogicNode'

const nodeTypes = {
    trigger: TriggerNode,
    action: ActionNode,
    logic: LogicNode,
}

const initialNodes = [
    {
        id: '1',
        type: 'trigger',
        position: { x: 100, y: 200 },
        data: { label: 'New Connection', icon: '🔗' },
    },
]

const initialEdges: never[] = []

export default function BuilderPage() {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

    const onConnect = useCallback(
        (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
        [setEdges]
    )

    return (
        <div className="w-full h-screen bg-gray-950">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                nodeTypes={nodeTypes}
                fitView
                className="bg-gray-950"
            >
                <Background color="#374151" gap={20} />
                <Controls className="bg-gray-800 border-gray-700" />
                <MiniMap className="bg-gray-800" />
            </ReactFlow>
        </div>
    )
}
