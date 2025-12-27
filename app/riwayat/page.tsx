import { PrismaClient } from '@prisma/client'
import { formatDistanceToNow } from 'date-fns'
import { Button } from '@/components/ui/button'
import ClearLogsButton from './ClearLogsButton'

const prisma = new PrismaClient()

export default async function RiwayatPage() {
  const logs = await prisma.adminlog.findMany({
    orderBy: { timestamp: 'desc' },
  })

  const formattedLogs = logs.map(log => ({
    ...log,
    timeAgo: formatDistanceToNow(new Date(log.timestamp), { addSuffix: true }),
  }))

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Riwayat Aktivitas Admin</h2>
        <ClearLogsButton />
      </div>

      <div className="rounded-md border">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left p-4">Aktivitas</th>
              <th className="text-left p-4">Tanggal</th>
              <th className="text-left p-4">Waktu</th>
            </tr>
          </thead>
          <tbody>
            {formattedLogs.map((log) => (
              <tr key={log.id} className="border-t">
                <td className="p-4">{log.pesan}</td>
                <td className="p-4">{new Date(log.timestamp).toLocaleDateString()}</td>
                <td className="p-4">{log.timeAgo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {logs.length === 0 && (
        <p className="text-center text-gray-500">Tidak ada riwayat aktivitas.</p>
      )}
    </div>
  )
}