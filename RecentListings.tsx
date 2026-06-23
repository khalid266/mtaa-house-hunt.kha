'use client'
import useSWR from 'swr'
import { ListingCard, ListingCardSkeleton } from './ListingCard'
import type { ListingCard as ListingCardType } from '@/types'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export function RecentListings() {
  const { data, isLoading } = useSWR(
    '/api/listings?limit=12&sortBy=newest',
    fetcher
  )

  if (isLoading) {
    return (
      <div className="listing-grid">
        {Array.from({ length: 6 }).map((_, i) => <ListingCardSkeleton key={i} />)}
      </div>
    )
  }

  const listings: ListingCardType[] = data?.data?.listings ?? []

  if (!listings.length) return (
    <div className="text-center py-8 text-gray-400 text-sm">Hakuna nyumba kwa sasa.</div>
  )

  return (
    <div className="listing-grid">
      {listings.map(listing => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  )
}
