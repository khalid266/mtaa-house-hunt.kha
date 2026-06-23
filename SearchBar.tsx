'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MapPin, ChevronDown } from 'lucide-react'
import { cn, KENYAN_COUNTIES } from '@/lib/utils'

interface SearchBarProps { className?: string }

export function SearchBar({ className }: SearchBarProps) {
  const router = useRouter()
  const [q, setQ] = useState('')
  const [county, setCounty] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    if (county) params.set('county', county)
    router.push(`/search?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} className={cn('flex gap-2', className)}>
      <div className="relative flex-1">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Tafuta nyumba... (e.g. bedsitter Kibera)"
          className="w-full pl-9 pr-3 py-3 rounded-xl bg-white text-gray-900 placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
        />
      </div>
      <div className="relative">
        <MapPin size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <select
          value={county}
          onChange={e => setCounty(e.target.value)}
          className="pl-7 pr-6 py-3 rounded-xl bg-white text-gray-700 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-white/50 min-w-[110px]"
        >
          <option value="">County</option>
          {KENYAN_COUNTIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
      <button type="submit" className="bg-yellow-400 hover:bg-yellow-300 active:bg-yellow-500 text-yellow-900 font-bold px-4 py-3 rounded-xl transition-all text-sm whitespace-nowrap">
        Tafuta
      </button>
    </form>
  )
}
