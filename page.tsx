import type { Metadata } from 'next'
import { Suspense } from 'react'
import { SearchFiltersPanel } from '@/components/search/SearchFiltersPanel'
import { SearchResults } from '@/components/search/SearchResults'

export const metadata: Metadata = {
  title: 'Tafuta Nyumba – Search Houses Kenya',
  description: 'Search rental houses across Kenya by location, price, and type.',
}

export default function SearchPage({ searchParams }: { searchParams: Record<string, string> }) {
  return (
    <main className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white border-b border-gray-100 sticky top-0 z-dropdown">
        <div className="container mx-auto px-4 py-3 max-w-4xl">
          <SearchFiltersPanel initialParams={searchParams} />
        </div>
      </div>
      <div className="container mx-auto px-4 py-4 max-w-4xl">
        <Suspense fallback={<div className="text-center py-8 text-gray-400">Inatafuta...</div>}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  )
}
