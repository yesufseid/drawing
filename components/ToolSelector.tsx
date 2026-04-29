'use client'

import { Pen, Eraser, Move } from 'lucide-react'

type Tool = 'draw' | 'erase' | 'move'

interface ToolSelectorProps {
  activeTool: Tool
  onToolChange: (tool: Tool) => void
}

export default function ToolSelector({
  activeTool,
  onToolChange,
}: ToolSelectorProps) {
  const tools = [
    { id: 'draw', label: 'Draw', icon: Pen },
    { id: 'erase', label: 'Erase', icon: Eraser },
    { id: 'move', label: 'Move', icon: Move },
  ] as const

  return (
    <div className="flex flex-wrap gap-2 sm:gap-3">
      {tools.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onToolChange(id)}
          title={label}
          className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg transition-all text-xs sm:text-sm font-medium ${
            activeTool === id
              ? 'bg-primary text-primary-foreground shadow-md'
              : 'bg-secondary text-secondary-foreground hover:opacity-80'
          }`}
        >
          <Icon size={16} className="sm:block hidden" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  )
}

export type { Tool }
