'use client'

import { useRef, useState } from 'react'
import { useEffect } from 'react'
import DrawingLayer from './DrawingLayer'
import ToolSelector, { type Tool } from './ToolSelector'
import BrushControls from './BrushControls'
import ActionButtons from './ActionButtons'
import ZoomControls from './ZoomControls'
import PartsPanel from './PartsPanel'
import FunnyPart, { type FunnyPartData } from './FunnyPart'

interface FaceEditorProps {
  uploadedImage: string
  onImageChange: () => void
}

export default function FaceEditor({
  uploadedImage,
  onImageChange,
}: FaceEditorProps) {
  const imageCanvasRef = useRef<HTMLCanvasElement>(null)
  const drawCanvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const [activeTool, setActiveTool] = useState<Tool>('draw')
  const [brushSize, setBrushSize] = useState(3)
  const [brushColor, setBrushColor] = useState('#000000')
  const [history, setHistory] = useState<ImageData[]>([])
  const [canvasDimensions, setCanvasDimensions] = useState({ width: 0, height: 0 })
  const [showImage, setShowImage] = useState(true)
  const [zoom, setZoom] = useState(100)
  const [funnyParts, setFunnyParts] = useState<FunnyPartData[]>([])
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null)
  const [customParts, setCustomParts] = useState<Array<{ id: string; src: string }>>([])
  const customPartInputRef = useRef<HTMLInputElement>(null)

  // Load image onto background canvas
  useEffect(() => {
    const canvas = imageCanvasRef.current
    if (!canvas) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      let width = img.width > 800 ? 800 : img.width
      let height = (width / img.width) * img.height

      // Constrain height to max 400px
      if (height > 500) {
        height = 500
        width = (height / img.height) * img.width
      }

      canvas.width = width
      canvas.height = height

      const drawCanvas = drawCanvasRef.current
      if (drawCanvas) {
        drawCanvas.width = width
        drawCanvas.height = height
      }

      setCanvasDimensions({ width, height })

      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height)
      }

      const drawCtx = drawCanvas?.getContext('2d')
      if (drawCtx) {
        setHistory([drawCtx.getImageData(0, 0, width, height)])
      }
    }
    img.src = uploadedImage
  }, [uploadedImage])

  const handleDimensionsChange = (w: number, h: number) => {
    setCanvasDimensions({ width: w, height: h })
  }

  const handleHistoryChange = (newHistory: ImageData[]) => {
    setHistory(newHistory)
  }

  const undo = () => {
    const canvas = drawCanvasRef.current
    if (!canvas || history.length <= 1) return

    const newHistory = history.slice(0, -1)
    setHistory(newHistory)

    const ctx = canvas.getContext('2d')
    if (ctx && newHistory.length > 0) {
      ctx.putImageData(newHistory[newHistory.length - 1], 0, 0)
    }
  }

  const clearDrawing = () => {
    const canvas = drawCanvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      setHistory([ctx.getImageData(0, 0, canvas.width, canvas.height)])
    }
  }

  const downloadImage = () => {
    const imgCanvas = imageCanvasRef.current
    const drawCanvas = drawCanvasRef.current
    const container = containerRef.current

    if (!imgCanvas || !drawCanvas || !container) return

    const tempCanvas = document.createElement('canvas')
    tempCanvas.width = imgCanvas.width
    tempCanvas.height = imgCanvas.height

    const ctx = tempCanvas.getContext('2d')
    if (ctx) {
      // Draw background image
      ctx.drawImage(imgCanvas, 0, 0)
      // Draw drawing layer
      ctx.drawImage(drawCanvas, 0, 0)

      // Draw funny parts
      funnyParts.forEach((part) => {
        const x = part.x
        const y = part.y
        const size = part.size

        ctx.save()
        ctx.translate(x + size / 2, y + size / 2)
        ctx.rotate((part.rotation * Math.PI) / 180)
        ctx.translate(-(size / 2), -(size / 2))

        // Render part (simplified)
        ctx.fillStyle = 'black'
        ctx.font = `${size}px Arial`
        ctx.fillText(getPartEmoji(part.type), 0, size)

        ctx.restore()
      })
    }

    const link = document.createElement('a')
    link.href = tempCanvas.toDataURL('image/png')
    link.download = 'face-drawing.png'
    link.click()
  }

  const getPartEmoji = (type: FunnyPartData['type']) => {
    const emojis = {
      eyes: '👀',
      nose: '👃',
      mouth: '😊',
      hair: '💇',
    }
    return emojis[type]
  }

  const addFunnyPart = (type: FunnyPartData['type']) => {
    const newPart: FunnyPartData = {
      id: `${type}-${Date.now()}`,
      type,
      x: canvasDimensions.width / 2,
      y: canvasDimensions.height / 2,
      size: 60,
      rotation: 0,
    }
    setFunnyParts([...funnyParts, newPart])
    setSelectedPartId(newPart.id)
  }

  const updateFunnyPart = (id: string, updates: Partial<FunnyPartData>) => {
    setFunnyParts(
      funnyParts.map((part) =>
        part.id === id ? { ...part, ...updates } : part
      )
    )
  }

  const deleteFunnyPart = (id: string) => {
    setFunnyParts(funnyParts.filter((part) => part.id !== id))
    setSelectedPartId(null)
  }

  const zoomIn = () => {
    setZoom((prev) => Math.min(prev + 10, 200))
  }

  const zoomOut = () => {
    setZoom((prev) => Math.max(prev - 10, 50))
  }

  const resetZoom = () => {
    setZoom(100)
  }

  const handleCustomPartUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const src = event.target?.result as string
      const newPart = {
        id: `custom-${Date.now()}`,
        src,
      }
      setCustomParts([...customParts, newPart])
    }
    reader.readAsDataURL(file)
  }

  const addCustomPart = (partId: string) => {
    const customPart = customParts.find((p) => p.id === partId)
    if (!customPart) return

    const newPart: FunnyPartData & { customSrc?: string } = {
      id: `${partId}-${Date.now()}`,
      type: 'hair',
      x: canvasDimensions.width / 2,
      y: canvasDimensions.height / 2,
      size: 80,
      rotation: 0,
      customSrc: customPart.src,
    }
    setFunnyParts([...funnyParts, newPart as FunnyPartData])
    setSelectedPartId(newPart.id)
  }

  const deleteCustomPart = (partId: string) => {
    setCustomParts(customParts.filter((p) => p.id !== partId))
  }

  return (
    <div className="flex flex-col lg:flex-row gap-2 lg:gap-0 lg:p-[10px]">
      {/* Left Sidebar - Controls */}
      <div className="w-full lg:w-64 flex-shrink-0 order-2 lg:order-1 lg:mr-[10px]">
        <div className="bg-card p-3 sm:p-4 lg:p-5 rounded-lg border border-border space-y-3 sm:space-y-4 lg:space-y-5 max-h-screen lg:overflow-y-auto sticky top-0">
          {/* Tool Selector */}
          <div>
            <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2">
              Tools
            </h3>
            <ToolSelector activeTool={activeTool} onToolChange={setActiveTool} />
          </div>

          {/* Brush Controls - only show for draw/erase */}
          {activeTool !== 'move' && (
            <div>
              <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2">
                {activeTool === 'draw' ? 'Brush Settings' : 'Eraser Settings'}
              </h3>
              <BrushControls
                brushSize={brushSize}
                brushColor={brushColor}
                onBrushSizeChange={setBrushSize}
                onBrushColorChange={setBrushColor}
              />
            </div>
          )}

          {/* Zoom Controls */}
          <div>
            <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2">
              Zoom
            </h3>
            <ZoomControls
              zoom={zoom}
              onZoomIn={zoomIn}
              onZoomOut={zoomOut}
              onZoomReset={resetZoom}
            />
          </div>

          {/* Funny Parts Panel */}
          <PartsPanel onAddPart={addFunnyPart} />

          {/* Custom Parts Section */}
          <div className="border-t border-border pt-3">
            <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2">
              Custom Parts
            </h3>
            <button
              onClick={() => customPartInputRef.current?.click()}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity"
            >
              Upload Part
            </button>
            <input
              ref={customPartInputRef}
              type="file"
              accept="image/*"
              onChange={handleCustomPartUpload}
              className="hidden"
            />

            {/* Custom Parts Gallery */}
            {customParts.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mt-3">
                {customParts.map((part) => (
                  <div key={part.id} className="relative group">
                    <img
                      src={part.src}
                      alt="Custom part"
                      className="w-full h-12 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => addCustomPart(part.id)}
                      title="Click to add to canvas"
                    />
                    <button
                      onClick={() => deleteCustomPart(part.id)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-destructive text-destructive-foreground rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <ActionButtons
            canUndo={history.length > 1}
            showImage={showImage}
            onToggleImage={() => setShowImage(!showImage)}
            onUndo={undo}
            onClear={clearDrawing}
            onDownload={downloadImage}
            onNewImage={onImageChange}
          />
        </div>
      </div>

      {/* Canvas Area - Main Content */}
      <div className="flex-1 flex justify-center items-start overflow-auto order-1 lg:order-2">
        <div
          ref={containerRef}
          className="relative rounded-lg shadow-lg flex-shrink-0"
          style={{
            width: canvasDimensions.width,
            height: Math.min(canvasDimensions.height, 500),
            backgroundColor: showImage ? 'transparent' : 'white',
            transform: `scale(${zoom / 100})`,
            transformOrigin: 'top center',
            transition: 'transform 0.2s ease',
          }}
        >
          {/* Background Image Canvas */}
          <canvas
            ref={imageCanvasRef}
            className="absolute top-0 left-0 rounded-lg"
            style={{
              opacity: showImage ? 1 : 0,
              pointerEvents: showImage ? 'auto' : 'none',
              transition: 'opacity 0.3s ease',
              width: '100%',
              height: '100%',
            }}
          />

          {/* Drawing Layer */}
          {canvasDimensions.width > 0 && (
            <DrawingLayer
              canvasRef={drawCanvasRef}
              width={canvasDimensions.width}
              height={canvasDimensions.height}
              brushSize={brushSize}
              brushColor={brushColor}
              tool={activeTool}
              onHistoryChange={handleHistoryChange}
            />
          )}

          {/* Funny Parts */}
          {funnyParts.map((part) => (
            <FunnyPart
              key={part.id}
              part={part}
              isSelected={selectedPartId === part.id}
              onSelect={() => setSelectedPartId(part.id)}
              onDrag={(dx, dy) =>
                updateFunnyPart(part.id, {
                  x: part.x + dx,
                  y: part.y + dy,
                })
              }
              onResize={(size) => updateFunnyPart(part.id, { size })}
              onRotate={(rotation) => updateFunnyPart(part.id, { rotation })}
              onDelete={() => deleteFunnyPart(part.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
