'use client'

import { X, RotateCw } from 'lucide-react'

export interface FunnyPartData {
  id: string
  type: 'eyes' | 'nose' | 'mouth' | 'hair'
  x: number
  y: number
  size: number
  rotation: number
  customSrc?: string
}

interface FunnyPartProps {
  part: FunnyPartData
  isSelected: boolean
  onSelect: () => void
  onDrag: (dx: number, dy: number) => void
  onResize: (newSize: number) => void
  onRotate: (newRotation: number) => void
  onDelete: () => void
}

export default function FunnyPart({
  part,
  isSelected,
  onSelect,
  onDrag,
  onResize,
  onRotate,
  onDelete,
}: FunnyPartProps) {
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return // Only left click
    e.stopPropagation()
    onSelect()

    const startX = e.clientX
    const startY = e.clientY

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX
      const dy = moveEvent.clientY - startY
      onDrag(dx, dy)
    }

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  const renderPart = () => {
    const size = part.size

    // Render custom image if provided
    if (part.customSrc) {
      return (
        <img
          src={part.customSrc}
          alt="Custom part"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            objectFit: 'cover',
          }}
          className="rounded"
          draggable={false}
        />
      )
    }

    switch (part.type) {
      case 'eyes':
        return (
          <svg
            width={size}
            height={size * 0.6}
            viewBox="0 0 100 60"
            className="fill-current"
          >
            <circle cx="25" cy="30" r="15" fill="currentColor" />
            <circle cx="75" cy="30" r="15" fill="currentColor" />
            <circle cx="28" cy="28" r="8" fill="white" />
            <circle cx="78" cy="28" r="8" fill="white" />
          </svg>
        )
      case 'nose':
        return (
          <svg width={size * 0.6} height={size} viewBox="0 0 30 50">
            <polygon points="15,0 25,35 5,35" fill="currentColor" />
          </svg>
        )
      case 'mouth':
        return (
          <svg width={size} height={size * 0.5} viewBox="0 0 100 50">
            <path
              d="M 10 30 Q 50 50 90 30"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        )
      case 'hair':
        return (
          <svg width={size * 1.2} height={size * 0.8} viewBox="0 0 120 80">
            <path
              d="M 10 20 Q 20 0 40 5 Q 60 0 80 8 Q 100 0 110 20"
              fill="currentColor"
            />
            <rect x="10" y="20" width="100" height="30" fill="currentColor" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div
      className={`absolute cursor-move transition-all ${
        isSelected ? 'ring-2 ring-accent' : ''
      }`}
      style={{
        left: `${part.x}px`,
        top: `${part.y}px`,
        transform: `rotate(${part.rotation}deg)`,
      }}
      onMouseDown={handleMouseDown}
    >
      <div className="text-black select-none">{renderPart()}</div>

      {isSelected && (
        <div className="absolute -top-8 left-0 flex gap-1 bg-white rounded shadow-lg p-1">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onRotate((part.rotation + 45) % 360)
            }}
            className="p-1 hover:bg-gray-200 rounded"
            title="Rotate"
          >
            <RotateCw size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            className="p-1 hover:bg-red-200 rounded"
            title="Delete"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {isSelected && (
        <input
          type="range"
          min="20"
          max="200"
          value={part.size}
          onChange={(e) => onResize(Number(e.target.value))}
          className="absolute -bottom-8 left-0 w-32 h-1"
          title="Resize"
        />
      )}
    </div>
  )
}
