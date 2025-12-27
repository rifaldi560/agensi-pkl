'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { logActivity } from './logActions'

export async function getBlacklistPelaut() {
  const blacklist = await prisma.blacklist.findMany({
    include: { pelaut: true },
    orderBy: { tanggal: 'desc' },
  })

  return blacklist
}

export async function addToBlacklist(pelautId: number, alasan: string) {
  // Insert ke Blacklist
  await prisma.blacklist.create({
    data: {
      pelautId,
      alasan,
    },
  })

  // Update status Pelaut ke Blacklist
  const pelaut = await prisma.pelaut.update({
    where: { id: pelautId },
    data: { status: 'Blacklist' },
    select: { nama: true },
  })

  await logActivity(`Admin memasukkan pelaut ke blacklist: ${pelaut.nama} - Alasan: ${alasan}`)

  revalidatePath('/pelaut')
  revalidatePath('/blacklist')
}