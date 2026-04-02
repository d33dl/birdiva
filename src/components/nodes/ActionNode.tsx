'use client'

import { Handle, Position, type NodeProps } from '@xyflow/react'

export function ActionNode({ data }: NodeProps) {
    return (
        <div className="bg-blue-600 border border-blue-400 rounded-xl px-4 py-3 min-w-[160px] shadow-lg">
            <Handle type="target" position={Position.Left} className="!bg-blue-300" />
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <span className="text-lg">{String(data.icon ?? '⚙️')}</span>
                <div>
                    <p className="text-xs text-blue-200 uppercase tracking-wider">Action</p>
                    <p>{String(data.label)}</p>
                </div>
            </div>
            <Handle type="source" position={Position.Right} className="!bg-blue-300" />
        </div>
    )
}
