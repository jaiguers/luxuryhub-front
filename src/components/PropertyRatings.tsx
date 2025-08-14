'use client'

import { PropertyTraces } from '@/types/property'

interface PropertyRatingsProps {
  traces: PropertyTraces[]
}

export default function PropertyRatings({ traces }: PropertyRatingsProps) {
  const formatCurrency = (value: number | undefined | null) => {
    if (value === undefined || value === null) return '$0'
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatDate = (dateString: string | undefined | null) => {
    if (!dateString) return 'N/A'
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch {
      return 'N/A'
    }
  }

  // Validar que traces existe y tiene elementos
  if (!traces || traces.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Historial</h2>
        <div className="text-center text-gray-500">
          No hay historial disponible para esta propiedad.
        </div>
      </div>
    )
  }

  // Tomar el primer elemento del array (o el más reciente si hay múltiples)
  const latestTrace = traces[0]

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Historial</h2>
      
      <div className="grid grid-cols-3 gap-4">
        {/* Tax */}
        <div className="text-center border-r border-gray-200 pr-4">
          <div className="flex items-center justify-center mb-2">
            <svg className="w-5 h-5 text-gray-600 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <div className="flex space-x-1">
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-700 mb-1">Tax</h3>
          <p className="text-lg font-bold text-gray-900">{formatCurrency(latestTrace.tax)}</p>
        </div>

        {/* Date Sale */}
        <div className="text-center border-r border-gray-200 pr-4">
          <div className="flex items-center justify-center mb-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-sm font-medium text-gray-700 mb-1">Fecha de venta</h3>
          <p className="text-lg font-bold text-gray-900">{formatDate(latestTrace.dateSale)}</p>
        </div>

        {/* Value */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          </div>
          <h3 className="text-sm font-medium text-gray-700 mb-1">Valor</h3>
          <p className="text-lg font-bold text-gray-900">{formatCurrency(latestTrace.value)}</p>
        </div>
      </div>

      {/* Transaction Name */}
      <div className="mt-6 pt-4 border-t border-gray-200 text-center">
        <p className="text-sm text-gray-600">
          {latestTrace.name}
        </p>
      </div>
    </div>
  )
}
