'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { logActivity } from './logActions'

export async function getPelaut(search?: string) {
  const where = search
    ? {
        OR: [
          { nama: { contains: search } },
          { nik: { contains: search } },
        ],
      }
    : {}

  const pelaut = await prisma.pelaut.findMany({
    where,
    include: { document: true },
    orderBy: { createdAt: 'desc' },
  })

  return pelaut
}

export async function addPelaut(data: {
  nama: string
  nik: string
  tglLahir: string
  noHp: string
  posisi: string
  status: 'Pending' | 'Lolos' | 'Blacklist'
}) {
  await prisma.pelaut.create({
    data: {
      nama: data.nama,
      nik: data.nik,
      tglLahir: new Date(data.tglLahir),
      noHp: data.noHp,
      posisi: data.posisi,
      status: data.status,
    },
  })

  await logActivity(`Admin menambahkan pelaut baru: ${data.nama}`)

  revalidatePath('/pelaut')
}