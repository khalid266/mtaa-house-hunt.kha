'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bell, Menu } from 'lucide-react'
import { UserButton, SignedIn, SignedOut } from '@clerk/nextjs'

export function Header() {
  const pathname = usePathname()
  const isHome = pathname === '/'

  if (isHome) return null // Homepage has its own hero

  return (
    <header className="sticky top-0 z-header bg-white border-b border-gray-100 safe-top">
      <div className="flex items-center justify-between px-4 h-14 max-w-4xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl">🏠</span>
          <span className="font-extrabold text-gray-900 text-base">Mtaa<span className="text-primary-500">Hunt</span></span>
        </Link>
        <div className="flex items-center gap-2">
          <SignedIn>
            <Link href="/dashboard/tenant" className="relative p-2 rounded-xl hover:bg-gray-50 transition-colors">
              <Bell size={20} className="text-gray-600" />
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
          <SignedOut>
            <Link href="/sign-in" className="text-sm font-semibold text-primary-600 hover:text-primary-700 px-3 py-2">
              Ingia
            </Link>
            <Link href="/sign-up" className="btn-primary text-sm py-2 px-4">
              Jisajili
            </Link>
          </SignedOut>
        </div>
      </div>
    </header>
  )
}
