'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'

export default function SearchInput() {
  const [search, setSearch] = useState('')

  // Note: For simplicity, search is client-side filter.
  // In a real app, you might want server-side search.

  return (
    <Input
      placeholder="Cari berdasarkan Nama Kapal atau Negara..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="max-w-sm"
    />
  )
}