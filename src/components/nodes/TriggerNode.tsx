'use client'

import { Handle, Position, type NodeProps } from '@xyflow/react'

export function TriggerNode({ data }: NodeProps) {
    return (
        <div className="bg-violet-600 border border-violet-400 rounded-xl px-4 py-3 min-w-[160px] shadow-lg">
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <span className="text-lg">{String(data.icon ?? '⚡')}</span>
                <div>
                    <p className="text-xs text-violet-200 uppercase tracking-wider">Trigger</p>
                    <p>{String(data.label)}</p>
                </div>
            </div>
            <Handle type="source" position={Position.Right} className="!bg-violet-300" />
        </div>
    )
}
