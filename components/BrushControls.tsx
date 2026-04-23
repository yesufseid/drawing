'use client'

interface BrushControlsProps {
  brushSize: number
  onBrushSizeChange: (size: number) => void
  brushColor: string
  onBrushColorChange: (color: string) => void
}

export default function BrushControls({
  brushSize,
  onBrushSizeChange,
  brushColor,
  onBrushColorChange,
}: BrushControlsProps) {
  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="space-y-2">
        <label className="text-xs sm:text-sm font-medium text-foreground block">
          Brush Size: <span className="font-bold text-accent">{brushSize}px</span>
        </label>
        <input
          type="range"
          min="1"
          max="50"
          value={brushSize}
          onChange={(e) => onBrushSizeChange(Number(e.target.value))}
          className="w-full h-2 sm:h-2 rounded-lg appearance-none bg-muted cursor-pointer"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs sm:text-sm font-medium text-foreground block">Color</label>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={brushColor}
            onChange={(e) => onBrushColorChange(e.target.value)}
            className="w-14 h-12 sm:w-12 sm:h-10 rounded cursor-pointer border-2 border-border"
          />
          <span className="text-xs sm:text-sm text-muted-foreground font-mono">{brushColor}</span>
        </div>
      </div>
    </div>
  )
}
