'use client'

import { usePathname } from 'next/navigation'

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/pelaut': 'Data Pelaut',
  '/dokumen': 'Dokumen',
  '/blacklist': 'Blacklist',
  '/lowongan': 'Lowongan Kapal',
  '/riwayat': 'Riwayat',
}

export default function MainContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const title = pageTitles[pathname] || 'Dashboard'

  return (
    <main className="flex-1 bg-gray-50 p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{title}</h1>
      </header>
      {children}
    </main>
  )
}