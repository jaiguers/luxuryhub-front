'use client'

import { Property } from '@/types/property'
import PropertyCard from './PropertyCard'

interface PropertyListProps {
  properties: Property[]
}

export default function PropertyList({ properties }: PropertyListProps) {
  const groupPropertiesByCity = (properties: Property[]) => {
    return properties.reduce((groups, property) => {
      const addressParts = property.address.split(', ')
      const city = addressParts.length > 1 ? addressParts[1] : 'Unknown'
      
      if (!groups[city]) {
        groups[city] = []
      }
      
      groups[city].push(property)
      return groups
    }, {} as { [city: string]: Property[] })
  }

  const propertyGroups = groupPropertiesByCity(properties)

  if (properties.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg mb-4">No properties found</div>
        <p className="text-gray-400">Try adjusting your filters to see more results.</p>
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {Object.entries(propertyGroups).map(([city, cityProperties]) => (
        <div key={city} className="space-y-6">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Properties in {city}
            </h2>
            <p className="text-gray-600 mt-1">
              {cityProperties.length} {cityProperties.length === 1 ? 'property' : 'properties'} available
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cityProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
