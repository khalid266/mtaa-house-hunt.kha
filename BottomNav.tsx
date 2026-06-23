'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Search, PlusSquare, Heart, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { href: '/',           icon: Home,       label: 'Nyumbani' },
  { href: '/search',     icon: Search,     label: 'Tafuta' },
  { href: '/dashboard/landlord/create', icon: PlusSquare, label: 'Weka' },
  { href: '/dashboard/tenant',          icon: Heart,      label: 'Saved' },
  { href: '/dashboard/tenant',          icon: User,       label: 'Akaunti' },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-header bg-white border-t border-gray-100 safe-bottom lg:hidden">
      <div className="flex items-center">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href
          return (
            <Link key={label} href={href} className={cn('nav-item', active && 'nav-item-active')}>
              <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
