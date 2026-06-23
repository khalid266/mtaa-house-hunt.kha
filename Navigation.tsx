'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Search, Heart, LayoutDashboard, PlusCircle } from 'lucide-react'
import { useUser } from '@clerk/nextjs'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { href: '/',          label: 'Nyumbani', labelEn: 'Home',      icon: Home },
  { href: '/search',    label: 'Tafuta',   labelEn: 'Search',    icon: Search },
  { href: '/dashboard/landlord/create', label: 'Weka', labelEn: 'Post', icon: PlusCircle, highlight: true },
  { href: '/dashboard/tenant/favorites', label: 'Saved', labelEn: 'Saved', icon: Heart },
  { href: '/dashboard', label: 'Akaunti',  labelEn: 'Account',   icon: LayoutDashboard },
]

export function BottomNav() {
  const pathname = usePathname()
  const { isSignedIn } = useUser()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-header bg-white border-t border-gray-200 safe-bottom lg:hidden">
      <div className="flex items-stretch h-16">
        {NAV_ITEMS.map(({ href, label, icon: Icon, highlight }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={isSignedIn || href === '/' || href === '/search' ? href : '/sign-in'}
              className={cn(
                'nav-item',
                isActive && 'text-primary-600',
                highlight && 'relative'
              )}
            >
              {highlight ? (
                <div className="w-12 h-12 -mt-6 rounded-2xl bg-primary-500 shadow-green flex items-center justify-center">
                  <Icon size={22} className="text-white" />
                </div>
              ) : (
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              )}
              <span className={cn('text-2xs font-medium', highlight && 'mt-1')}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export function TopHeader() {
  const { isSignedIn } = useUser()
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-header bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between max-w-5xl">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-extrabold text-primary-600 font-display tracking-tight">
            Mtaa<span className="text-gray-900">🏠</span>Hunt
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {[
            { href: '/search', label: 'Browse Houses' },
            { href: '/dashboard/landlord/create', label: 'Post Listing' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'text-sm font-medium transition-colors',
                pathname === href ? 'text-primary-600' : 'text-gray-600 hover:text-gray-900'
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isSignedIn ? (
            <Link href="/dashboard" className="btn-ghost text-sm py-2 px-3">
              Dashboard
            </Link>
          ) : (
            <>
              <Link href="/sign-in" className="btn-ghost text-sm py-2 px-3">Sign In</Link>
              <Link href="/sign-up" className="btn-primary text-sm py-2 px-4">Jisajili Bure</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
