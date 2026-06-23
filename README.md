# 🏠 Mtaa House Hunt Kenya

> Nyumba yako, bei rahisi. — Find affordable houses across Kenya. No broker needed.

This is the **full updated README** with the Prisma schema fix clearly explained and everything cleaned up.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Database**: Supabase PostgreSQL + Prisma ORM
- **Auth**: Clerk
- **Payments**: Safaricom M-Pesa Daraja API (STK Push)
- **Images**: Cloudinary
- **Deploy**: Vercel

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/khalid266/mtaa-house-hunt
cd mtaa-house-hunt
npm install

# 2. Set up environment
cp .env.example .env.local
# Fill in all values in .env.local (Clerk, Supabase, Cloudinary, M-Pesa keys)

# 3. Fix Prisma Schema + Database setup
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts

# 4. Run dev server
npm run dev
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
