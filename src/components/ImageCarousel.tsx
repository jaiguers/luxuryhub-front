'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { PropertyImage } from '@/types/property'

interface ImageCarouselProps {
  images: PropertyImage[]
  propertyName: string
}

export default function ImageCarousel({ images, propertyName }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set())

  // Sort images by creation date (newest first)
  const sortedImages = [...images].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  const handleImageError = (imageId: string) => {
    console.warn(`Failed to load image with ID: ${imageId}`)
    setImageErrors(prev => new Set(prev).add(imageId))
  }

  const validImages = sortedImages.filter(img => !imageErrors.has(img.id))

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === validImages.length - 1 ? 0 : prevIndex + 1
    )
  }

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? validImages.length - 1 : prevIndex - 1
    )
  }

  const goToImage = (index: number) => {
    setCurrentIndex(index)
  }

  // Auto-advance carousel
  useEffect(() => {
    if (validImages.length <= 1) return

    const interval = setInterval(() => {
      goToNext()
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [validImages.length, currentIndex])

  if (validImages.length === 0) {
    return (
      <div className="relative h-96 bg-gray-200 rounded-lg">
        <div className="flex items-center justify-center h-full">
          <div className="text-gray-500 text-lg">No images available</div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-96 bg-gray-200 rounded-lg overflow-hidden">
      {/* Main Image */}
      <div className="relative w-full h-full">
        <Image
          src={validImages[currentIndex].file}
          alt={`${propertyName} - Image ${currentIndex + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={() => handleImageError(validImages[currentIndex].id)}
          unoptimized={validImages[currentIndex].file.includes('millionluxury.com')}
        />
      </div>

      {/* Navigation Arrows */}
      {validImages.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-200"
            aria-label="Previous image"
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-200"
            aria-label="Next image"
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Image Counter */}
      {validImages.length > 1 && (
        <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
          {currentIndex + 1} / {validImages.length}
        </div>
      )}

      {/* Image Indicators */}
      {validImages.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {validImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentIndex
                  ? 'bg-white'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
