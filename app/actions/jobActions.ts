'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getJobVacancies(search?: string) {
  const where = search
    ? {
        OR: [
          { namaKapal: { contains: search } },
          { negara: { contains: search } },
        ],
      }
    : {}

  const jobs = await prisma.jobVacancy.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  })

  return jobs
}

export async function addJobVacancy(data: {
  namaKapal: string
  jenisKapal: string
  posisi: string
  gaji: number
  negara: string
}) {
  await prisma.jobVacancy.create({
    data,
  })

  revalidatePath('/lowongan')
}

export async function deleteJobVacancy(id: number) {
  await prisma.jobVacancy.delete({
    where: { id },
  })

  revalidatePath('/lowongan')
}