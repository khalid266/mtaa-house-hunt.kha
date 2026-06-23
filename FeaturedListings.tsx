'use client'
import useSWR from 'swr'
import { ListingCard, ListingCardSkeleton } from './ListingCard'
import type { ListingCard as ListingCardType } from '@/types'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export function FeaturedListings() {
  const { data, isLoading } = useSWR(
    '/api/listings?isFeatured=true&limit=6&sortBy=newest',
    fetcher
  )

  if (isLoading) {
    return (
      <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4 pb-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex-none w-64"><ListingCardSkeleton /></div>
        ))}
      </div>
    )
  }

  const listings: ListingCardType[] = data?.data?.listings ?? []

  if (!listings.length) return (
    <div className="text-center py-8 text-gray-400 text-sm">
      <p>Hakuna listings zilizofeatured sasa hivi.</p>
    </div>
  )

  return (
    <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4 pb-2">
      {listings.map(listing => (
        <div key={listing.id} className="flex-none w-64">
          <ListingCard listing={listing} />
        </div>
      ))}
    </div>
  )
}
