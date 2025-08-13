export const config = {
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api',
  },
  app: {
    name: 'LuxuryHub',
    description: 'Luxury Real Estate Platform',
  },
  features: {
    useMockData: process.env.NODE_ENV === 'development' && !process.env.NEXT_PUBLIC_API_BASE_URL,
  },
}
