export interface Property {
  id: string
  name: string
  address: string
  price: number
  codeInternal: string
  year: number
  idOwner: string
  owner: any | null
  createdAt: string
  updatedAt: string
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
