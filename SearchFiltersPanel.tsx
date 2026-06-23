'use client'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { SlidersHorizontal, X, Search } from 'lucide-react'
import { cn, KENYAN_COUNTIES, PROPERTY_TYPE_LABELS, PRICE_RANGES } from '@/lib/utils'

interface Props { initialParams: Record<string, string> }

export function SearchFiltersPanel({ initialParams }: Props) {
  const router = useRouter()
  const [showFilters, setShowFilters] = useState(false)
  const [q, setQ] = useState(initialParams.q || '')
  const [county, setCounty] = useState(initialParams.county || '')
  const [propertyType, setPropertyType] = useState(initialParams.propertyType || '')
  const [priceRange, setPriceRange] = useState('')
  const [sortBy, setSortBy] = useState(initialParams.sortBy || 'newest')

  const apply = () => {
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    if (county) params.set('county', county)
    if (propertyType) params.set('propertyType', propertyType)
    if (priceRange) {
      const range = PRICE_RANGES.find(r => `${r.min}-${r.max}` === priceRange)
      if (range) {
        params.set('minRent', String(range.min))
        params.set('maxRent', String(range.max))
      }
    }
    params.set('sortBy', sortBy)
    router.push(`/search?${params.toString()}`)
    setShowFilters(false)
  }

  const clearAll = () => {
    setQ(''); setCounty(''); setPropertyType(''); setPriceRange(''); setSortBy('newest')
    router.push('/search')
  }

  const hasFilters = !!(q || county || propertyType || priceRange)

  return (
    <div className="space-y-3">
      {/* Top bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && apply()}
            placeholder="Tafuta nyumba..."
            className="w-full pl-8 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <button onClick={() => setShowFilters(!showFilters)}
          className={cn('flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-colors',
            showFilters || hasFilters
              ? 'bg-primary-500 border-primary-500 text-white'
              : 'bg-gray-50 border-gray-200 text-gray-700')}>
          <SlidersHorizontal size={15} />
          <span>Filter</span>
          {hasFilters && <span className="w-4 h-4 rounded-full bg-white text-primary-600 text-xs flex items-center justify-center font-bold">!</span>}
        </button>
        <button onClick={apply} className="bg-primary-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-primary-600 transition-colors">
          Tafuta
        </button>
      </div>

      {/* Sort bar */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {[['newest','Mpya'], ['price_asc','Bei ↑'], ['price_desc','Bei ↓'], ['popular','Maarufu']].map(([val, label]) => (
          <button key={val} onClick={() => { setSortBy(val); apply() }}
            className={cn('flex-none text-xs px-3 py-1.5 rounded-full border transition-colors',
              sortBy === val ? 'bg-primary-500 border-primary-500 text-white' : 'border-gray-200 text-gray-600 hover:border-primary-300')}>
            {label}
          </button>
        ))}
      </div>

      {/* Expanded filters */}
      {showFilters && (
        <div className="bg-gray-50 rounded-2xl p-4 space-y-3 border border-gray-100">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Kaunti</label>
              <select value={county} onChange={e => setCounty(e.target.value)}
                className="w-full input-base text-sm py-2">
                <option value="">Zote</option>
                {KENYAN_COUNTIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Aina ya Nyumba</label>
              <select value={propertyType} onChange={e => setPropertyType(e.target.value)}
                className="w-full input-base text-sm py-2">
                <option value="">Zote</option>
                {Object.entries(PROPERTY_TYPE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1 block">Bei (KES/mo)</label>
            <div className="flex gap-2 flex-wrap">
              {PRICE_RANGES.map(r => {
                const key = `${r.min}-${r.max}`
                return (
                  <button key={key} onClick={() => setPriceRange(priceRange === key ? '' : key)}
                    className={cn('text-xs px-3 py-1.5 rounded-full border transition-colors',
                      priceRange === key ? 'bg-primary-500 border-primary-500 text-white' : 'border-gray-200 text-gray-600')}>
                    {r.label}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="flex gap-2 pt-1">
            <button onClick={apply} className="btn-primary flex-1 py-2.5 text-sm">
              Tumia Filter
            </button>
            {hasFilters && (
              <button onClick={clearAll} className="flex items-center gap-1 px-4 py-2.5 text-sm text-red-500 border border-red-200 rounded-xl hover:bg-red-50">
                <X size={14} /> Futa
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
