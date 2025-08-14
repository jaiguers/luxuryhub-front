'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import PropertyFilters from '@/components/PropertyFilters'
import PropertyList from '@/components/PropertyList'
import { Property, PropertyFilters as PropertyFiltersType } from '@/types/property'
import { PropertyService } from '@/services/propertyService'

export default function HomePage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchAllProperties()
  }, [])

  const fetchAllProperties = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Initialize cache with all pages
      await PropertyService.initializeCache()
      const cityGroups = PropertyService.getPropertiesByCity()
      const allProperties = Object.values(cityGroups).flat()
      
      setProperties(allProperties)
      setFilteredProperties(allProperties)
      
      // Debug: Log all properties loaded
      console.log(`Total properties loaded: ${PropertyService.getLoadedPropertiesCount()}`)
      console.log(`Properties in state: ${allProperties.length}`)
      console.log('City groups:', Object.keys(cityGroups).map(city => `${city}: ${cityGroups[city].length} properties`))
    } catch (err) {
      setError('Failed to load properties. Please try again later.')
      console.error('Error fetching properties:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleFiltersChange = (filters: PropertyFiltersType) => {
    const filtered = PropertyService.filterProperties(properties, filters)
    setFilteredProperties(filtered)
  }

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

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="text-red-600 text-lg mb-4">{error}</div>
            <button
              onClick={fetchAllProperties}
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors duration-200"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Discover Luxury Properties
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find your perfect luxury accommodation in the most beautiful destinations around the world.
          </p>
        </div>

        {/* Filters */}
        <PropertyFilters onFiltersChange={handleFiltersChange} />

        {/* Property List */}
        <PropertyList 
          properties={filteredProperties} 
        />

        {/* Total properties info */}
        <div className="text-center py-8">
          <p className="text-gray-500">
            Showing {filteredProperties.length} of {properties.length} total properties
          </p>
        </div>
      </main>
    </div>
  )
}
