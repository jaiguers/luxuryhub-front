'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Header from '@/components/Header'
import ImageCarousel from '@/components/ImageCarousel'
import PropertyRatings from '@/components/PropertyRatings'
import { Property, PropertyImage, PropertyTraces } from '@/types/property'
import { PropertyService } from '@/services/propertyService'

export default function PropertyDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [property, setProperty] = useState<Property | null>(null)
  const [propertyImages, setPropertyImages] = useState<PropertyImage[]>([])
  const [propertyTraces, setPropertyTraces] = useState<PropertyTraces[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingImages, setLoadingImages] = useState(true)
  const [loadingTraces, setLoadingTraces] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    if (params.id) {
      fetchProperty(params.id as string)
    }
  }, [params.id])

  const fetchProperty = async (id: string) => {
    try {
      setLoading(true)
      setError(null)
      const data = await PropertyService.getPropertyById(id)
      setProperty(data)
      
      // Fetch property images and traces
      fetchPropertyImages(id)
      fetchPropertyTraces(id)
    } catch (err) {
      setError('Failed to load property details. Please try again later.')
      console.error('Error fetching property:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchPropertyImages = async (propertyId: string) => {
    try {
      setLoadingImages(true)
      const images = await PropertyService.getPropertyImages(propertyId)
      setPropertyImages(images)
    } catch (err) {
      console.error('Error fetching property images:', err)
    } finally {
      setLoadingImages(false)
    }
  }

  const fetchPropertyTraces = async (propertyId: string) => {
    try {
      setLoadingTraces(true)
      const traces = await PropertyService.getPropertyTraces(propertyId)
      setPropertyTraces(traces)
    } catch (err) {
      console.error('Error fetching property traces:', err)
    } finally {
      setLoadingTraces(false)
    }
  }

  const formatPrice = (price: number | undefined | null): string => {
    if (price === undefined || price === null) return '$0'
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

  const getPlaceholderImage = (name: string) => {
    const colors = ['bg-blue-400', 'bg-green-400', 'bg-purple-400', 'bg-pink-400', 'bg-yellow-400']
    const colorIndex = name.length % colors.length
    return colors[colorIndex]
  }

  const handleImageError = () => {
    setImageError(true)
  }

  const shouldShowImage = property?.mainImage && !imageError

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="text-red-600 text-lg mb-4">
              {error || 'Property not found'}
            </div>
            <button
              onClick={() => router.push('/')}
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors duration-200"
            >
              Back to Properties
            </button>
          </div>
        </div>
      </div>
    )
  }

  const { city, country } = getAddressParts(property.address)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.push('/')}
          className="flex items-center text-gray-600 hover:text-primary-600 mb-6 transition-colors duration-200"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Properties
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Property Images Carousel */}
          {propertyImages.length > 0 ? (
            <ImageCarousel images={propertyImages} propertyName={property.name} />
          ) : (
            <div className="relative h-96 bg-gray-200">
              {shouldShowImage && property.mainImage ? (
                <Image
                  src={property.mainImage}
                  alt={property.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  onError={handleImageError}
                  unoptimized={property.mainImage.includes('millionluxury.com')}
                />
              ) : (
                <div className={`w-full h-full ${getPlaceholderImage(property.name)} flex items-center justify-center`}>
                  <div className="text-white text-8xl font-bold opacity-50">
                    {property.name.charAt(0).toUpperCase()}
                  </div>
                </div>
              )}
              <div className="absolute top-4 right-4">
                <button className="bg-white rounded-full p-3 shadow-md hover:bg-gray-50 transition-colors duration-200">
                  <svg
                    className="w-6 h-6 text-gray-600"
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
          )}

          {/* Property Details */}
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{property.name}</h1>
                
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center space-x-1">
                    <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-gray-700">
                      {propertyTraces.length > 0 ? formatPrice(propertyTraces[0].value) : '4.8'} 
                      {propertyTraces.length > 0 && ` (${propertyTraces.length} transaction${propertyTraces.length > 1 ? 's' : ''})`}
                    </span>
                  </div>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-700">{city}, {country}</span>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">About this property</h2>
                  <div className="grid grid-cols-2 gap-6">
                    {/* Column 1 */}
                    <div className="space-y-4">
                      {/* Property Code */}
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <span className="text-sm text-gray-700">{property.codeInternal}</span>
                      </div>

                      {/* Year Built */}
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <span className="text-sm text-gray-700">Built in {property.year}</span>
                      </div>

                      {/* Address */}
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <span className="text-sm text-gray-700">{property.address}</span>
                      </div>
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-4">
                      {/* Owner Name */}
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <span className="text-sm text-gray-700">
                          Owner: {property.owner?.name || 'Owner information not available'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Card */}
              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {formatPrice(property.price)}
                  </div>
                  <div className="text-gray-600 mb-6">Price</div>
                  
                  <button className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200 mb-4">
                    Reserve Now
                  </button>
                  
                  <div className="text-center text-sm text-gray-500">
                    You won&apos;t be charged yet
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Property Ratings */}
        {propertyTraces.length > 0 && (
          <div className="mt-8">
            <PropertyRatings traces={propertyTraces} />
          </div>
        )}
      </main>
    </div>
  )
}
