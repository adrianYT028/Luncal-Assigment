'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, HelpCircle, Plus } from 'lucide-react'

const placeholderImages = [
  'https://picsum.photos/seed/pic1/400/400',
  'https://picsum.photos/seed/pic1/400/400',
  'https://picsum.photos/seed/pic1/400/400',
  'https://picsum.photos/seed/pic1/400/400',
]

export default function GalleryWidget() {
  const [images, setImages] = useState<string[]>(placeholderImages)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState<'left' | 'right'>('right')

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setDirection('left')
      setCurrentIndex((prev) => prev - 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < images.length - 3) {
      setDirection('right')
      setCurrentIndex((prev) => prev + 1)
    }
  }

  const handleAddImage = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (event) => {
          const result = event.target?.result as string
          setImages((prev) => [...prev, result])
        }
        reader.readAsDataURL(file)
      }
    }
    input.click()
  }

  const getVisibleImages = () => {
    const visible = []
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % images.length
      visible.push({ src: images[index], index })
    }
    return visible
  }

  return (
    <div className="bg-dark-bg rounded-[18px] shadow-widget p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <HelpCircle className="w-6 h-6 text-gray-400" />
          <div className="bg-darker-bg rounded-[20px] px-12 py-4">
            <span className="text-white text-xl font-medium">Gallery</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={handleAddImage}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 shadow-[0_12px_30px_rgba(0,0,0,0.7),0_8px_15px_rgba(0,0,0,0.5),0_4px_8px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(255,255,255,0.2),inset_0_-2px_6px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.8),0_10px_20px_rgba(0,0,0,0.6)] hover:-translate-y-0.5 backdrop-blur-sm"
          >
            <Plus className="w-4 h-4" />
            ADD IMAGE
          </button>

          <div className="flex gap-3">
            <button
              onClick={handlePrevious}
              className="w-11 h-11 rounded-full bg-gradient-to-b from-gray-400/80 via-gray-500/90 to-gray-600 hover:from-gray-800/80 hover:via-gray-900/90 hover:to-gray-950 active:from-gray-300/90 active:via-gray-400/95 active:to-gray-500 flex items-center justify-center transition-all duration-200 shadow-[0_6px_16px_rgba(0,0,0,0.6),0_3px_8px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(255,255,255,0.2),inset_0_-2px_6px_rgba(0,0,0,0.4)] active:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] active:translate-y-0.5"
              aria-label="Previous images"
            >
              <ChevronLeft className="w-5 h-5 text-gray-300" />
            </button>
            <button
              onClick={handleNext}
              className="w-11 h-11 rounded-full bg-gradient-to-b from-gray-400/80 via-gray-500/90 to-gray-600 hover:from-gray-800/80 hover:via-gray-900/90 hover:to-gray-950 active:from-gray-300/90 active:via-gray-400/95 active:to-gray-500 flex items-center justify-center transition-all duration-200 shadow-[0_6px_16px_rgba(0,0,0,0.6),0_3px_8px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(255,255,255,0.2),inset_0_-2px_6px_rgba(0,0,0,0.4)] active:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] active:translate-y-0.5"
              aria-label="Next images"
            >
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden py-4">
        <div 
          className="flex gap-4 transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / 3 + 1.333)}%)`
          }}
        >
          {images.map((image, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-[calc(33.333%-1rem)] aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group relative hover:scale-110 hover:z-20"
            >
              <img
                src={image}
                alt={`Gallery image ${idx + 1}`}
                className="w-full h-full object-cover transition-all duration-300 grayscale group-hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
