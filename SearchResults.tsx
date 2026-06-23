import { prisma } from '@/lib/prisma/client'
import { ListingCard } from '@/components/listings/ListingCard'
import type { Prisma } from '@prisma/client'
import Link from 'next/link'

interface Props { searchParams: Record<string, string> }

export async function SearchResults({ searchParams }: Props) {
  const { q, county, town, estate, propertyType, minRent, maxRent, sortBy = 'newest', page = '1' } = searchParams
  const limit = 20
  const skip = (parseInt(page) - 1) * limit

  const where: Prisma.ListingWhereInput = {
    status: 'ACTIVE',
    ...(q && { OR: [
      { title: { contains: q, mode: 'insensitive' } },
      { estate: { contains: q, mode: 'insensitive' } },
      { town: { contains: q, mode: 'insensitive' } },
      { description: { contains: q, mode: 'insensitive' } },
    ]}),
    ...(county && { county: { equals: county, mode: 'insensitive' } }),
    ...(town && { town: { contains: town, mode: 'insensitive' } }),
    ...(estate && { estate: { contains: estate, mode: 'insensitive' } }),
    ...(propertyType && { propertyType: { equals: propertyType as any } }),
    rentAmount: {
      ...(minRent && { gte: parseInt(minRent) }),
      ...(maxRent && { lte: parseInt(maxRent) }),
    },
  }

  const orderBy: Prisma.ListingOrderByWithRelationInput[] =
    sortBy === 'price_asc' ? [{ rentAmount: 'asc' }] :
    sortBy === 'price_desc' ? [{ rentAmount: 'desc' }] :
    sortBy === 'popular' ? [{ viewCount: 'desc' }] :
    [{ isFeatured: 'desc' }, { createdAt: 'desc' }]

  const [listings, total] = await Promise.all([
    prisma.listing.findMany({
      where, orderBy, skip, take: limit,
      select: {
        id: true, slug: true, title: true, propertyType: true,
        rentAmount: true, deposit: true, county: true, town: true,
        estate: true, nearbyLandmark: true, bedrooms: true, bathrooms: true,
        isFeatured: true, status: true, viewCount: true, createdAt: true,
        images: { where: { isPrimary: true }, take: 1, select: { url: true, alt: true, isPrimary: true } },
      },
    }),
    prisma.listing.count({ where }),
  ])

  const totalPages = Math.ceil(total / limit)
  const currentPage = parseInt(page)

  if (!listings.length) return (
    <div className="text-center py-16">
      <p className="text-5xl mb-4">🏚️</p>
      <h2 className="text-lg font-bold text-gray-800 mb-2">Hakuna Nyumba Zilizopatikana</h2>
      <p className="text-gray-500 text-sm mb-6">Jaribu maeneo mengine au ubadilishe filters.</p>
      <Link href="/search" className="btn-primary inline-flex">Tafuta Tena</Link>
    </div>
  )

  return (
    <div>
      <p className="text-sm text-gray-500 mb-4">
        Nyumba <strong className="text-gray-900">{total.toLocaleString()}</strong> zimepatikana
        {q && <> kwa "<strong className="text-gray-900">{q}</strong>"</>}
      </p>
      <div className="listing-grid mb-6">
        {listings.map(l => <ListingCard key={l.id} listing={l as any} />)}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => i + 1).map(p => {
            const params = new URLSearchParams(searchParams)
            params.set('page', String(p))
            return (
              <Link key={p} href={`/search?${params.toString()}`}
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-semibold transition-colors
                  ${p === currentPage ? 'bg-primary-500 text-white' : 'bg-white border border-gray-200 text-gray-700 hover:border-primary-300'}`}>
                {p}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
