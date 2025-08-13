'use client'

import { useState } from 'react'
import { PropertyFilters as PropertyFiltersType } from '@/types/property'

interface PropertyFiltersProps {
  onFiltersChange: (filters: PropertyFiltersType) => void
}

export default function PropertyFilters({ onFiltersChange }: PropertyFiltersProps) {
  const [filters, setFilters] = useState<PropertyFiltersType>({
    name: '',
    address: '',
    minPrice: undefined,
    maxPrice: undefined,
  })

  const handleInputChange = (field: keyof PropertyFiltersType, value: string | number) => {
    const newFilters = {
      ...filters,
      [field]: value === '' ? undefined : value,
    }
    setFilters(newFilters)
    onFiltersChange(newFilters)
  }

  const handlePriceChange = (field: 'minPrice' | 'maxPrice', value: string) => {
    const numValue = value === '' ? undefined : Number(value)
    handleInputChange(field, numValue)
  }

  const clearFilters = () => {
    const clearedFilters = {
      name: '',
      address: '',
      minPrice: undefined,
      maxPrice: undefined,
    }
    setFilters(clearedFilters)
    onFiltersChange(clearedFilters)
  }

  return (
    <div className="bg-white shadow-lg rounded-full p-2 mb-8 border border-gray-200">
      <div className="flex flex-col lg:flex-row items-center">
        {/* Property Name Filter */}
        <div className="flex-1 px-4 py-3">
          <div className="text-sm font-medium text-gray-900 mb-1">Property Name</div>
          <input
            type="text"
            id="name"
            value={filters.name || ''}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Search by property name..."
            className="w-full text-sm border-none outline-none bg-transparent placeholder-gray-500"
          />
        </div>

        {/* Separator - Desktop only */}
        <div className="hidden lg:block w-px h-12 bg-gray-300 mx-2"></div>

        {/* Address Filter */}
        <div className="flex-1 px-4 py-3 w-full lg:w-auto">
          <div className="text-sm font-medium text-gray-900 mb-1">Address</div>
          <input
            type="text"
            id="address"
            value={filters.address || ''}
            onChange={(e) => handleInputChange('address', e.target.value)}
            placeholder="Search by address..."
            className="w-full text-sm border-none outline-none bg-transparent placeholder-gray-500"
          />
        </div>

        {/* Separator - Desktop only */}
        <div className="hidden lg:block w-px h-12 bg-gray-300 mx-2"></div>

        {/* Price Range Filters */}
        <div className="flex-1 px-4 py-3 w-full lg:w-auto">
          <div className="text-sm font-medium text-gray-900 mb-1">Price Range</div>
          <div className="flex gap-2">
            <input
              type="number"
              id="minPrice"
              value={filters.minPrice || ''}
              onChange={(e) => handlePriceChange('minPrice', e.target.value)}
              placeholder="Min"
              className="flex-1 text-sm border-none outline-none bg-transparent placeholder-gray-500"
            />
            <span className="text-gray-400">-</span>
            <input
              type="number"
              id="maxPrice"
              value={filters.maxPrice || ''}
              onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
              placeholder="Max"
              className="flex-1 text-sm border-none outline-none bg-transparent placeholder-gray-500"
            />
          </div>
        </div>

        {/* Search Button */}
        <button
          onClick={() => onFiltersChange(filters)}
          className="mt-4 lg:mt-0 lg:ml-4 w-12 h-12 bg-gradient-to-r from-pink-500 to-red-600 text-white rounded-full flex items-center justify-center hover:from-pink-600 hover:to-red-700 transition-all duration-200 shadow-lg"
          title="Search properties"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>

        {/* Clear Filters Button */}
        <button
          onClick={clearFilters}
          className="mt-4 lg:mt-0 lg:ml-2 w-8 h-8 text-gray-400 hover:text-gray-600 rounded-full flex items-center justify-center hover:bg-gray-100 transition-all duration-200"
          title="Clear all filters"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
