import { apiClient } from './api'
import { Property, PropertyFilters, PropertiesResponse, PropertyImage, PropertyTraces } from '@/types/property'
import { mockProperties } from '@/utils/mockData'
import { config } from '@/config/environment'

export class PropertyService {
  private static allPropertiesCache: Property[] = []
  private static propertiesByCityCache: { [city: string]: Property[] } = {}
  private static loadedPages = new Set<number>()
  private static loadedPropertyIds = new Set<string>()

  /**
   * Fetch all properties from the API with pagination support
   */
  static async getAllProperties(): Promise<Property[]> {
    try {
      console.log(`Fetching properties from: ${config.api.baseUrl}`)
      const allProperties: Property[] = []
      let currentPage = 1
      let hasNextPage = true

      while (hasNextPage) {
        const response = await apiClient.get(`/properties?pageNumber=${currentPage}&pageSize=10`)
        
        // Handle paginated response structure
        if (response.data && response.data.items && Array.isArray(response.data.items)) {
          allProperties.push(...response.data.items)
          hasNextPage = response.data.hasNextPage
          currentPage++
        } else if (Array.isArray(response.data)) {
          // Fallback for direct array response
          allProperties.push(...response.data)
          hasNextPage = false
        } else {
          hasNextPage = false
        }
      }

      return allProperties
    } catch (error) {
      console.warn('API not available, using mock data:', error)
      console.log(`API Base URL: ${config.api.baseUrl}`)
      // Return mock data when API is not available
      return mockProperties
    }
  }

  /**
   * Fetch properties with pagination info
   */
  static async getPropertiesWithPagination(pageNumber: number = 1, pageSize: number = 10): Promise<PropertiesResponse> {
    try {
      const response = await apiClient.get(`/properties?pageNumber=${pageNumber}&pageSize=${pageSize}`)
      
      if (response.data && response.data.items) {
        return response.data as PropertiesResponse
      }
      
      // Fallback for direct array response
      return {
        items: Array.isArray(response.data) ? response.data : [],
        totalCount: Array.isArray(response.data) ? response.data.length : 0,
        pageNumber: 1,
        pageSize: Array.isArray(response.data) ? response.data.length : 10,
        totalPages: 1,
        hasPreviousPage: false,
        hasNextPage: false
      }
    } catch (error) {
      console.warn('API not available, using mock data:', error)
      // Return mock data with pagination structure
      const startIndex = (pageNumber - 1) * pageSize
      const endIndex = startIndex + pageSize
      const paginatedItems = mockProperties.slice(startIndex, endIndex)
      
      return {
        items: paginatedItems,
        totalCount: mockProperties.length,
        pageNumber,
        pageSize,
        totalPages: Math.ceil(mockProperties.length / pageSize),
        hasPreviousPage: pageNumber > 1,
        hasNextPage: endIndex < mockProperties.length
      }
    }
  }

  /**
   * Add properties to cache without duplicates
   */
  private static addPropertiesToCache(properties: Property[]): void {
    properties.forEach(property => {
      // Check if property already exists by ID
      if (!this.loadedPropertyIds.has(property.id)) {
        this.loadedPropertyIds.add(property.id)
        this.allPropertiesCache.push(property)
        
        // Add to city cache
        const city = this.extractCityFromAddress(property.address)
        if (!this.propertiesByCityCache[city]) {
          this.propertiesByCityCache[city] = []
        }
        this.propertiesByCityCache[city].push(property)
      }
    })
  }

  /**
   * Load next page of properties for infinite scroll
   */
  static async loadNextPage(currentPage: number, pageSize: number = 10): Promise<PropertiesResponse | null> {
    try {
      const response = await this.getPropertiesWithPagination(currentPage + 1, pageSize)
      
      // Add to cache without duplicates
      if (response.items.length > 0) {
        this.addPropertiesToCache(response.items)
        this.loadedPages.add(currentPage + 1)
      }
      
      return response
    } catch (error) {
      console.error('Error loading next page:', error)
      return null
    }
  }

  /**
   * Get properties grouped by city with all available data
   */
  static getPropertiesByCity(): { [city: string]: Property[] } {
    return this.propertiesByCityCache
  }

  /**
   * Load more properties for a specific city
   */
  static async loadMorePropertiesForCity(city: string, currentCount: number): Promise<Property[]> {
    // If we have more properties for this city in cache, return them
    const cityProperties = this.propertiesByCityCache[city] || []
    if (cityProperties.length > currentCount) {
      return cityProperties.slice(currentCount)
    }

    // If not, try to load more pages until we find more properties for this city
    let lastLoadedPage = Math.max(...Array.from(this.loadedPages), 0)
    let attempts = 0
    const maxAttempts = 5 // Prevent infinite loops

    while (attempts < maxAttempts) {
      const nextPage = lastLoadedPage + 1
      const response = await this.loadNextPage(lastLoadedPage)
      
      if (!response || response.items.length === 0) {
        break
      }

      // Check if we got more properties for this city
      const newCityProperties = response.items.filter(property => 
        this.extractCityFromAddress(property.address) === city && 
        !this.loadedPropertyIds.has(property.id)
      )

      if (newCityProperties.length > 0) {
        return newCityProperties
      }

      lastLoadedPage = nextPage
      attempts++
    }

    return []
  }

  /**
   * Extract city from address
   */
  private static extractCityFromAddress(address: string): string {
    const addressParts = address.split(', ')
    return addressParts.length > 1 ? addressParts[1] : 'Unknown'
  }

  /**
   * Initialize cache with first page
   */
  static async initializeCache(): Promise<void> {
    if (this.allPropertiesCache.length === 0) {
      // Load all pages automatically to get complete city groups
      await this.loadAllPages()
    }
  }

  /**
   * Load all pages to get complete property data
   */
  private static async loadAllPages(): Promise<void> {
    let currentPage = 1
    let hasNextPage = true

    while (hasNextPage) {
      try {
        const response = await this.getPropertiesWithPagination(currentPage, 10)
        
        if (response.items.length > 0) {
          this.addPropertiesToCache(response.items)
          this.loadedPages.add(currentPage)
          hasNextPage = response.hasNextPage
          currentPage++
        } else {
          hasNextPage = false
        }
      } catch (error) {
        console.error(`Error loading page ${currentPage}:`, error)
        hasNextPage = false
      }
    }

    console.log(`Loaded ${this.loadedPropertyIds.size} unique properties from ${this.loadedPages.size} pages`)
  }

  /**
   * Check if there are more pages to load
   */
  static async hasMorePages(): Promise<boolean> {
    try {
      const lastLoadedPage = Math.max(...Array.from(this.loadedPages), 0)
      const response = await this.getPropertiesWithPagination(lastLoadedPage + 1, 10)
      return response.items.length > 0
    } catch (error) {
      return false
    }
  }

  /**
   * Get total count of unique properties loaded
   */
  static getLoadedPropertiesCount(): number {
    return this.loadedPropertyIds.size
  }

  /**
   * Clear cache (useful for testing or reset)
   */
  static clearCache(): void {
    this.allPropertiesCache = []
    this.propertiesByCityCache = {}
    this.loadedPages.clear()
    this.loadedPropertyIds.clear()
  }

  /**
   * Fetch a single property by ID
   */
  static async getPropertyById(id: string): Promise<Property> {
    try {
      const response = await apiClient.get(`/properties/${id}`)
      // Handle paginated response structure
      if (response.data && response.data.items && Array.isArray(response.data.items)) {
        const property = response.data.items.find((p: Property) => p.id === id)
        if (!property) {
          throw new Error('Property not found')
        }
        return property
      }
      // Fallback for direct object response
      if (response.data && response.data.id) {
        return response.data
      }
      throw new Error('Property not found')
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
   * Fetch all images for a specific property
   */
  static async getPropertyImages(propertyId: string): Promise<PropertyImage[]> {
    try {
      console.log(`Fetching images for property ${propertyId} from: ${config.api.baseUrl}`)
      const response = await apiClient.get(`/properties/${propertyId}/images`)
      
      if (response.data && Array.isArray(response.data)) {
        // Filter only enabled images
        return response.data.filter((image: PropertyImage) => image.enabled)
      }
      
      // Fallback for different response structure
      if (response.data && response.data.items && Array.isArray(response.data.items)) {
        return response.data.items.filter((image: PropertyImage) => image.enabled)
      }
      
      return []
    } catch (error) {
      console.warn('API not available, using mock images:', error)
      console.log(`API Base URL: ${config.api.baseUrl}`)
      // Return mock images for testing
      return [
        {
          id: '1',
          idProperty: propertyId,
          file: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&h=600&fit=crop',
          enabled: true,
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          idProperty: propertyId,
          file: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop',
          enabled: true,
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          idProperty: propertyId,
          file: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
          enabled: true,
          createdAt: new Date().toISOString()
        }
      ]
    }
  }

  /**
   * Fetch property traces/ratings for a specific property
   */
  static async getPropertyTraces(propertyId: string): Promise<PropertyTraces[]> {
    try {
      console.log(`Fetching traces for property ${propertyId} from: ${config.api.baseUrl}`)
      const response = await apiClient.get(`/properties/${propertyId}/traces`)
      
      if (response.data && Array.isArray(response.data)) {
        return response.data
      }
      
      return []
    } catch (error) {
      console.warn('API not available, using mock traces:', error)
      console.log(`API Base URL: ${config.api.baseUrl}`)
      // Return mock traces for testing
      return [
        {
          id: '1',
          dateSale: '2024-01-15T00:00:00Z',
          name: 'Venta Casa Ejemplo',
          value: 450000,
          tax: 2500,
          idProperty: propertyId,
          createdAt: new Date().toISOString()
        }
      ]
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
