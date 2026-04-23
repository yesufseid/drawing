'use client'

import { useRef, useState } from 'react'
import CanvasLayer from './CanvasLayer'
import DrawingLayer from './DrawingLayer'
import BrushControls from './BrushControls'
import ActionButtons from './ActionButtons'

interface DrawingCanvasProps {
  uploadedImage: string
  onImageChange: () => void
}

export default function DrawingCanvas({
  uploadedImage,
  onImageChange,
}: DrawingCanvasProps) {
  const imageCanvasRef = useRef<HTMLCanvasElement>(null)
  const drawCanvasRef = useRef<HTMLCanvasElement>(null)
  const [brushSize, setBrushSize] = useState(3)
  const [brushColor, setBrushColor] = useState('#000000')
  const [canvasDimensions, setCanvasDimensions] = useState({ width: 0, height: 0 })
  const [showImage, setShowImage] = useState(true)
  const [history, setHistory] = useState<ImageData[]>([])

  const handleDimensionsChange = (width: number, height: number) => {
    setCanvasDimensions({ width, height })
  }

  const handleHistoryChange = (newHistory: ImageData[]) => {
    setHistory((prev) => [...prev, ...newHistory].slice(-20))
  }

  const handleUndo = () => {
    if (history.length <= 1) return

    const canvas = drawCanvasRef.current
    if (!canvas) return

    const newHistory = history.slice(0, -1)
    setHistory(newHistory)

    const ctx = canvas.getContext('2d')
    if (ctx && newHistory.length > 0) {
      ctx.putImageData(newHistory[newHistory.length - 1], 0, 0)
    }
  }

  const handleClear = () => {
    const canvas = drawCanvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      setHistory([ctx.getImageData(0, 0, canvas.width, canvas.height)])
    }
  }

  const handleDownload = () => {
    if (!imageCanvasRef.current || !drawCanvasRef.current) return

    const tempCanvas = document.createElement('canvas')
    tempCanvas.width = canvasDimensions.width
    tempCanvas.height = canvasDimensions.height

    const ctx = tempCanvas.getContext('2d')
    if (ctx) {
      ctx.drawImage(imageCanvasRef.current, 0, 0)
      ctx.drawImage(drawCanvasRef.current, 0, 0)
    }

    const link = document.createElement('a')
    link.href = tempCanvas.toDataURL('image/png')
    link.download = 'sketch-drawing.png'
    link.click()
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Two-Layer Canvas */}
      <div className="flex justify-center overflow-x-auto">
        <div
          className="relative rounded-lg shadow-lg flex-shrink-0"
          style={{
            width: canvasDimensions.width,
            height: canvasDimensions.height,
            backgroundColor: showImage ? 'transparent' : 'white',
            maxWidth: '100vw',
            maxHeight: 'calc(100vh - 300px)',
          }}
        >
          {/* Background Image Canvas - Always mounted */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              opacity: showImage ? 1 : 0,
              pointerEvents: showImage ? 'auto' : 'none',
              transition: 'opacity 0.3s ease',
            }}
          >
            <CanvasLayer
              uploadedImage={uploadedImage}
              onDimensionsChange={handleDimensionsChange}
            />
          </div>

          {/* Drawing Layer - Always mounted */}
          {canvasDimensions.width > 0 && (
            <DrawingLayer
              width={canvasDimensions.width}
              height={canvasDimensions.height}
              brushSize={brushSize}
              brushColor={brushColor}
              onHistoryChange={handleHistoryChange}
            />
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="bg-card p-3 sm:p-6 rounded-lg border border-border space-y-3 sm:space-y-4">
        <BrushControls
          brushSize={brushSize}
          onBrushSizeChange={setBrushSize}
          brushColor={brushColor}
          onBrushColorChange={setBrushColor}
        />

        <ActionButtons
          showImage={showImage}
          onToggleImage={() => setShowImage(!showImage)}
          onUndo={handleUndo}
          onClear={handleClear}
          onDownload={handleDownload}
          onNewImage={onImageChange}
          canUndo={history.length > 1}
        />

        {/* Process Button (Bonus) */}
        <div className="pt-3 sm:pt-4 border-t border-border">
          <button className="w-full px-4 py-2 sm:py-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium text-sm sm:text-base">
            Process to AI Sketch
          </button>
          <p className="text-xs text-muted-foreground mt-2">
            Future feature: AI sketch conversion coming soon
          </p>
        </div>
      </div>
    </div>
  )
}
