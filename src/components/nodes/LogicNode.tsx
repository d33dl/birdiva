'use client'

import { Handle, Position, type NodeProps } from '@xyflow/react'

export function LogicNode({ data }: NodeProps) {
    return (
        <div className="bg-amber-600 border border-amber-400 rounded-xl px-4 py-3 min-w-[160px] shadow-lg">
            <Handle type="target" position={Position.Left} className="!bg-amber-300" />
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <span className="text-lg">{String(data.icon ?? '🔀')}</span>
                <div>
                    <p className="text-xs text-amber-200 uppercase tracking-wider">Logic</p>
                    <p>{String(data.label)}</p>
                </div>
            </div>
            <Handle type="source" position={Position.Right} id="true" className="!bg-green-400 !top-[35%]" />
            <Handle type="source" position={Position.Right} id="false" className="!bg-red-400 !top-[65%]" />
        </div>
    )
}
