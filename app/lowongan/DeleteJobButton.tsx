'use client'

import { Button } from '@/components/ui/button'
import { deleteJobVacancy } from '../actions/jobActions'
import { Trash2 } from 'lucide-react'

export default function DeleteJobButton({ jobId }: { jobId: number }) {
  const handleDelete = async () => {
    if (confirm('Apakah Anda yakin ingin menghapus lowongan ini?')) {
      await deleteJobVacancy(jobId)
    }
  }

  return (
    <Button variant="outline" size="sm" onClick={handleDelete}>
      <Trash2 className="h-4 w-4" />
    </Button>
  )
}