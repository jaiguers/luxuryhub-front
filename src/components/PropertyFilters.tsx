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

  const handleInputChange = (field: keyof PropertyFiltersType, value: string | number | undefined) => {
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
    <div className="w-full max-w-6xl mx-auto p-4">
      <div className="bg-white rounded-none sm:rounded-full lg:rounded-full shadow-lg p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row lg:flex-row gap-4 sm:gap-6 lg:gap-8 items-start sm:items-center lg:items-center">
          {/* Property Name Filter */}
          <div className="flex-1 px-2 sm:px-3 lg:px-4 py-2 sm:py-2 lg:py-3 w-full sm:w-auto">
            <div className="text-xs sm:text-sm lg:text-sm font-medium text-gray-900 mb-1">Property Name</div>
            <input
              type="text"
              id="name"
              value={filters.name || ''}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Search by property name..."
              className="w-full text-xs sm:text-sm lg:text-sm border-none outline-none bg-transparent placeholder-gray-500"
            />
          </div>

          {/* Separator - Desktop and Tablet only */}
          <div className="hidden sm:block w-px h-8 sm:h-10 lg:h-12 bg-gray-300 mx-1 sm:mx-2 lg:mx-2"></div>

          {/* Address Filter */}
          <div className="flex-1 px-2 sm:px-3 lg:px-4 py-2 sm:py-2 lg:py-3 w-full sm:w-auto">
            <div className="text-xs sm:text-sm lg:text-sm font-medium text-gray-900 mb-1">Address</div>
            <input
              type="text"
              id="address"
              value={filters.address || ''}
              onChange={(e) => handleInputChange('address', e.target.value)}
              placeholder="Search by address..."
              className="w-full text-xs sm:text-sm lg:text-sm border-none outline-none bg-transparent placeholder-gray-500"
            />
          </div>

          {/* Separator - Desktop and Tablet only */}
          <div className="hidden sm:block w-px h-8 sm:h-10 lg:h-12 bg-gray-300 mx-1 sm:mx-2 lg:mx-2"></div>

          {/* Price Range Filters */}
          <div className="flex-1 px-2 sm:px-2 lg:px-4 py-2 sm:py-2 lg:py-3 w-full sm:w-auto">
            <div className="text-xs sm:text-sm lg:text-sm font-medium text-gray-900 mb-1">Price Range</div>
            <div className="flex gap-1 sm:gap-1 lg:gap-2">
              <input
                type="number"
                id="minPrice"
                value={filters.minPrice || ''}
                onChange={(e) => handlePriceChange('minPrice', e.target.value)}
                placeholder="Min"
                className="w-16 sm:w-16 lg:flex-1 text-xs sm:text-xs lg:text-sm border-none outline-none bg-transparent placeholder-gray-500"
              />
              <span className="text-gray-400 text-xs sm:text-xs lg:text-sm">-</span>
              <input
                type="number"
                id="maxPrice"
                value={filters.maxPrice || ''}
                onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
                placeholder="Max"
                className="w-16 sm:w-16 lg:flex-1 text-xs sm:text-xs lg:text-sm border-none outline-none bg-transparent placeholder-gray-500"
              />
            </div>
          </div>

          {/* Separator - Desktop and Tablet only */}
          <div className="hidden sm:block w-px h-8 sm:h-10 lg:h-12 bg-gray-300 mx-1 sm:mx-1 lg:mx-2"></div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-1 lg:gap-1 mt-4 sm:mt-0 lg:mt-0 w-full sm:w-auto px-2 sm:px-1 lg:px-2">
            {/* Search Button */}
            <button
              onClick={() => onFiltersChange(filters)}
              className="w-full sm:w-8 lg:w-10 h-10 sm:h-8 lg:h-10 bg-gradient-to-r from-pink-500 to-red-600 text-white rounded-full flex items-center justify-center hover:from-pink-600 hover:to-red-700 transition-all duration-200 shadow-lg"
              title="Search properties"
            >
              <svg
                className="w-4 h-4 sm:w-4 sm:h-4 lg:w-4 lg:h-4"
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
              <span className="ml-2 sm:hidden lg:hidden">Search</span>
            </button>

            {/* Clear Filters Button */}
            <button
              onClick={clearFilters}
              className="w-full sm:w-6 lg:w-8 h-10 sm:h-6 lg:h-8 text-gray-400 hover:text-gray-600 rounded-full flex items-center justify-center hover:bg-gray-100 transition-all duration-200"
              title="Clear all filters"
            >
              <svg
                className="w-4 h-4 sm:w-3 sm:h-3 lg:w-4 lg:h-4"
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
              <span className="ml-2 sm:hidden lg:hidden">Clear</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
