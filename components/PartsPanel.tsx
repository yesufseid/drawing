'use client'

import { FunnyPartData } from './FunnyPart'

interface PartsPanelProps {
  onAddPart: (type: FunnyPartData['type']) => void
}

export default function PartsPanel({ onAddPart }: PartsPanelProps) {
  const parts = [
    { id: 'eyes', label: 'Eyes', emoji: '👀' },
    { id: 'nose', label: 'Nose', emoji: '👃' },
    { id: 'mouth', label: 'Mouth', emoji: '😊' },
    { id: 'hair', label: 'Hair', emoji: '💇' },
  ] as const

  return (
    <div className="bg-card p-3 sm:p-4 rounded-lg border border-border">
      <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-3">
        Add Funny Parts
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {parts.map(({ id, label, emoji }) => (
          <button
            key={id}
            onClick={() => onAddPart(id)}
            className="flex flex-col items-center gap-1 p-2 sm:p-3 bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition-opacity text-xs sm:text-sm"
          >
            <span className="text-xl sm:text-2xl">{emoji}</span>
            <span className="font-medium">{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
