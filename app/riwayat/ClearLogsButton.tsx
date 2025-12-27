'use client'

import { Button } from '@/components/ui/button'
import { clearOldLogs } from '../actions/logActions'
import { Trash2 } from 'lucide-react'

export default function ClearLogsButton() {
  const handleClear = async () => {
    if (confirm('Apakah Anda yakin ingin menghapus riwayat yang lebih dari 30 hari?')) {
      await clearOldLogs()
      window.location.reload()
    }
  }

  return (
    <Button variant="outline" onClick={handleClear}>
      <Trash2 className="mr-2 h-4 w-4" />
      Hapus Riwayat &gt;30 Hari
    </Button>
  )
}