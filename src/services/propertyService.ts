import { apiClient } from './api'
import { Property, PropertyFilters } from '@/types/property'
import { mockProperties } from '@/utils/mockData'

export class PropertyService {
  /**
   * Fetch all properties from the API
   */
  static async getAllProperties(): Promise<Property[]> {
    try {
      const response = await apiClient.get('/properties')
      return response.data
    } catch (error) {
      console.warn('API not available, using mock data:', error)
      // Return mock data when API is not available
      return mockProperties
    }
  }

  /**
   * Fetch a single property by ID
   */
  static async getPropertyById(id: string): Promise<Property> {
    try {
      const response = await apiClient.get(`/properties/${id}`)
      return response.data
    } catch (error) {
      console.warn('API not available, using mock data:', error)
      // Find property in mock data
      const property = mockProperties.find(p => p.id === id)
      if (!property) {
        throw new Error('Property not found')
      }
      return property
    }
  }

  /**
   * Filter properties based on criteria
   */
  static filterProperties(properties: Property[], filters: PropertyFilters): Property[] {
    return properties.filter((property) => {
      // Filter by name
      if (filters.name && !property.name.toLowerCase().includes(filters.name.toLowerCase())) {
        return false
      }

      // Filter by address
      if (filters.address && !property.address.toLowerCase().includes(filters.address.toLowerCase())) {
        return false
      }

      // Filter by price range
      if (filters.minPrice && property.price < filters.minPrice) {
        return false
      }

      if (filters.maxPrice && property.price > filters.maxPrice) {
        return false
      }

      return true
    })
  }

  /**
   * Group properties by city from address
   */
  static groupPropertiesByCity(properties: Property[]): { [city: string]: Property[] } {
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
}
