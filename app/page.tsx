'use client'

import { useState } from 'react'
import DrawingCanvas from '@/components/DrawingCanvas'

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Draw & Convert to Sketch
          </h1>
          <p className="text-muted-foreground">
            Upload an image and draw on top of it
          </p>
        </div>

        {/* Upload Section */}
        {!uploadedImage && (
          <div className="flex justify-center mb-8">
            <label className="cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <div className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-opacity">
                Choose Image
              </div>
            </label>
          </div>
        )}

        {/* Canvas Section */}
        {uploadedImage && (
          <div className="space-y-6">
            <DrawingCanvas
              uploadedImage={uploadedImage}
              onImageChange={() => setUploadedImage(null)}
            />
          </div>
        )}

        {/* Empty State */}
        {!uploadedImage && (
          <div className="flex items-center justify-center bg-muted rounded-lg p-16 border-2 border-dashed border-muted-foreground/20">
            <p className="text-muted-foreground">Upload an image to get started</p>
          </div>
        )}
      </div>
    </main>
  )
}
