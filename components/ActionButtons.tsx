'use client'

import { Download, RotateCcw, Undo2, Plus, Eye, EyeOff } from 'lucide-react'

interface ActionButtonsProps {
  showImage: boolean
  onToggleImage: () => void
  onUndo: () => void
  onClear: () => void
  onDownload: () => void
  onNewImage: () => void
  canUndo: boolean
}

export default function ActionButtons({
  showImage,
  onToggleImage,
  onUndo,
  onClear,
  onDownload,
  onNewImage,
  canUndo,
}: ActionButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
      <button
        onClick={onToggleImage}
        title={showImage ? 'Hide background image' : 'Show background image'}
        className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity text-xs sm:text-sm"
      >
        {showImage ? <EyeOff size={16} className="sm:block hidden" /> : <Eye size={16} className="sm:block hidden" />}
        <span className="block sm:hidden">{showImage ? 'Hide' : 'Show'}</span>
        <span className="hidden sm:block">{showImage ? 'Hide Image' : 'Show Image'}</span>
      </button>

      <button
        onClick={onUndo}
        disabled={!canUndo}
        title="Undo last action"
        className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm"
      >
        <Undo2 size={16} className="sm:block hidden" />
        <span>Undo</span>
      </button>

      <button
        onClick={onClear}
        title="Clear all drawings"
        className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:opacity-90 transition-opacity text-xs sm:text-sm"
      >
        <RotateCcw size={16} className="sm:block hidden" />
        <span>Clear</span>
      </button>

      <button
        onClick={onDownload}
        title="Download your drawing"
        className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity text-xs sm:text-sm"
      >
        <Download size={16} className="sm:block hidden" />
        <span>Download</span>
      </button>

      <button
        onClick={onNewImage}
        title="Upload a new image"
        className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 bg-muted text-muted-foreground rounded-lg hover:opacity-90 transition-opacity text-xs sm:text-sm"
      >
        <Plus size={16} className="sm:block hidden" />
        <span>New</span>
      </button>
    </div>
  )
}
