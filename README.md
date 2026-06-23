# 🏠 Mtaa House Hunt Kenya

> Nyumba yako, bei rahisi. — Find affordable houses across Kenya. No broker needed.

## Tech Stack
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Database**: Supabase PostgreSQL + Prisma ORM
- **Auth**: Clerk
- **Payments**: Safaricom M-Pesa Daraja API (STK Push)
- **Images**: Cloudinary
- **Deploy**: Vercel

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/yourname/mtaa-house-hunt
cd mtaa-house-hunt
npm install

# 2. Set up environment
cp .env.example .env.local
# Fill in all values in .env.local

# 3. Set up database
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts

# 4. Run dev server
npm run dev
```

## Key URLs
| Route | Description |
|---|---|
| `/` | Homepage |
| `/search` | Search listings |
| `/listings/[slug]` | Listing detail + M-Pesa paywall |
| `/dashboard/tenant` | Tenant dashboard + favorites |
| `/dashboard/landlord` | Landlord dashboard |
| `/dashboard/landlord/create` | Create new listing |

## Monetization
| Revenue Stream | Amount |
|---|---|
| Tenant views contact | KES 10 via M-Pesa |
| Landlord posts listing | KES 100 via M-Pesa |
| Featured listing boost | KES 500 via M-Pesa |
| Banner ads | Negotiated |

## M-Pesa Setup (Daraja API)
1. Register at https://developer.safaricom.co.ke
2. Create an app → get Consumer Key + Secret
3. Use `sandbox` for testing, `production` for live
4. Set `MPESA_CALLBACK_URL` to your live HTTPS URL
5. Test STK Push: phone `254708374149`, PIN `1234`

## Deployment (Vercel)
```bash
vercel --prod
# Set all env vars in Vercel dashboard
# Add build command: prisma generate && next build
```

## Architecture
```
src/
  app/                    # Next.js App Router
    (main)/               # Main layout group
      page.tsx            # Homepage
      search/             # Search page (server)
      listings/[id]/      # Listing detail
      dashboard/
        tenant/           # Saved houses, history
        landlord/         # Manage listings
    api/                  # API Routes
      listings/           # CRUD + favorites
      payments/           # M-Pesa STK Push
      webhooks/           # M-Pesa callback + Clerk sync
      ads/                # Ad serving
  components/
    listings/             # Cards, detail, gallery
    search/               # Search bar, filters, results
    dashboard/            # Forms and dashboards
    shared/               # Layout, nav, modals
    ads/                  # Ad placements
  lib/
    prisma/               # DB client
    mpesa/                # Daraja API
    cloudinary/           # Image management
    utils/                # Kenya data, helpers
  types/                  # TypeScript types
  styles/                 # Global CSS
prisma/
  schema.prisma           # Full DB schema
  seed.ts                 # Seed data
```
