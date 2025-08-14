'use client'

import { Property } from '@/types/property'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useState } from 'react'

interface PropertyCardProps {
  property: Property
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const router = useRouter()
  const [imageError, setImageError] = useState(false)

  const handleCardClick = () => {
    router.push(`/property/${property.id}`)
  }

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const getAddressParts = (address: string) => {
    const parts = address.split(', ')
    return {
      street: parts[0] || '',
      city: parts[1] || '',
      country: parts[2] || '',
    }
  }

  const { city } = getAddressParts(property.address)

  // Generate a placeholder image based on property name
  const getPlaceholderImage = (name: string) => {
    const colors = ['bg-blue-400', 'bg-green-400', 'bg-purple-400', 'bg-pink-400', 'bg-yellow-400']
    const colorIndex = name.length % colors.length
    return colors[colorIndex]
  }

  const handleImageError = () => {
    console.warn(`Failed to load image for property: ${property.name}`)
    setImageError(true)
  }

  const shouldShowImage = property.mainImage && !imageError

  return (
    <div
      onClick={handleCardClick}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer overflow-hidden group"
    >
      {/* Property Image */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        {shouldShowImage && property.mainImage ? (
          <Image
            src={property.mainImage}
            alt={property.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={handleImageError}
            unoptimized={property.mainImage.includes('millionluxury.com')}
            priority={false}
          />
        ) : (
          <div className={`w-full h-full ${getPlaceholderImage(property.name)} flex items-center justify-center`}>
            <div className="text-white text-4xl font-bold opacity-50">
              {property.name.charAt(0).toUpperCase()}
            </div>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <button className="bg-white rounded-full p-2 shadow-md hover:bg-gray-50 transition-colors duration-200">
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors duration-200">
          {property.name}
        </h3>
        
        <p className="text-sm text-gray-600 mb-2">
          {city}, {getAddressParts(property.address).country}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm text-gray-600">4.8</span>
          </div>
          
          <div className="text-right">
            <p className="text-lg font-bold text-gray-900">
              {formatPrice(property.price)}
            </p>
            <p className="text-xs text-gray-500">per night</p>
          </div>
        </div>
      </div>
    </div>
  )
}
