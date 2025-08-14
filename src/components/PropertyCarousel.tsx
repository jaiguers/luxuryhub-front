'use client'

import { useState, useRef, useEffect } from 'react'
import { Property } from '@/types/property'
import PropertyCard from './PropertyCard'

interface PropertyCarouselProps {
  city: string
  properties: Property[]
  itemsPerView?: number
}

export default function PropertyCarousel({ 
  city, 
  properties, 
  itemsPerView = 4
}: PropertyCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const totalPages = Math.ceil(properties.length / itemsPerView)

  useEffect(() => {
    setCanScrollLeft(currentIndex > 0)
    setCanScrollRight(currentIndex < totalPages - 1)
  }, [currentIndex, totalPages])

  const scrollToIndex = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      const cardWidth = container.scrollWidth / itemsPerView
      container.scrollTo({
        left: index * cardWidth * itemsPerView,
        behavior: 'smooth'
      })
      setCurrentIndex(index)
    }
  }

  const scrollNext = () => {
    if (currentIndex < totalPages - 1) {
      scrollToIndex(currentIndex + 1)
    }
  }

  const scrollPrev = () => {
    if (currentIndex > 0) {
      scrollToIndex(currentIndex - 1)
    }
  }

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      const scrollLeft = container.scrollLeft
      const cardWidth = container.scrollWidth / itemsPerView
      const newIndex = Math.round(scrollLeft / (cardWidth * itemsPerView))
      setCurrentIndex(newIndex)
    }
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener('scroll', handleScroll)
      return () => container.removeEventListener('scroll', handleScroll)
    }
  }, [])

  if (properties.length === 0) {
    return null
  }

  return (
    <div className="space-y-6">
      {/* Header with navigation */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Properties in {city}
          </h2>
          <p className="text-gray-600 mt-1">
            {properties.length} {properties.length === 1 ? 'property' : 'properties'} available
          </p>
        </div>
        
        {/* Navigation arrows */}
        <div className="flex items-center space-x-2">
          <button
            onClick={scrollPrev}
            disabled={!canScrollLeft}
            className={`p-2 rounded-full border transition-all duration-200 ${
              canScrollLeft
                ? 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                : 'border-gray-200 text-gray-400 cursor-not-allowed'
            }`}
            aria-label="Previous properties"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={scrollNext}
            disabled={!canScrollRight}
            className={`p-2 rounded-full border transition-all duration-200 ${
              canScrollRight
                ? 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                : 'border-gray-200 text-gray-400 cursor-not-allowed'
            }`}
            aria-label="Next properties"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Carousel container */}
      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {properties.map((property) => (
            <div key={property.id} className="flex-shrink-0 w-full sm:w-80 lg:w-72">
              <PropertyCard property={property} />
            </div>
          ))}
        </div>

        {/* Scroll indicators */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-4 space-x-2">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                onClick={() => scrollToIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentIndex
                    ? 'bg-primary-600'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
