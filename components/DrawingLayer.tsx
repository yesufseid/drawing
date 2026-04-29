'use client'

import { useRef, useState } from 'react'

interface DrawingLayerProps {
  canvasRef?: React.RefObject<HTMLCanvasElement>
  width: number
  height: number
  brushSize: number
  brushColor: string
  tool: 'draw' | 'erase' | 'move'
  onHistoryChange: (history: ImageData[]) => void
}

export default function DrawingLayer({
  canvasRef: externalRef,
  width,
  height,
  brushSize,
  brushColor,
  tool,
  onHistoryChange,
}: DrawingLayerProps) {
  const internalRef = useRef<HTMLCanvasElement>(null)
  const canvasRef = externalRef || internalRef
  const [isDrawing, setIsDrawing] = useState(false)

  // Update cursor based on tool
  const getCursorStyle = () => {
    if (tool === 'erase') return 'cursor-eraser'
    if (tool === 'move') return 'cursor-grab'
    return 'cursor-crosshair'
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.beginPath()
      ctx.moveTo(x, y)
    }
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || tool === 'move') return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.lineWidth = brushSize
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      if (tool === 'erase') {
        ctx.globalCompositeOperation = 'destination-out'
        ctx.strokeStyle = 'rgba(0,0,0,1)'
      } else {
        ctx.globalCompositeOperation = 'source-over'
        ctx.strokeStyle = brushColor
      }

      ctx.lineTo(x, y)
      ctx.stroke()
    }
  }

  const stopDrawing = () => {
    if (!isDrawing) return
    setIsDrawing(false)

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (ctx) {
      const newHistory = [ctx.getImageData(0, 0, canvas.width, canvas.height)]
      onHistoryChange(newHistory)
    }
  }

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault()
    const touch = e.touches[0]
    const mouseEvent = new MouseEvent('mousedown', {
      clientX: touch.clientX,
      clientY: touch.clientY,
    })
    canvasRef.current?.dispatchEvent(mouseEvent)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault()
    const touch = e.touches[0]
    const mouseEvent = new MouseEvent('mousemove', {
      clientX: touch.clientX,
      clientY: touch.clientY,
    })
    canvasRef.current?.dispatchEvent(mouseEvent)
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault()
    const mouseEvent = new MouseEvent('mouseup', {})
    canvasRef.current?.dispatchEvent(mouseEvent)
  }

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`absolute top-0 left-0 border-2 border-border rounded-lg touch-none ${getCursorStyle()}`}
      style={{ touchAction: 'none' }}
    />
  )
}
