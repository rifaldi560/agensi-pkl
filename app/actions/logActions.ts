'use server'

import { PrismaClient } from '@prisma/client'
import { subDays } from 'date-fns'

const prisma = new PrismaClient()

export async function logActivity(pesan: string) {
  await prisma.adminlog.create({
    data: { pesan },
  })
}

export async function clearOldLogs() {
  const thirtyDaysAgo = subDays(new Date(), 30)
  await prisma.adminlog.deleteMany({
    where: {
      timestamp: {
        lt: thirtyDaysAgo,
      },
    },
  })
}