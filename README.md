mtaa-house-hunt/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ globals.css
├─ components/
├─ lib/
├─ prisma/
├─ public/
├─ .env.example
├─ next.config.js
├─ package.json
├─ tailwind.config.js
└─ tsconfig.json
{
  "name": "mtaa-house-hunt-kenya",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "prisma generate && next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write .",
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:studio": "prisma studio"
  },
  "dependencies": {
    "@clerk/nextjs": "^5.0.0",
    "@cloudinary/url-gen": "^1.22.0",
    "@prisma/client": "^6.0.0",
    "@supabase/supabase-js": "^2.45.0",
    "clsx": "^2.1.1",
    "date-fns": "^4.1.0",
    "framer-motion": "^11.11.0",
    "lucide-react": "^0.454.0",
    "next": "14.2.30",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "sonner": "^1.7.0",
    "zod": "^3.24.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.0.0",
    "@types/node": "^22.0.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "autoprefixer": "^10.4.20",
    "eslint": "^9.0.0",
    "eslint-config-next": "14.2.30",
    "postcss": "^8.4.49",
    "prettier": "^3.3.0",
    "prisma": "^6.0.0",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.6.0"
  }
}/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './features/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#16A34A',
          black: '#0F172A',
          white: '#FFFFFF',
          muted: '#F8FAFC',
          line: '#E2E8F0'
        }
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15, 23, 42, 0.08)'
      },
      borderRadius: {
        xl2: '1.25rem'
      },
      screens: {
        xs: '360px'
      }
    }
  },
  plugins: []
}{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["DOM", "DOM.Iterable", "ES2022"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "types": ["node"],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' }
    ]
  },
  experimental: {
    optimizePackageImports: ['lucide-react', '@clerk/nextjs']
  }
}NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME="Mtaa House Hunt Kenya"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_JWT_SECRET=

DATABASE_URL="postgresql://postgres:password@db.host:5432/postgres?schema=public"

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

MPESA_CONSUMER_KEY=
MPESA_CONSUMER_SECRET=
MPESA_SHORTCODE=
MPESA_PASSKEY=
MPESA_CALLBACK_URL=
MPESA_ENV=sandbox

TENANT_ACCESS_FEE_KES=10
LANDLORD_LISTING_FEE_KES=100

ADMIN_EMAILS=
ADMIN_USER_IDS=

NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_ADSENSE_CLIENT=
RESEND_API_KEY=

module.exports = nextConfigimport type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mtaa House Hunt Kenya',
  description: 'Find affordable rental houses in Kenya. Search listings, pay access fees, and connect with landlords fast.',
  keywords: ['houses in Kenya', 'rentals Nairobi', 'cheap houses', 'Mtaa House Hunt'],
  metadataBase: new URL('http://localhost:3000')
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
            Mtaa House Hunt Kenya
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Find affordable houses faster.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            A mobile-first rental platform for tenants, comrades, and landlords across Nairobi and Kenyan towns.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/houses"
              className="inline-flex items-center justify-center rounded-xl bg-green-600 px-5 py-3 text-white font-medium hover:bg-green-700"
            >
              Browse houses
            </a>
            <a
              href="/landlords"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 font-medium hover:bg-slate-50"
            >
              Post a listing
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}

body {
  @apply bg-white text-slate-900 antialiased;
}

* {
  box-sizing: border-box;
}generator 
  @@unique([userId, listingId])
  @@index([userId])
  @@index([listingId])
}

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum UserRole {
  TENANT
  LANDLORD
  ADMIN
}

enum ListingStatus {
  DRAFT
  PENDING_REVIEW
  ACTIVE
  OCCUPIED
  EXPIRED
  REJECTED
  SUSPENDED
}

enum PropertyType {
  BEDSITTER
  ONE_BEDROOM
  TWO_BEDROOM
  THREE_BEDROOM
  SINGLE_ROOM
  STUDIO
  SHARED_ROOM
  SERVANT_QUARTER
  MAISONETTE
  BUNGALOW
}

enum PaymentStatus {
  PENDING
  PROCESSING
  COMPLETED
  FAILED
  CANCELLED
  REFUNDED
  TIMEOUT
}

enum PaymentPurpose {
  TENANT_ACCESS
  LISTING_FEE
  FEATURED_BOOST
  LISTING_RENEWAL
  AD_PLACEMENT
}

enum ReportReason {
  SCAM
  FAKE_LISTING
  WRONG_PRICE
  WRONG_LOCATION
  INAPPROPRIATE_CONTENT
  ALREADY_OCCUPIED
  DUPLICATE_LISTING
  OTHER
}

enum ReportStatus {
  PENDING
  REVIEWED
  RESOLVED
  DISMISSED
}

enum AdStatus {
  ACTIVE
  PAUSED
  EXPIRED
  REJECTED
}

enum AdPlacement {
  HOME_TOP_BANNER
  SEARCH_SIDEBAR
  LISTING_DETAIL_INLINE
  SEARCH_RESULTS_BETWEEN
  DASHBOARD_BANNER
}

enum NotificationType {
  LISTING_APPROVED
  LISTING_REJECTED
  PAYMENT_SUCCESS
  PAYMENT_FAILED
  NEW_INQUIRY
  LISTING_VIEWED
  REPORT_UPDATE
  SYSTEM_ANNOUNCEMENT
  FEATURED_EXPIRING
}

model User {
  id             String          @id @default(cuid())
  clerkId        String          @unique
  email          String          @unique
  phone          String?         @unique
  name           String
  avatarUrl      String?
  role           UserRole        @default(TENANT)
  isVerified     Boolean         @default(false)
  isBanned       Boolean         @default(false)
  banReason      String?
  bannedAt       DateTime?
  locale         String          @default("en")
  county         String?
  town           String?
  createdAt      DateTime        @default(now())
  updatedAt      DateTime        @updatedAt
  lastActiveAt   DateTime        @default(now())

  listings        Listing[]
  payments        Payment[]
  favorites       Favorite[]
  reports         Report[]       @relation("ReportedBy")
  receivedReports Report[]       @relation("ReportedUser")
  inquiries       Inquiry[]      @relation("TenantInquiries")
  notifications   Notification[]
  tenantAccess    TenantAccess[]

  @@index([clerkId])
  @@index([email])
  @@index([role])
  @@map("users")
}

model Listing {
  id            String         @id @default(cuid())
  title         String
  slug          String         @unique
  description   String
  rentAmount    Int
  depositAmount Int?
  county        String
  town          String
  estate        String?
  street        String?
  propertyType  PropertyType
  bedrooms      Int?
  bathrooms     Int?
  floor         Int?
  latitude      Float?
  longitude     Float?
  isOccupied    Boolean        @default(false)
  isFeatured    Boolean        @default(false)
  status        ListingStatus  @default(DRAFT)
  callPhone     String?
  whatsappPhone String?
  landlordId    String
  landlord      User           @relation(fields: [landlordId], references: [id], onDelete: Cascade)
  images        ListingImage[]
  favorites     Favorite[]
  payments      Payment[]
  reports       Report[]
  inquiries     Inquiry[]
  boosts        Boost[]
  views         ListingView[]
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt

  @@index([landlordId])
  @@index([status])
  @@index([county, town])
  @@index([propertyType])
  @@index([rentAmount])
  @@index([isFeatured])
  @@index([slug])
  @@map("listings")
}

model ListingImage {
  id        String   @id @default(cuid())
  url       String
  publicId  String?
  order     Int      @default(0)
  listingId String
  listing   Listing  @relation(fields: [listingId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())

  @@index([listingId])
  @@map("listing_images")
}

model Favorite {
  id        String   @id @default(cuid())
  userId    String
  listingId String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  listing   Listing  @relation(fields: [listingId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())

  @@unique([userId, listingId])
  @@index([userId])
  @@index([listingId])
  @@map("favorites")
}

model Payment {
  id              String         @id @default(cuid())
  userId          String
  listingId       String?
  amount          Int
  purpose         PaymentPurpose
  status          PaymentStatus  @default(PENDING)
  mpesaCheckoutId String?        @unique
  mpesaReceipt    String?        @unique
  phone           String?
  reference       String?
  metadata        Json?
  user            User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  listing         Listing?       @relation(fields: [listingId], references: [id], onDelete: SetNull)
  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt

  @@index([userId])
  @@index([listingId])
  @@index([status])
  @@index([mpesaCheckoutId])
  @@map("payments")
}

model TenantAccess {
  id        String   @id @default(cuid())
  tenantId  String
  listingId String?
  startsAt  DateTime @default(now())
  endsAt    DateTime
  isActive  Boolean  @default(true)
  tenant    User     @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@unique([tenantId, listingId])
  @@index([tenantId])
  @@index([listingId])
  @@map("tenant_access")
}

model Inquiry {
  id        String   @id @default(cuid())
  tenantId  String
  listingId String
  message   String
  isRead    Boolean  @default(false)
  tenant    User     @relation("TenantInquiries", fields: [tenantId], references: [id], onDelete: Cascade)
  listing   Listing  @relation(fields: [listingId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())

  @@index([tenantId])
  @@index([listingId])
  @@index([isRead])
  @@map("inquiries")
}

model Report {
  id              String        @id @default(cuid())
  listingId       String
  reporterId      String
  reportedUserId  String?
  reason          ReportReason
  details         String?
  status          ReportStatus  @default(PENDING)
  listing         Listing      @relation(fields: [listingId], references: [id], onDelete: Cascade)
  reporter        User         @relation("ReportedBy", fields: [reporterId], references: [id], onDelete: Cascade)
  reportedUser    User?        @relation("ReportedUser", fields: [reportedUserId], references: [id], onDelete: SetNull)
  createdAt       DateTime     @default(now())
  updatedAt       DateTime     @updatedAt

  @@index([listingId])
  @@index([reporterId])
  @@index([status])
  @@map("reports")
}

model Boost {
  id        String   @id @default(cuid())
  listingId String
  userId    String
  amount    Int
  startsAt  DateTime
  endsAt    DateTime
  listing   Listing  @relation(fields: [listingId], references: [id], onDelete: Cascade)
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())

  @@index([listingId])
  @@index([userId])
  @@map("boosts")
}

model ListingView {
  id        String   @id @default(cuid())
  listingId String
  userId    String?
  ipAddress String?
  userAgent String?
  createdAt DateTime @default(now())

  listing   Listing  @relation(fields: [listingId], references: [id], onDelete: Cascade)
  user      User?    @relation(fields: [userId], references: [id], onDelete: SetNull)

  @@index([listingId])
  @@index([userId])
  @@map("listing_views")
}

model Notification {
  id        String            @id @default(cuid())
  userId    String
  type      NotificationType
  title     String
  body      String
  link      String?
  isRead    Boolean           @default(false)
  user      User              @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt DateTime          @default(now())

  @@index([userId])
  @@index([isRead])
  @@map("notifications")
}

model Ad {
  id        String      @id @default(cuid())
  title     String
  imageUrl  String
  targetUrl String
  placement AdPlacement
  status    AdStatus    @default(ACTIVE)
  ownerId   String?
  owner     User?       @relation(fields: [ownerId], references: [id], onDelete: SetNull)
  createdAt DateTime    @default(now())
  updatedAt DateTime    @updatedAt

  @@index([placement])
  @@index([status])
  @@map("ads")
}
  @@index([position])
  @@index([isActive])
}       const demoHouses = [
  {
    id: '1',
    title: 'Single room in Kasarani',
    location: 'Kasarani, Nairobi',
    price: 5500,
    type: 'Single Room',
    status: 'Vacant'
  },
  {
    id: '2',
    title: 'Bedsitter in Umoja',
    location: 'Umoja, Nairobi',
    price: 8500,
    type: 'Bedsitter',
    status: 'Vacant'
  },
  {
    id: '3',
    title: '1BR in Rongai',
    location: 'Rongai, Kajiado',
    price: 12000,
    type: '1 Bedroom',
    status: 'Occupied'
  }
]

export default function HousesPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900">
      <section className="mx-auto max-w-5xl">
        <div className="mb-6">
          <p className="text-sm font-medium text-green-700">Browse houses</p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
            Affordable houses near you
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Search by price, location, and house type. Simple, fast, and mobile-friendly.
          </p>
        </div>

        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-green-500"
            placeholder="Search location"
          />
          <select className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-green-500">
            <option>Any price</option>
            <option>Under 5,000</option>
            <option>5,000 - 10,000</option>
            <option>10,000+</option>
          </select>
          <select className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-green-500">
            <option>Any type</option>
            <option>Single Room</option>
            <option>Bedsitter</option>
            <option>1 Bedroom</option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demoHouses.map((house) => (
            <article
              key={house.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold">{house.title}</h2>
                  <p className="text-sm text-slate-600">{house.location}</p>
                </div>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  {house.status}
                </span>
              </div>

              <p className="text-sm text-slate-600">{house.type}</p>
              <p className="mt-3 text-lg font-bold text-slate-900">
                KES {house.price.toLocaleString()}
              </p>

              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-xl bg-green-600 px-4 py-2 text-sm font-medium text-white">
                  View
                </button>
                <button className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium">
                  Save
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}     const benefits = [
  'Post rental houses in minutes',
  'Reach tenants in Nairobi and towns',
  'Manage occupied and vacant units',
  'Promote listings for more views'
]

export default function LandlordsPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-6 text-slate-900">
      <section className="mx-auto max-w-5xl">
        <div className="rounded-3xl bg-slate-950 p-6 text-white sm:p-10">
          <p className="text-sm font-medium text-green-400">For landlords</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Post your house and get tenants faster
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            Mtaa House Hunt helps small landlords and estate owners post affordable rentals with simple fees, photo uploads, and scam protection.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="/sign-up"
              className="inline-flex items-center justify-center rounded-xl bg-green-600 px-5 py-3 font-medium text-white hover:bg-green-700"
            >
              Create landlord account
            </a>
            <a
              href="/dashboard/landlord"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 px-5 py-3 font-medium text-white hover:bg-white/10"
            >
              Open dashboard
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {benefits.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <p className="font-medium">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-5">
            <p className="text-sm text-slate-500">Posting fee</p>
            <p className="mt-1 text-2xl font-bold">KES 100</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-5">
            <p className="text-sm text-slate-500">Boost listing</p>
            <p className="mt-1 text-2xl font-bold">Featured ads</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-5">
            <p className="text-sm text-slate-500">Control</p>
            <p className="mt-1 text-2xl font-bold">Vacant / occupied</p>
          </div>
        </div>
      </section>
    </main>
  )
}
