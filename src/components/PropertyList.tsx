'use client'

import { useState, useEffect } from 'react'
import { Property } from '@/types/property'
import PropertyCarousel from './PropertyCarousel'
import { PropertyService } from '@/services/propertyService'

interface PropertyListProps {
  properties: Property[]
}

export default function PropertyList({ properties }: PropertyListProps) {
  const [propertiesByCity, setPropertiesByCity] = useState<{ [city: string]: Property[] }>({})

  useEffect(() => {
    // Group properties by city
    const cityGroups = PropertyService.groupPropertiesByCity(properties)
    setPropertiesByCity(cityGroups)
  }, [properties])

  const cities = Object.keys(propertiesByCity)

  if (cities.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg mb-4">No properties found</div>
        <p className="text-gray-400">Try adjusting your filters to see more results.</p>
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {cities.map((city) => (
        <PropertyCarousel
          key={city}
          city={city}
          properties={propertiesByCity[city] || []}
          itemsPerView={4}
        />
      ))}
    </div>
  )
}
