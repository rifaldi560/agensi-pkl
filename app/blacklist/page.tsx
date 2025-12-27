'use client'

import { useQuery } from '@tanstack/react-query'
import {
  useReactTable,
  getCoreRowModel,
  ColumnDef,
  flexRender,
} from '@tanstack/react-table'
import { getBlacklistPelaut } from '../actions/blacklistActions'

type BlacklistWithPelaut = {
  id: number
  alasan: string
  tanggal: Date
  pelaut: {
    nama: string
    nik: string
  }
}

const columns: ColumnDef<BlacklistWithPelaut>[] = [
  {
    accessorKey: 'pelaut.nama',
    header: 'Nama',
  },
  {
    accessorKey: 'pelaut.nik',
    header: 'NIK',
  },
  {
    accessorKey: 'alasan',
    header: 'Alasan Blacklist',
  },
  {
    accessorKey: 'tanggal',
    header: 'Tanggal',
    cell: ({ getValue }) => {
      const date = getValue() as Date
      return date.toLocaleDateString()
    },
  },
]

export default function BlacklistPage() {
  const { data: blacklist = [] } = useQuery({
    queryKey: ['blacklist'],
    queryFn: getBlacklistPelaut,
  })

  const table = useReactTable({
    data: blacklist,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="space-y-6">
      <div className="rounded-md border">
        <table className="w-full">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="text-left p-4">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-t">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="p-4">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="h-24 text-center">
                  No blacklist entries.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}