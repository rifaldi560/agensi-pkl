'use server'

import { prisma } from '@/lib/prisma'
import { formatDistanceToNow } from 'date-fns'

export async function getDashboardStats() {
  const totalPelaut = await prisma.pelaut.count()
  const pending = await prisma.pelaut.count({ where: { status: 'Pending' } })
  const lolos = await prisma.pelaut.count({ where: { status: 'Lolos' } })
  const blacklist = await prisma.pelaut.count({ where: { status: 'Blacklist' } })

  return { totalPelaut, pending, lolos, blacklist }
}

export async function getRecentActivities() {
  const logs = await prisma.adminlog.findMany({
    orderBy: { timestamp: 'desc' },
    take: 5,
  })

  const activities = logs.map(log => ({
    ...log,
    timeAgo: formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })
  }))

  return activities
}