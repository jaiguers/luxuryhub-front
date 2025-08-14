export interface Property {
  id: string
  name: string
  address: string
  price: number
  codeInternal: string
  year: number
  idOwner: string
  owner: {
    name: string
  } | null
  mainImage: string | null
  createdAt: string
  updatedAt: string
}

export interface PropertyImage {
  id: string
  idProperty: string
  file: string
  enabled: boolean
  createdAt: string
}

export interface PropertyTraces {
  id: string
  dateSale: string
  name: string
  value: number
  tax: number
  idProperty: string
  createdAt: string
}

export interface PropertyFilters {
  name?: string
  address?: string
  minPrice?: number
  maxPrice?: number
}

export interface PropertyGroup {
  city: string
  properties: Property[]
}

export interface PaginatedResponse<T> {
  items: T[]
  totalCount: number
  pageNumber: number
  pageSize: number
  totalPages: number
  hasPreviousPage: boolean
  hasNextPage: boolean
}

export type PropertiesResponse = PaginatedResponse<Property>
