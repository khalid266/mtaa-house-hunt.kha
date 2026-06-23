import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Seed app config
  await prisma.appConfig.upsert({
    where: { key: 'tenant_access_fee' },
    create: { key: 'tenant_access_fee', value: '10' },
    update: {},
  })
  await prisma.appConfig.upsert({
    where: { key: 'listing_fee' },
    create: { key: 'listing_fee', value: '100' },
    update: {},
  })
  await prisma.appConfig.upsert({
    where: { key: 'maintenance_mode' },
    create: { key: 'maintenance_mode', value: 'false' },
    update: {},
  })

  console.log('✅ Seed complete!')
}

main().catch(console.error).finally(() => prisma.$disconnect())
