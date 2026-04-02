'use client'

import { createContext, useContext } from 'react'
import type { ContactListItem, SenderProfile } from '@/lib/mock-data/builder'

export type BuilderDrawerType = 'contact-list' | 'assign-senders'
export type { ContactListItem, SenderProfile }

interface BuilderContextValue {
  openDrawer: (type: BuilderDrawerType) => void
  selectedNodeId: string | null
  selectNode: (id: string | null) => void
  updateNodeData: (nodeId: string, patch: Record<string, unknown>) => void
  replaceNode: (nodeId: string, newType: string, newData: Record<string, unknown>) => void
  removeSenderFromNode: (nodeId: string, senderId: string) => void
  addSendersToNode: (nodeId: string, newSenders: SenderProfile[]) => void
  deleteNode: (nodeId: string) => void
}

export const BuilderContext = createContext<BuilderContextValue>({
  openDrawer: () => {},
  selectedNodeId: null,
  selectNode: () => {},
  updateNodeData: () => {},
  replaceNode: () => {},
  removeSenderFromNode: () => {},
  addSendersToNode: () => {},
  deleteNode: () => {},
})

export function useBuilderContext() {
  return useContext(BuilderContext)
}
