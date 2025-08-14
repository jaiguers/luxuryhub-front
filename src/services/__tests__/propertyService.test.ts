import { PropertyService } from '../propertyService'
import { Property, PropertyFilters } from '@/types/property'
import { mockProperties } from '@/utils/mockData'
import { apiClient } from '../api'

// Mock the apiClient
jest.mock('../api', () => ({
  apiClient: {
    get: jest.fn(),
  },
}))

describe('PropertyService', () => {

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('getAllProperties', () => {
    it('should fetch all properties successfully', async () => {
      (apiClient.get as jest.Mock).mockResolvedValue({ 
        data: { 
          items: mockProperties,
          totalCount: mockProperties.length,
          pageNumber: 1,
          pageSize: 10,
          totalPages: 1,
          hasPreviousPage: false,
          hasNextPage: false
        } 
      })

      const result = await PropertyService.getAllProperties()

      expect(apiClient.get).toHaveBeenCalledWith('/properties?pageNumber=1&pageSize=10')
      expect(result).toEqual(mockProperties)
    })

    it('should return mock data when API call fails', async () => {
      (apiClient.get as jest.Mock).mockRejectedValue(new Error('Network error'))

      const result = await PropertyService.getAllProperties()
      expect(result).toEqual(mockProperties)
    })
  })

  describe('getPropertyById', () => {
    it('should fetch a single property successfully', async () => {
      (apiClient.get as jest.Mock).mockResolvedValue({ data: mockProperties[0] })

      const result = await PropertyService.getPropertyById('1')

      expect(apiClient.get).toHaveBeenCalledWith('/properties/1')
      expect(result).toEqual(mockProperties[0])
    })

    it('should return mock property when API call fails', async () => {
      (apiClient.get as jest.Mock).mockRejectedValue(new Error('Network error'))

      const result = await PropertyService.getPropertyById('1')
      expect(result).toEqual(mockProperties[0])
    })

    it('should throw error when property not found in mock data', async () => {
      (apiClient.get as jest.Mock).mockRejectedValue(new Error('Network error'))

      await expect(PropertyService.getPropertyById('999')).rejects.toThrow('Property not found')
    })
  })

  describe('filterProperties', () => {
    it('should filter properties by name', () => {
      const filters: PropertyFilters = { name: 'Beach' }
      const result = PropertyService.filterProperties(mockProperties, filters)

      expect(result).toHaveLength(1)
      expect(result[0].name).toBe('Luxury Beach House')
    })

    it('should filter properties by address', () => {
      const filters: PropertyFilters = { address: 'Miami' }
      const result = PropertyService.filterProperties(mockProperties, filters)

      expect(result).toHaveLength(2)
      expect(result.every(p => p.address.includes('Miami'))).toBe(true)
    })

    it('should filter properties by minimum price', () => {
      const filters: PropertyFilters = { minPrice: 400000 }
      const result = PropertyService.filterProperties(mockProperties, filters)

      expect(result).toHaveLength(4)
      expect(result.every(p => p.price >= 400000)).toBe(true)
    })

    it('should filter properties by maximum price', () => {
      const filters: PropertyFilters = { maxPrice: 350000 }
      const result = PropertyService.filterProperties(mockProperties, filters)

      expect(result).toHaveLength(4)
      expect(result.every(p => p.price <= 350000)).toBe(true)
    })

    it('should filter properties by multiple criteria', () => {
      const filters: PropertyFilters = {
        name: 'Luxury',
        minPrice: 400000,
        maxPrice: 600000,
      }
      const result = PropertyService.filterProperties(mockProperties, filters)

      expect(result).toHaveLength(1)
      expect(result[0].name).toBe('Luxury Beach House')
    })

    it('should return all properties when no filters are applied', () => {
      const filters: PropertyFilters = {}
      const result = PropertyService.filterProperties(mockProperties, filters)

      expect(result).toHaveLength(8)
    })
  })

  describe('groupPropertiesByCity', () => {
    it('should group properties by city correctly', () => {
      const result = PropertyService.groupPropertiesByCity(mockProperties)

      expect(result).toHaveProperty('Miami')
      expect(result).toHaveProperty('New York')
      expect(result).toHaveProperty('Denver')
      expect(result).toHaveProperty('Los Angeles')
      expect(result['Miami']).toHaveLength(2)
      expect(result['New York']).toHaveLength(2)
      expect(result['Denver']).toHaveLength(2)
      expect(result['Los Angeles']).toHaveLength(2)
    })

    it('should handle properties with unknown city', () => {
      const propertiesWithUnknownCity = [
        {
          ...mockProperties[0],
          address: '123 Street',
        },
      ]

      const result = PropertyService.groupPropertiesByCity(propertiesWithUnknownCity)

      expect(result).toEqual({
        'Unknown': [propertiesWithUnknownCity[0]],
      })
    })
  })
})
