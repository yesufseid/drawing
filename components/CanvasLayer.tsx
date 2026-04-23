'use client'

import { useRef, useEffect } from 'react'

interface CanvasLayerProps {
  uploadedImage: string
  onDimensionsChange: (width: number, height: number) => void
}

export default function CanvasLayer({
  uploadedImage,
  onDimensionsChange,
}: CanvasLayerProps) {
  const imageCanvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = imageCanvasRef.current
    if (!canvas) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const width = img.width > 800 ? 800 : img.width
      const height = (width / img.width) * img.height

      canvas.width = width
      canvas.height = height

      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height)
      }

      onDimensionsChange(width, height)
    }
    img.src = uploadedImage
  }, [uploadedImage, onDimensionsChange])

  return (
    <canvas
      ref={imageCanvasRef}
      className="absolute top-0 left-0 rounded-lg"
    />
  )
}
