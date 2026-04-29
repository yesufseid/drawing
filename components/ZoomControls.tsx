'use client'

import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react'

interface ZoomControlsProps {
  zoom: number
  onZoomIn: () => void
  onZoomOut: () => void
  onZoomReset: () => void
}

export default function ZoomControls({
  zoom,
  onZoomIn,
  onZoomOut,
  onZoomReset,
}: ZoomControlsProps) {
  return (
    <div className="flex flex-col gap-2 sm:gap-3">
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onZoomOut}
          disabled={zoom <= 50}
          title="Zoom out"
          className="p-2 sm:p-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ZoomOut size={16} />
        </button>

        <div className="flex-1">
          <input
            type="range"
            min="50"
            max="200"
            value={zoom}
            onChange={(e) => {
              const newZoom = Number(e.target.value)
              if (newZoom > zoom) onZoomIn()
              else onZoomOut()
            }}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <button
          onClick={onZoomIn}
          disabled={zoom >= 200}
          title="Zoom in"
          className="p-2 sm:p-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ZoomIn size={16} />
        </button>
      </div>

      <div className="text-center">
        <span className="text-xs sm:text-sm text-muted-foreground font-medium">
          {zoom}%
        </span>
      </div>

      <button
        onClick={onZoomReset}
        className="flex items-center justify-center gap-1.5 px-3 py-2 bg-muted text-muted-foreground rounded-lg hover:opacity-80 transition-opacity text-xs sm:text-sm"
      >
        <RotateCcw size={14} />
        Reset
      </button>
    </div>
  )
}
