'use client'

import { getSmoothStepPath, BaseEdge, type EdgeProps } from '@xyflow/react'

/**
 * Orthogonal edge with 8 px rounded corners — replaces the default Bezier edge.
 * Leaves source handles straight (no initial curve) and bends at 90°.
 */
export function RoundedEdge({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style,
    markerEnd,
}: EdgeProps) {
    const [edgePath] = getSmoothStepPath({
        sourceX,
        sourceY,
        targetX,
        targetY,
        sourcePosition,
        targetPosition,
        borderRadius: 8,
    })

    return (
        <BaseEdge
            id={id}
            path={edgePath}
            style={{ stroke: '#c7bfe9', strokeWidth: 1.5, ...style }}
            markerEnd={markerEnd}
        />
    )
}
