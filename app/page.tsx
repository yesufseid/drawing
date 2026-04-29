'use client'

import { useState } from 'react'
import FaceEditor from '@/components/FaceEditor'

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
    <main className="min-h-screen bg-background flex flex-col items-center justify-start p-3 sm:p-4 md:p-6">
      <div className="w-screen px-20">
        {/* Header - Mobile optimized */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1 sm:mb-2">
            Interactive Sketch & Funny Face Editor
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Draw, erase, zoom, and add fun facial features to your images
          </p>
        </div>

        {/* Upload Section */}
        {!uploadedImage && (
          <div className="flex justify-center mb-6 sm:mb-8">
            <label className="cursor-pointer w-full sm:w-auto">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <div className="px-4 sm:px-6 py-3 sm:py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-opacity text-center text-sm sm:text-base">
                Choose Image
              </div>
            </label>
          </div>
        )}

        {/* Canvas Section */}
        {uploadedImage && (
          <div className="space-y-4 sm:space-y-6">
            <FaceEditor
              uploadedImage={uploadedImage}
              onImageChange={() => setUploadedImage(null)}
            />
          </div>
        )}

        {/* Empty State */}
        {!uploadedImage && (
          <div className="flex items-center justify-center bg-muted rounded-lg p-8 sm:p-12 md:p-16 border-2 border-dashed border-muted-foreground/20">
            <p className="text-xs sm:text-sm text-muted-foreground">Upload an image to get started</p>
          </div>
        )}
      </div>
    </main>
  )
}
