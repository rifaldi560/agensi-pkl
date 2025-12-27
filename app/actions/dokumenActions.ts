'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { logActivity } from './logActions'

export async function getDokumenPelaut() {
  const pelaut = await prisma.pelaut.findMany({
    include: { document: true },
    orderBy: { createdAt: 'desc' },
  })

  return pelaut
}

export async function updateDokumen(pelautId: number, field: string, value: boolean) {
  const pelaut = await prisma.pelaut.findUnique({
    where: { id: pelautId },
    select: { nama: true },
  })

  await prisma.document.update({
    where: { pelautId },
    data: { [field]: value },
  })

  await logActivity(`Admin mengupdate dokumen ${field} untuk pelaut: ${pelaut?.nama}`)

  revalidatePath('/dokumen')
}